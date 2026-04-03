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

export function toPlainDateTime() {
  if (!this.isValid())
    throw new TypeError(
      "Unable to convert invalid moment to Temporal.PlainDateTime",
    );

  return Temporal.PlainDateTime.from({
    year: this.year(),
    month: this.month() + 1,
    day: this.date(),
    hour: this.hour(),
    minute: this.minute(),
    second: this.second(),
    millisecond: this.millisecond(),
  });
}

export function toPlainDate() {
  if (!this.isValid())
    throw new TypeError(
      "Unable to convert invalid moment to Temporal.PlainDate",
    );

  return this.toPlainDateTime().toPlainDate();
}

export function toPlainTime() {
  if (!this.isValid())
    throw new TypeError(
      "Unable to convert invalid moment to Temporal.PlainTime",
    );

  return this.toPlainDateTime().toPlainTime();
}

export function toPlainYearMonth() {
  if (!this.isValid())
    throw new TypeError(
      "Unable to convert invalid moment to Temporal.PlainYearMonth",
    );

  return this.toPlainDate().toPlainYearMonth();
}

export function toPlainMonthDay() {
  if (!this.isValid())
    throw new TypeError(
      "Unable to convert invalid moment to Temporal.PlainMonthDay",
    );

  return this.toPlainDate().toPlainMonthDay();
}
