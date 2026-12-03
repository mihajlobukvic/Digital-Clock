import { useEffect, useState } from "react";

const TIME_ZONE = "Europe/Berlin";

function formatCentralEuropeDate(date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    day: "numeric",
    weekday: "long",
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatCentralEuropeTime(date, is24Hour) {
  return new Intl.DateTimeFormat("de-DE", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !is24Hour,
  }).format(date);
}

export default function Body({ is24Hour }) {
  const [time, setTime] = useState(() =>
    formatCentralEuropeTime(new Date(), is24Hour),
  );
  const [dateText] = useState(() => formatCentralEuropeDate(new Date()));

  useEffect(() => {
    document.title = time;
    const updateClock = () => {
      setTime(formatCentralEuropeTime(new Date(), is24Hour));
    };

    updateClock();
    const intervalId = setInterval(updateClock, 1000);

    return () => clearInterval(intervalId);
  }, [is24Hour, time]);

  return (
    <>
      <div>
        <time
          dateTime={time}
          className="flex justify-center -mt-32 text-black text-8xl font-bold"
        >
          {time}
        </time>
      </div>
      <div className="mt-16">
        <time className="flex justify-center mt-3 text-gray-500 text-2xl">
          {dateText}
        </time>
      </div>
    </>
  );
}
