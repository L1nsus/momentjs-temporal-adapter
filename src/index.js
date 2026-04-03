import { fromTemporal } from "./from.js";
import {
  toInstant,
  toZonedDateTime,
  toPlainDateTime,
  toPlainDate,
  toPlainTime,
  toPlainYearMonth,
  toPlainMonthDay,
} from "./to.js";

if (!globalThis.Temporal) {
  console.warn("Temporal API was not found");
}

export function extendMoment(m) {
  m.fromTemporal = fromTemporal;
  m.fn.toInstant = toInstant;
  m.fn.toZonedDateTime = toZonedDateTime;
  m.fn.toPlainDateTime = toPlainDateTime;
  m.fn.toPlainDate = toPlainDate;
  m.fn.toPlainTime = toPlainTime;
  m.fn.toPlainYearMonth = toPlainYearMonth;
  m.fn.toPlainMonthDay = toPlainMonthDay;
}
