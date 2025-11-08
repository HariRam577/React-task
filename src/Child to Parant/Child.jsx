import React from "react";

const Child = ({ senddata }) => {
  const data = "hello Hari...!!";
  return (
    <>
      <h2>child</h2>
      <p>pass data child to Parent</p>
      <button onClick={() => senddata(data)}>SendData</button>
    </>
  );
};

export default Child;
