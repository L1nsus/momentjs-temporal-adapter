import { fromTemporal } from "./from.js";
import { toInstant, toZonedDateTime } from "./to.js";

if (!globalThis.Temporal) {
  console.warn("Temporal API was not found");
}

export function extendMoment(m) {
  m.fromTemporal = fromTemporal;
  m.fn.toInstant = toInstant;
  m.fn.toZonedDateTime = toZonedDateTime;
}
