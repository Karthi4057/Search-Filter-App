 import React from "react";
import SearchList from "./components/SearchList";
import "./index.css";

const App = () => {
  return (
    <div className="container">
      <h1>🔎 Real-Time Search / Filter List</h1>
      <SearchList />
    </div>
  );
};

export default App;
