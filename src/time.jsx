import React, { useState, useEffect } from "react";

function Time() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  return (
  <div style={{ fontSize: "1.8rem", textAlign: "center", marginTop: "20px" }}>
     Heure actuelle : <strong>{time.toLocaleTimeString('fr-FR')}</strong>
  </div>
);

}

export default Time;
