export type TimeLeft = { days: number; hours: number; minutes: number; seconds: number; done: boolean };

/** Whole days, hours, minutes and seconds from `now` until `target`; all zero once it has passed. */
export function getTimeLeft(target: Date, now: Date): TimeLeft {
  const ms = Math.max(0, target.getTime() - now.getTime());
  const total = Math.floor(ms / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: ms === 0,
  };
}
