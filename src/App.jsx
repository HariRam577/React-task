import React, { useContext } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Counter from "./Task1/Counter";
import Navbar from "./Navbar/Navbar";
import TodoList from "./Task2/TodoList";
import ShowHide from "./Task3/ShowHide";
import Dynamic from "./Dynamic Styling/Dynamic";
import PaginationExample from "./PaginationExample/PaginationExample";
import InputFilter from "./InputFilter/InputFilter";
import Gallery from "./Gallery/Gallery";
import Fetchapi from "./Fetch API Data/Fetchapi";
import useFetch from "./Custom Hook/useFetch";
import ParanttoChild from "./Parent to Child/ParanttoChild";
import Parent from "./Child to Parant/Parant";
import { Themecontext, ThemeProvider } from "./Theme Toggle/Themecontext";
import DebouncingSearch from "./Debounce Search/DebouncingSearch";
import Crud from "./Crud/Crud";

const AppContent = () => {
  const { theme, toggleTheme } = useContext(Themecontext);

  return (
    <div
      style={{
        background: theme === "light" ? "#fff" : "#000",
        color: theme === "light" ? "#000" : "#fff",
        minHeight: "100vh",
      }}
    >
      <h4>
        App - <button onClick={toggleTheme}>Toggle Theme</button>
      </h4>

      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/counter" element={<Counter />} />
          <Route path="/todo" element={<TodoList />} />
          <Route path="/showhide" element={<ShowHide />} />
          <Route path="/dynamic" element={<Dynamic />} />
          <Route path="/pagination" element={<PaginationExample />} />
          <Route path="/inpfilter" element={<InputFilter />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/fetchapi" element={<Fetchapi />} />
          <Route path="/usefetch" element={<useFetch />} />
          <Route path="/parenttochild" element={<ParanttoChild />} />
          <Route path="/childtoparent" element={<Parent />} />
          <Route path="/debouncingsearch" element={<DebouncingSearch />} />
          <Route path="/crud" element={<Crud />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

const App = () => (
  <ThemeProvider>
    <AppContent />
  </ThemeProvider>
);

export default App;
