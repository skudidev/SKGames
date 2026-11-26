/**
 * Inventory & Hotbar Manager (9-slot hotbar + 27-slot backpack).
 * Pure JS module (zero browser/Three dependency).
 */

import { isValidBlockId } from "../blocks/blockRegistry.js";

export const HOTBAR_SIZE = 9;
export const BACKPACK_SIZE = 27;
export const MAX_STACK = 99;

function emptySlot() {
  return { block_id: 0, count: 0 };
}

function normalizeSlot(slot) {
  if (!slot || !isValidBlockId(slot.block_id) || slot.block_id === 0 || slot.count <= 0) {
    return emptySlot();
  }
  return {
    block_id: Number(slot.block_id),
    count: Math.min(MAX_STACK, Math.max(0, Math.floor(slot.count)))
  };
}

export class InventoryManager {
  constructor({ gameMode = "creative", savedInventory = null } = {}) {
    this.gameMode = gameMode;
    this.selectedSlot = Math.max(0, Math.min(HOTBAR_SIZE - 1, savedInventory?.selected_slot ?? 0));

    this.hotbar = Array.from({ length: HOTBAR_SIZE }, (_, i) =>
      normalizeSlot(savedInventory?.hotbar?.[i])
    );
    this.backpack = Array.from({ length: BACKPACK_SIZE }, (_, i) =>
      normalizeSlot(savedInventory?.backpack?.[i])
    );
  }

  getSelectedSlotData() {
    return this.hotbar[this.selectedSlot];
  }

  getSelectedBlockId() {
    const slot = this.hotbar[this.selectedSlot];
    if (!slot || slot.block_id === 0 || slot.count <= 0) return 0;
    return slot.block_id;
  }

  selectSlot(index) {
    if (index >= 0 && index < HOTBAR_SIZE) {
      this.selectedSlot = index;
      return true;
    }
    return false;
  }

  setSlot(area, index, blockId, count = 1) {
    const arr = area === "hotbar" ? this.hotbar : this.backpack;
    if (index < 0 || index >= arr.length) return false;
    arr[index] = normalizeSlot({ block_id: blockId, count });
    return true;
  }

  swapSlots(areaA, idxA, areaB, idxB) {
    const arrA = areaA === "hotbar" ? this.hotbar : this.backpack;
    const arrB = areaB === "hotbar" ? this.hotbar : this.backpack;
    if (idxA < 0 || idxA >= arrA.length || idxB < 0 || idxB >= arrB.length) return false;
    const temp = arrA[idxA];
    arrA[idxA] = arrB[idxB];
    arrB[idxB] = temp;
    return true;
  }

  addItem(blockId, amount = 1) {
    if (!isValidBlockId(blockId) || blockId === 0 || amount <= 0) return 0;
    if (this.gameMode === "creative") {
      // In Creative mode, put into selected or empty hotbar slot if not already on hotbar
      const existing = this.hotbar.find((s) => s.block_id === blockId);
      if (existing) {
        existing.count = MAX_STACK;
        return amount;
      }
      const emptyIdx = this.hotbar.findIndex((s) => s.block_id === 0);
      if (emptyIdx !== -1) {
        this.hotbar[emptyIdx] = { block_id: blockId, count: MAX_STACK };
        return amount;
      }
      this.hotbar[this.selectedSlot] = { block_id: blockId, count: MAX_STACK };
      return amount;
    }

    let remaining = amount;

    // 1. Top off existing stacks in hotbar then backpack
    for (const arr of [this.hotbar, this.backpack]) {
      for (const slot of arr) {
        if (slot.block_id === blockId && slot.count < MAX_STACK) {
          const add = Math.min(remaining, MAX_STACK - slot.count);
          slot.count += add;
          remaining -= add;
          if (remaining === 0) return amount;
        }
      }
    }

    // 2. Fill empty slots in hotbar then backpack
    for (const arr of [this.hotbar, this.backpack]) {
      for (let i = 0; i < arr.length; i++) {
        if (arr[i].block_id === 0) {
          const add = Math.min(remaining, MAX_STACK);
          arr[i] = { block_id: blockId, count: add };
          remaining -= add;
          if (remaining === 0) return amount;
        }
      }
    }

    return amount - remaining;
  }

  consumeSelected(amount = 1) {
    const slot = this.hotbar[this.selectedSlot];
    if (!slot || slot.block_id === 0 || slot.count <= 0) return false;
    if (this.gameMode === "creative") return true;
    if (slot.count < amount) return false;
    slot.count -= amount;
    if (slot.count <= 0) {
      this.hotbar[this.selectedSlot] = emptySlot();
    }
    return true;
  }

  countItem(blockId) {
    if (this.gameMode === "creative") return 999;
    let total = 0;
    for (const slot of [...this.hotbar, ...this.backpack]) {
      if (slot.block_id === blockId) total += slot.count;
    }
    return total;
  }

  hasItems(requirements) {
    if (this.gameMode === "creative") return true;
    return requirements.every((req) => this.countItem(req.blockId) >= req.count);
  }

  consumeItems(requirements) {
    if (this.gameMode === "creative") return true;
    if (!this.hasItems(requirements)) return false;

    for (const req of requirements) {
      let need = req.count;
      for (const arr of [this.hotbar, this.backpack]) {
        for (let i = 0; i < arr.length; i++) {
          if (arr[i].block_id === req.blockId) {
            const take = Math.min(need, arr[i].count);
            arr[i].count -= take;
            need -= take;
            if (arr[i].count <= 0) arr[i] = emptySlot();
            if (need === 0) break;
          }
        }
        if (need === 0) break;
      }
    }
    return true;
  }

  serialize() {
    return {
      selected_slot: this.selectedSlot,
      hotbar: this.hotbar.map((s) => ({ block_id: s.block_id, count: s.count })),
      backpack: this.backpack.map((s) => ({ block_id: s.block_id, count: s.count }))
    };
  }
}
