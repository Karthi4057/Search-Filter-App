 import React, { useState } from "react";

const dataList = [
  "Apple",
  "Banana",
  "Cherry",
  "Dates",
  "Elderberry",
  "Fig",
  "Grapes",
  "Honeydew",
  "Kiwi",
  "Lemon",
  "Mango",
  "Orange",
  "Papaya",
  "Pineapple",
  "Strawberry",
  "Watermelon"
];

const SearchList = () => {
  const [search, setSearch] = useState("");

  const filteredData = dataList.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search fruits..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredData.length > 0 ? (
          filteredData.map((item, index) => (
            <li key={index}>{item}</li>
          ))
        ) : (
          <p className="no-results">No results found ❌</p>
        )}
      </ul>
    </div>
  );
};

export default SearchList;
