import { Temporal } from "temporal-polyfill-lite";

export function toInstant() {
  if (!this.isValid())
    throw new TypeError("Unable to convert invalid moment to Temporal.Instant");

  return Temporal.Instant.fromEpochMilliseconds(this.valueOf());
}

export function toZonedDateTime(timezone) {
  if (!this.isValid())
    throw new TypeError(
      "Unable to convert invalid moment to Temporal.ZonedDateTime",
    );

  return this.toInstant().toZonedDateTimeISO(timezone);
}
