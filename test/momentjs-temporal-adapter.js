import "temporal-polyfill-lite/global";
import moment from "moment";
import assert from "node:assert";
import { extendMoment } from "../src/index.js";
import { Temporal } from "temporal-polyfill-lite";

extendMoment(moment);

describe("moment#fromTemporal", function () {
  it("from Temporal.Instant", () => {
    const timestamp = Date.now();

    const temporalInstance = Temporal.Instant.fromEpochMilliseconds(timestamp);
    const momentInstance = moment(timestamp);

    assert.ok(momentInstance.isSame(moment.fromTemporal(temporalInstance)));
  });

  it("from Temporal.PlainDate", () => {
    const date = "2020-04-17";

    const temporalInstance = Temporal.PlainDate.from(date);
    const momentInstance = moment(date);

    assert.ok(momentInstance.isSame(moment.fromTemporal(temporalInstance)));
  });

  it("from Temporal.PlainDateTime", () => {
    const dateTime = "2004-12-08T18:17:47.234";

    const temporalInstance = Temporal.PlainDateTime.from(dateTime);
    const momentInstance = moment(dateTime);

    assert.ok(momentInstance.isSame(moment.fromTemporal(temporalInstance)));
  });

  it("from Temporal.PlainMonthDay", () => {
    const date = { month: 2, day: 29 };

    const temporalInstance = Temporal.PlainMonthDay.from(date);
    const momentInstance = moment(date);

    assert.strictEqual(
      momentInstance.day,
      moment.fromTemporal(temporalInstance).day,
    );
    assert.strictEqual(
      momentInstance.month,
      moment.fromTemporal(temporalInstance).month,
    );
  });

  it("from Temporal.PlainTime", () => {
    const time = { hour: 18, minute: 43, second: 29, millisecond: 968 };

    const temporalInstance = Temporal.PlainTime.from(time);
    const momentInstance = moment(time);

    assert.strictEqual(
      momentInstance.hour,
      moment.fromTemporal(temporalInstance).hour,
    );
    assert.strictEqual(
      momentInstance.minute,
      moment.fromTemporal(temporalInstance).minute,
    );
    assert.strictEqual(
      momentInstance.second,
      moment.fromTemporal(temporalInstance).second,
    );
    assert.strictEqual(
      momentInstance.millisecond,
      moment.fromTemporal(temporalInstance).millisecond,
    );
  });

  it("from Temporal.PlainYearMonth", () => {
    const date = { year: 2018, month: 5 };

    const temporalInstance = Temporal.PlainYearMonth.from(date);
    const momentInstance = moment(date);

    assert.strictEqual(
      momentInstance.year,
      moment.fromTemporal(temporalInstance).year,
    );
    assert.strictEqual(
      momentInstance.month,
      moment.fromTemporal(temporalInstance).month,
    );
  });

  it("from Temporal.ZonedDateTime", () => {
    const timestamp = "1985-09-21T08:48:16.206+09:00";

    const temporalInstance = Temporal.ZonedDateTime.from(
      timestamp + "[Etc/GMT-9]",
    );
    const momentInstance = moment(timestamp);

    assert.ok(momentInstance.isSame(moment.fromTemporal(temporalInstance)));
  });
});

describe("moment#toInstant", function () {
  it("from valid moment", () => {
    const now = Date.now();

    const momentInstance = moment(now);
    const instant = Temporal.Instant.fromEpochMilliseconds(now);

    assert.ok(momentInstance.toInstant().equals(instant));
  });

  it("throws on invalid moment", () => {
    assert.throws(() => {
      moment.invalid().toInstant();
    });
  });
});

describe("moment#toZonedDateTime", function () {
  it("from valid moment", () => {
    const now = Date.now();

    const momentInstance = moment(now);
    const zonedDateTime =
      Temporal.Instant.fromEpochMilliseconds(now).toZonedDateTimeISO(
        "Antarctica/Troll",
      );

    assert.ok(
      momentInstance.toZonedDateTime("Antarctica/Troll").equals(zonedDateTime),
    );
  });

  it("throws on invalid timezone", () => {
    assert.throws(() => {
      moment().toZonedDateTime("Etc/Unknown");
    });
  });

  it("throws on invalid moment", () => {
    assert.throws(() => {
      moment.invalid().toInstant();
    });
  });
});

describe("moment#toPlainDateTime", function () {
  it("from valid moment", () => {
    const date = "2021-06-17T11:52:33";

    const momentInstance = moment(date);
    const plainDateTime = Temporal.PlainDateTime.from(date);

    assert.ok(momentInstance.toPlainDateTime().equals(plainDateTime));
  });

  it("throws on invalid moment", () => {
    assert.throws(() => {
      moment.invalid().toPlainDateTime();
    });
  });
});

describe("moment#toPlainDate", function () {
  it("from valid moment", () => {
    const date = "2021-06-17";

    const momentInstance = moment(date);
    const plainDate = Temporal.PlainDate.from(date);

    assert.ok(momentInstance.toPlainDate().equals(plainDate));
  });

  it("throws on invalid moment", () => {
    assert.throws(() => {
      moment.invalid().toPlainDate();
    });
  });
});

describe("moment#toPlainTime", function () {
  it("from valid moment", () => {
    const time = { hour: 17, minute: 58, second: 26, millisecond: 642 };

    const momentInstance = moment(time);
    const plainTime = Temporal.PlainTime.from(time);

    assert.ok(momentInstance.toPlainTime().equals(plainTime));
  });

  it("throws on invalid moment", () => {
    assert.throws(() => {
      moment.invalid().toPlainTime();
    });
  });
});

describe("moment#toPlainYearMonth", function () {
  it("from valid moment", () => {
    const yearMonth = "1984-04-01";

    const momentInstance = moment(yearMonth);
    const plainYearMonth = Temporal.PlainYearMonth.from(yearMonth);

    assert.ok(momentInstance.toPlainYearMonth().equals(plainYearMonth));
  });

  it("throws on invalid moment", () => {
    assert.throws(() => {
      moment.invalid().toPlainYearMonth();
    });
  });
});

describe("moment#toPlainMonthDay", function () {
  it("from valid moment", () => {
    const monthDay = "1984-04-01";

    const momentInstance = moment(monthDay);
    const plainMonthDay = Temporal.PlainMonthDay.from(monthDay);

    assert.ok(momentInstance.toPlainMonthDay().equals(plainMonthDay));
  });

  it("throws on invalid moment", () => {
    assert.throws(() => {
      moment.invalid().toPlainMonthDay();
    });
  });
});
