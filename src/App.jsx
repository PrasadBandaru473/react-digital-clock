import React, { useEffect, useState } from "react";
import "./index.css";
function App() {
  let [timer, setTimer] = useState(new Date());

  useEffect(() => {
    let intervalId = setInterval(() => setTimer(new Date()), 1000);
    return () => clearInterval(intervalId);
  },[]);

  function formatTimer() {
    let hours = timer.getHours() % 12 || 12;
    let minutes = timer.getMinutes();
    let seconds = timer.getSeconds();
    return `${addZeros(hours)}:${addZeros(minutes)}:${addZeros(seconds)}`;
  }

  function addZeros(time) {
    if (time <= 9) {
      return "0" + time;
    }
    return time;
  }

  return (
    <div className="black-box">
      <h1 className="clock">{formatTimer()}</h1>
    </div>
  );
}

export default App;
