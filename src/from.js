export function fromTemporal(temporal) {
  const moment = this;
  switch (true) {
    case temporal instanceof Temporal.Instant:
      return moment(temporal.epochMilliseconds);

    case temporal instanceof Temporal.PlainDate:
    case temporal instanceof Temporal.PlainDateTime:
    case temporal instanceof Temporal.PlainYearMonth:
      return moment(temporal.toString({ calendarName: "never" }));

    case temporal instanceof Temporal.PlainTime:
      return moment(
        Temporal.PlainDate.from("1972-06-30")
          .toPlainDateTime(temporal)
          .toString({ calendarName: "never" }),
      );

    case temporal instanceof Temporal.PlainMonthDay:
      return moment(
        temporal
          .toPlainDate({ year: 1972 /* leap year */ })
          .toString({ calendarName: "never" }),
      );

    case temporal instanceof Temporal.ZonedDateTime:
      return moment(temporal.toInstant().epochMilliseconds);

    default:
      return moment.invalid();
  }
}
