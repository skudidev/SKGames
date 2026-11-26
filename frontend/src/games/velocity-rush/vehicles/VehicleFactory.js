/**
 * Vehicle Factory caching/wrapping procedural 3D vehicle creation.
 */

import { buildProceduralVehicle } from "./VehicleModel.js";

export class VehicleFactory {
  static create(carId, customization = null) {
    return buildProceduralVehicle(carId, customization);
  }
}
