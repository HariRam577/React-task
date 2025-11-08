import React, { useState } from "react";
import Child from "./Child";

const ParanttoChild = () => {
  const [val, setVal] = useState("hari");
  return (
    <>
      <h2>Parent to Child</h2>
      <p>Pass data parent to child Component</p>
      <Child val={val} />
    </>
  );
};

export default ParanttoChild;
