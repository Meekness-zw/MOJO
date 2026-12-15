import { restaurant } from "./restaurant";

const localClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: restaurant.timezone, hourCycle: "h23",
  year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
});
const displayDate = new Intl.DateTimeFormat("en-GB", {
  weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});

function clock() {
  const parts = Object.fromEntries(localClock.formatToParts(new Date()).map(p => [p.type, p.value]));
  return {
    today: [parts.year, parts.month, parts.day].join("-"),
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

const isSunday = (day: string) => new Date(day).getUTCDay() === 0;
function nextDay(day: string) {
  const next = new Date(day);
  next.setUTCDate(next.getUTCDate() + 1);
  return next.toISOString().slice(0, 10);
}

const start = restaurant.openingHour * 60;
const end = restaurant.closingHour * 60;
const interval = 30;

export function firstDate() {
  const { today, minutes } = clock();
  const day = minutes >= end - interval ? nextDay(today) : today;
  return isSunday(day) ? nextDay(day) : day;
}

export function availability(day: string) {
  const { today, minutes } = clock();
  const times: string[] = [];
  let warning = "";
  if (!day || day < today) warning = "Please choose today or a future date.";
  else if (isSunday(day)) warning = "Mojo’s is closed on Sundays. Please choose Monday to Saturday.";
  else {
    for (let t = start; t < end; t += interval) {
      if (day === today && t <= minutes) continue;
      times.push(Math.floor(t / 60) + (t % 60 === 0 ? ":00" : ":30"));
    }
    if (!times.length) warning = "There are no later times today. Please choose another day.";
  }
  return { today, times, warning };
}

export function requestText(name: string, guests: string, day: string, time: string) {
  const party = guests + (guests === "1" ? " person" : " people");
  const date = displayDate.format(new Date(day));
  return `Hello Mojo’s! Could I please book a table for ${party} on ${date} at ${time}? The name is ${name.trim()}. Please let me know if you have space. Thank you!`;
}
