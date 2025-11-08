import React, { useState } from "react";

const InputFilter = () => {
  const data = [
    "Mani",
    "Hari",
    "Bala",
    "siva",
    "guru",
    "Nishok",
    "Raja",
    "left",
    "Gowtham",
  ];
  const [items, setItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const handleChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    const searchVal = data.filter(
      (item) => item.toLowerCase().includes(value.toLowerCase()) // ✅ use 'includes' for partial match
    );
    setItems(searchVal);
    console.log(searchVal);
  };
  return (
    <>
      <h2>Input Filter</h2>
      <input
        type="text"
        onChange={(e) => handleChange(e)}
        value={searchQuery}
      />
      {/* <p>{searchQuery}</p> */}
      {items.length > 0 &&
        searchQuery.length > 0 &&
        items.map((val, ind) => {
          return <p key={ind}>{val}</p>;
        })}
    </>
  );
};

export default InputFilter;
