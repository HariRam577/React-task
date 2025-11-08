import React, { useState } from "react";

const PaginationExample = () => {
  // Sample data
  const data = ["Hari", "Mani", "Bala", "Siva", "Black", "Sivaji", "Guru"];

  // State for current page
  const [currentPage, setCurrentPage] = useState(1);

  // Number of items per page
  const itemsPerPage = 3;

  // Calculate total pages
  const totalPages = Math.ceil(data.length / itemsPerPage);

  // Get current page items
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = data.slice(startIndex, endIndex);

  // Change page functions
  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const goToPrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>React Pagination Example</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {currentItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <div style={{ marginTop: "20px" }}>
        <button onClick={goToPrevPage} disabled={currentPage === 1}>
          ⬅ Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {currentPage} of {totalPages}
        </span>

        <button onClick={goToNextPage} disabled={currentPage === totalPages}>
          Next ➡
        </button>
      </div>
    </div>
  );
};

export default PaginationExample;
