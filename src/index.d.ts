import type moment from "moment";
import type { Temporal } from "temporal-polyfill-lite";

type MomentFromTemporalParams =
  | Temporal.Instant
  | Temporal.PlainDate
  | Temporal.PlainDateTime
  | Temporal.PlainMonthDay
  | Temporal.PlainTime
  | Temporal.PlainTime
  | Temporal.ZonedDateTime;

declare module "moment" {
  export function fromTemporal(
    temporal: MomentFromTemporalParams,
  ): moment.Moment;

  interface Moment {
    toInstant(): Temporal.Instant;
    toZonedDateTime(timezone: Temporal.TimeZoneLike): Temporal.ZonedDateTime;
    toPlainDateTime(): Temporal.PlainDateTime;
    toPlainDate(): Temporal.PlainDate;
    toPlainTime(): Temporal.PlainTime;
    toPlainYearMonth(): Temporal.PlainYearMonth;
    toPlainMonthDay(): Temporal.PlainMonthDay;
  }
}
