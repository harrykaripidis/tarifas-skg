// The car parks of Πολυτεχνειούπολη: src/world/carparks.js. One of the `sites` (ground.js).
import { carparks } from '../../world/carparks.js';
import * as map from './carparks-map.js';

export const { tend } = carparks(map);
