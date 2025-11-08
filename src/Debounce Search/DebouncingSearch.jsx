import React, { useState, useEffect } from "react";
import useDebouncing from "./useDebouncing";
import useFetch from "../Custom Hook/useFetch";

const DebouncingSearch = () => {
  const [query, setQuery] = useState("");
  const debouncedValue = useDebouncing(query, 1000);
  const [users, setUsers] = useState([]);
  const { data, loading, error } = useFetch({
    url: `https://jsonplaceholder.typicode.com/users`,
  });
  useEffect(() => {
    if (debouncedValue.trim() === "") {
      setUsers([]);
      return;
    }

    const filteredUsers = data.filter((user) =>
      user.name.toLowerCase().includes(debouncedValue.toLowerCase())
    );
    setUsers(filteredUsers);
  }, [debouncedValue, data]);

  const handleChange = (e) => {
    setQuery(e.target.value);
  };

  return (
    <>
      <h2>DebouncingSearch</h2>
      <input type="text" value={query} onChange={(e) => handleChange(e)} />
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </>
  );
};

export default DebouncingSearch;
