import React, { useState } from "react";

const Crud = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [inputData, setInputData] = useState("");
  const [dataList, setDataList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const handleClick = () => {
    if (isEditing) {
      setIsEditing(false);
      const updatedDataList = dataList.map((item, index) =>
        index === editIndex ? inputData : item
      );
      setDataList(updatedDataList);
      setInputData("");
      setEditIndex(null);
    } else {
      setDataList([...dataList, inputData]);
      setInputData("");
      //   setIsEditing(true);
    }
  };
  const handleEdit = (index) => {
    setIsEditing(true);
    setInputData(dataList[index]);
    setEditIndex(index);
  };
  const handleDelete = (index) => {
    const newDataList = dataList.filter((_, i) => i !== index);
    setDataList(newDataList);
  };
  return (
    <>
      <div>Crud</div>
      <input
        type="text"
        value={inputData}
        onChange={(e) => setInputData(e.target.value)}
      />
      <button onClick={handleClick}>{isEditing ? "Update" : "Save"}</button>
      {dataList.length > 0 &&
        dataList.map((item, index) => (
          <li key={index}>
            {item} - <button onClick={() => handleEdit(index)}>Edit</button> ||{" "}
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
    </>
  );
};

export default Crud;
