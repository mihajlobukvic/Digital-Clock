import { useState, useEffect } from "react";
import Body from "./components/Body";
import Buttons from "./components/Buttons";
import Header from "./components/Header";

const TIME_ZONE = "Europe/Berlin";

function getCentralEuropeHour(date) {
  const hourStr = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    hour12: false,
  }).format(date);

  return Number(hourStr);
}

function App() {
  const [hour, setHour] = useState(() => getCentralEuropeHour(new Date()));
  const [is24Hour, setIs24Hour] = useState(() => {
    const saved = localStorage.getItem("is24Hour");
    return saved !== null ? JSON.parse(saved):true;
  });

  useEffect(() => {
    localStorage.setItem("is24Hour", JSON.stringify(is24Hour));
  }, [is24Hour]);

  useEffect(() => {
    const syncHour = () => {
      setHour(getCentralEuropeHour(new Date()));
    };

    const intervalId = setInterval(syncHour, 1000);
    return () => clearInterval(intervalId);
  }, []);
  return (
    <>
      <Header hour={hour}/>
      <Body is24Hour={is24Hour}/>
      <Buttons is24Hour={is24Hour} onChangeFormat={setIs24Hour}/>
    </>
  );
}

export default App;
