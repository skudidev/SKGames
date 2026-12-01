/**
 * Fast face-culled voxel chunk mesher with per-vertex ambient occlusion
 * and cross-quad foliage rendering. Builds 1 opaque + 1 translucent mesh per chunk.
 */

import * as THREE from "three";
import { getBlockDef } from "../blocks/blockRegistry.js";
import { getBlockTileForFace, getTileUVs } from "../blocks/textureAtlas.js";
import { CHUNK_DEPTH, CHUNK_HEIGHT, CHUNK_WIDTH } from "./terrainGenerator.js";

const FACES = [
  {
    name: "top",
    dir: [0, 1, 0],
    shade: 1.0,
    corners: [
      [0, 1, 1],
      [1, 1, 1],
      [1, 1, 0],
      [0, 1, 0]
    ],
    uvCorners: [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1]
    ],
    aoAxes: [
      [1, 0, 0],
      [0, 0, 1]
    ]
  },
  {
    name: "bottom",
    dir: [0, -1, 0],
    shade: 0.62,
    corners: [
      [0, 0, 0],
      [1, 0, 0],
      [1, 0, 1],
      [0, 0, 1]
    ],
    uvCorners: [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1]
    ],
    aoAxes: [
      [1, 0, 0],
      [0, 0, 1]
    ]
  },
  {
    name: "north",
    dir: [0, 0, -1],
    shade: 0.82,
    corners: [
      [1, 0, 0],
      [0, 0, 0],
      [0, 1, 0],
      [1, 1, 0]
    ],
    uvCorners: [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1]
    ],
    aoAxes: [
      [1, 0, 0],
      [0, 1, 0]
    ]
  },
  {
    name: "south",
    dir: [0, 0, 1],
    shade: 0.86,
    corners: [
      [0, 0, 1],
      [1, 0, 1],
      [1, 1, 1],
      [0, 1, 1]
    ],
    uvCorners: [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1]
    ],
    aoAxes: [
      [1, 0, 0],
      [0, 1, 0]
    ]
  },
  {
    name: "east",
    dir: [1, 0, 0],
    shade: 0.78,
    corners: [
      [1, 0, 1],
      [1, 0, 0],
      [1, 1, 0],
      [1, 1, 1]
    ],
    uvCorners: [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1]
    ],
    aoAxes: [
      [0, 0, 1],
      [0, 1, 0]
    ]
  },
  {
    name: "west",
    dir: [-1, 0, 0],
    shade: 0.75,
    corners: [
      [0, 0, 0],
      [0, 0, 1],
      [0, 1, 1],
      [0, 1, 0]
    ],
    uvCorners: [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1]
    ],
    aoAxes: [
      [0, 0, 1],
      [0, 1, 0]
    ]
  }
];

function createBufferAccumulator() {
  return {
    positions: [],
    normals: [],
    uvs: [],
    colors: [],
    indices: []
  };
}

function toGeometry(acc) {
  if (acc.positions.length === 0) return null;
  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(acc.positions, 3));
  geom.setAttribute("normal", new THREE.Float32BufferAttribute(acc.normals, 3));
  geom.setAttribute("uv", new THREE.Float32BufferAttribute(acc.uvs, 2));
  geom.setAttribute("color", new THREE.Float32BufferAttribute(acc.colors, 3));
  geom.setIndex(acc.indices);
  geom.computeBoundingSphere();
  return geom;
}

function isOpaqueOccluder(blockId) {
  if (blockId === 0) return false;
  const def = getBlockDef(blockId);
  return def.solid && !def.transparent;
}

function computeCornerAO(wx, wy, wz, face, corner, getBlockWorld) {
  const [nx, ny, nz] = face.dir;
  const bx = wx + nx;
  const by = wy + ny;
  const bz = wz + nz;

  const [a0, a1] = face.aoAxes;
  const s1 = corner[0] * a0[0] + corner[1] * a0[1] + corner[2] * a0[2] > 0.5 ? 1 : -1;
  const s2 = corner[0] * a1[0] + corner[1] * a1[1] + corner[2] * a1[2] > 0.5 ? 1 : -1;

  const side1 = isOpaqueOccluder(bx + a0[0] * s1, by + a0[1] * s1, bz + a0[2] * s1, getBlockWorld)
    ? 0
    : 0;
  // Use actual callback check:
  const occ1 = isOpaqueOccluder(getBlockWorld(bx + a0[0] * s1, by + a0[1] * s1, bz + a0[2] * s1)) ? 1 : 0;
  const occ2 = isOpaqueOccluder(getBlockWorld(bx + a1[0] * s2, by + a1[1] * s2, bz + a1[2] * s2)) ? 1 : 0;
  const cornerOcc =
    occ1 && occ2
      ? 1
      : isOpaqueOccluder(
          getBlockWorld(
            bx + a0[0] * s1 + a1[0] * s2,
            by + a0[1] * s1 + a1[1] * s2,
            bz + a0[2] * s1 + a1[2] * s2
          )
        )
      ? 1
      : 0;

  void side1;
  const total = occ1 + occ2 + cornerOcc;
  return 1.0 - total * 0.2;
}

