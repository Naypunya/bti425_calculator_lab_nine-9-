import { useState } from "react";

export default function Calculator() {
  const [display, setDisplay] = useState("0");

  function handleClick(value) {
    if (display === "0") {
      if (["+", "-", "*", "/", "E"].includes(value)) {
        setDisplay("0" + value);
      } else {
        setDisplay(value);
      }
    } else {
      setDisplay(display + value);
    }
  }

  function handleClear() {
    setDisplay("0");
  }

  function handleEquals() {
    try {
      setDisplay(String(eval(display)));
    } catch {
      setDisplay("Error");
    }
  }

  const buttons = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "0",
    "E",
    "C",
    "+",
    "=",
  ];

  return (
    <div style={{ width: "240px", margin: "40px auto", textAlign: "center" }}>
      <h1>Calculator</h1>

      <input
        type="text"
        value={display}
        readOnly
        data-cy="display"
        style={{
          width: "100%",
          height: "40px",
          marginBottom: "10px",
          textAlign: "right",
          fontSize: "20px",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "10px",
        }}
      >
        {buttons.map((btn, index) => (
          <button
            key={index}
            onClick={() => {
              if (btn === "C") handleClear();
              else if (btn === "=") handleEquals();
              else handleClick(btn);
            }}
            style={{ padding: "15px", fontSize: "18px" }}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}
