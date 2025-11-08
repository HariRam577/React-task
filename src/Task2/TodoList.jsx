import React, { useState } from "react";

const TodoList = () => {
  const [formdata, setFormdata] = useState({
    id: null,
    name: "",
    gmail: "",
  });
  const [EditId, setEditId] = useState(null);
  const [data, setData] = useState([]);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (EditId !== null) {
      const updatedData = data.map((item) =>
        formdata.id === item.id ? formdata : item
      );
      setData(updatedData);
      setEditId(null);
    } else {
      setData([...data, { ...formdata, id: Date.now() }]);
    }
    setFormdata({ id: null, name: "", gmail: "" });
  };
  const handlechange = (e) => {
    const { name, value } = e.target;
    setFormdata({ ...formdata, [name]: value });
  };
  const handleEdit = (id) => {
    setEditId(id);
    const itemToEdit = data.find((item) => item.id === id);
    setFormdata(itemToEdit);
  };

  const handleDelete = (id) => {
    const filteredData = data.filter((item) => item.id !== id);
    setData(filteredData);
    if (EditId === id) {
      setFormdata({ id: null, name: "", gmail: "" });
      setEditId(null);
    }
  };
  return (
    <>
      <h3>TodoList</h3>
      <div>
        <form onSubmit={handleSubmit}>
          <label>
            Name:
            <input
              type="text"
              name="name"
              placeholder="Enter Username..."
              value={formdata.name}
              onChange={handlechange}
            />
          </label>
          <br />
          <label>
            Gmail :
            <input
              type="text"
              name="gmail"
              placeholder="Enter Gmail..."
              value={formdata.gmail}
              onChange={handlechange}
            />
          </label>
          <br />
          <button type="submit">Submit</button>
        </form>
      </div>
      <div>
        <ul>
          {data.length > 0 &&
            data.map((item, index) => {
              return (
                <li key={item.id}>
                  <span>{item.id}</span> || <span>{item.name}</span> ||{" "}
                  <span>{item.gmail}</span> -{" "}
                  <button onClick={() => handleEdit(item.id)}>Edit</button>{" "}
                  <button onClick={() => handleDelete(item.id)}>Delete</button>
                </li>
              );
            })}
        </ul>
      </div>
    </>
  );
};

export default TodoList;