function pushCrossPlant(acc, lx, ly, lz, blockId) {
  const tileIdx = getBlockTileForFace(blockId, "side");
  const { u0, u1, v0, v1 } = getTileUVs(tileIdx);
  const quads = [
    [
      [lx + 0.15, ly, lz + 0.15],
      [lx + 0.85, ly, lz + 0.85],
      [lx + 0.85, ly + 0.88, lz + 0.85],
      [lx + 0.15, ly + 0.88, lz + 0.15]
    ],
    [
      [lx + 0.85, ly, lz + 0.15],
      [lx + 0.15, ly, lz + 0.85],
      [lx + 0.15, ly + 0.88, lz + 0.85],
      [lx + 0.85, ly + 0.88, lz + 0.15]
    ]
  ];

  for (const q of quads) {
    // Front and back for visibility from all angles
    for (const flip of [false, true]) {
      const base = acc.positions.length / 3;
      const pts = flip ? [q[1], q[0], q[3], q[2]] : q;
      for (const p of pts) {
        acc.positions.push(p[0], p[1], p[2]);
        acc.normals.push(0, 1, 0);
        acc.colors.push(0.95, 0.95, 0.95);
      }
      acc.uvs.push(u0, v0, u1, v0, u1, v1, u0, v1);
      acc.indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
  }
}

export function buildChunkGeometries(
  chunkX,
  chunkZ,
  voxels,
  getBlockWorld,
  graphicsQuality = "medium",
  sectionHeight = CHUNK_HEIGHT
) {
  const opaque = createBufferAccumulator();
  const trans = createBufferAccumulator();
  const useAO = graphicsQuality !== "low";

  const baseWx = chunkX * CHUNK_WIDTH;
  const baseWz = chunkZ * CHUNK_DEPTH;

  for (let ly = 0; ly < sectionHeight; ly++) {
    for (let lz = 0; lz < CHUNK_DEPTH; lz++) {
      for (let lx = 0; lx < CHUNK_WIDTH; lx++) {
        const blockId = voxels[lx + lz * CHUNK_WIDTH + ly * CHUNK_WIDTH * CHUNK_DEPTH];
        if (blockId === 0) continue;

        const def = getBlockDef(blockId);
        if (def.shape === "cross") {
          pushCrossPlant(trans, lx, ly, lz, blockId);
          continue;
        }

        const wx = baseWx + lx;
        const wz = baseWz + lz;
        const target = def.transparent ? trans : opaque;
        const isWater = blockId === 6;

        for (const face of FACES) {
          const [dx, dy, dz] = face.dir;
          const neighborId = getBlockWorld(wx + dx, ly + dy, wz + dz);
          const neighborDef = getBlockDef(neighborId);

          // Face culling rules:
          // - Never draw internal faces between two identical transparent blocks (like water-water or glass-glass)
          // - Never draw faces hidden behind solid opaque blocks
          if (neighborId !== 0) {
            if (!neighborDef.transparent && neighborDef.shape === "cube") continue;
            if (def.transparent && neighborId === blockId) continue;
          }

          const tileIdx = getBlockTileForFace(blockId, face.name === "top" || face.name === "bottom" ? face.name : "side");
          const { u0, u1, v0, v1 } = getTileUVs(tileIdx);
          const uvTable = [
            [u0, v0],
            [u1, v0],
            [u1, v1],
            [u0, v1]
          ];

          const baseVertex = target.positions.length / 3;
          const aoValues = [1, 1, 1, 1];

          for (let i = 0; i < 4; i++) {
            const c = face.corners[i];
            const yOffset = isWater && c[1] === 1 && getBlockWorld(wx, ly + 1, wz) === 0 ? -0.14 : 0;
            target.positions.push(lx + c[0], ly + c[1] + yOffset, lz + c[2]);
            target.normals.push(dx, dy, dz);
            const uvc = face.uvCorners[i];
            const uVal = uvc[0] === 0 ? u0 : u1;
            const vVal = uvc[1] === 0 ? v0 : v1;
            target.uvs.push(uVal, vVal);

            const ao = useAO && !def.transparent && !def.emissive
              ? computeCornerAO(wx, ly, wz, face, c, getBlockWorld)
              : 1.0;
            aoValues[i] = ao;
            const lum = (def.emissive ? 1.15 : face.shade) * ao;
            target.colors.push(lum, lum, lum);
          }

          void uvTable;
          // Flip diagonal on AO quad to avoid interpolation anisotropy artifacts
          if (aoValues[0] + aoValues[2] > aoValues[1] + aoValues[3]) {
            target.indices.push(
              baseVertex,
              baseVertex + 1,
              baseVertex + 2,
              baseVertex,
              baseVertex + 2,
              baseVertex + 3
            );
          } else {
            target.indices.push(
              baseVertex + 1,
              baseVertex + 2,
              baseVertex + 3,
              baseVertex + 1,
              baseVertex + 3,
              baseVertex
            );
          }
        }
      }
    }
  }

  return {
    opaqueGeometry: toGeometry(opaque),
    transparentGeometry: toGeometry(trans)
  };
}
