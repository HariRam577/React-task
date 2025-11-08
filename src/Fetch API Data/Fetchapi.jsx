import React, { useState, useEffect } from "react";
import useFetch from "../Custom Hook/useFetch";

const Fetchapi = () => {
  const { data, loading, error } = useFetch({
    url: "https://jsonplaceholder.typicode.com/posts",
  });

  return (
    <div>
      <h2>Fetch api with Loading</h2>
      {loading && <i>Loading...</i>}
      {error && <h3>Error: {error.message}</h3>}
      <ul>
        {data.map((item) => {
          return <li key={item.id}>{item.title}</li>;
        })}
      </ul>
    </div>
  );
};

export default Fetchapi;
