import { describe, it, expect } from "vitest";
import { getTimeLeft } from "@/lib/countdown";
import { wedding } from "@/lib/wedding";

describe("countdown", () => {
  it("counts down to the start of 24 January 2027 in India", () => {
    const target = new Date(wedding.dateTime);
    expect(target.toISOString()).toBe("2027-01-23T18:30:00.000Z");
    const now = new Date("2027-01-22T22:58:57+05:30");
    expect(getTimeLeft(target, now)).toEqual({ days: 1, hours: 1, minutes: 1, seconds: 3, done: false });
  });

  it("stays at zero after the wedding day has begun", () => {
    const left = getTimeLeft(new Date(wedding.dateTime), new Date("2027-02-01T00:00:00+05:30"));
    expect(left).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0, done: true });
  });
});
