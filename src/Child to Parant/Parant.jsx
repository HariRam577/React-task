import React from "react";
import Child from "./Child";

const Parant = () => {
  const handledata = (childdata) => {
    alert(`Data received from child: ${childdata}`);
  };
  return (
    <>
      <h2>Parent</h2>
      <p>Pass data child to parent Component</p>
      <Child senddata={handledata} />
    </>
  );
};

export default Parant;
