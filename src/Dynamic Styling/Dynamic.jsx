import React, { useState } from "react";

const Dynamic = () => {
  const [Color, setColor] = useState("red");
  return (
    <>
      <h2 style={{ color: Color }}>Dynamic Color Change Button Click</h2>
      <button
        onClick={() =>
          setColor((prevColor) => (prevColor === "red" ? "blue" : "red"))
        }
      >
        Change Color
      </button>
    </>
  );
};

export default Dynamic;
