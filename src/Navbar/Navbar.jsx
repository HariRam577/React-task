import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <Link to={"/counter"}>Counter</Link> ||
      <Link to={"/todo"}>TodoList</Link> ||
      <Link to={"/showhide"}>ShowHide</Link> ||
      <Link to={"/dynamic"}>Dynamic</Link> ||
      <Link to={"/pagination"}>Pagination</Link> ||
      <Link to={"/inpfilter"}>InputFilter</Link> ||
      <Link to={"/gallery"}>Gallery</Link> ||
      <Link to={"/fetchapi"}>Fetchapi</Link> ||
      <Link to={"/parenttochild"}>Parent to Child</Link>||
      <Link to={"/childtoparent"}>Child to Parent</Link> ||
      <Link to={"/debouncingsearch"}>Debouncing Search</Link> ||
      <Link to={"/crud"}>Crud</Link>
      <hr />
    </>
  );
};

export default Navbar;
