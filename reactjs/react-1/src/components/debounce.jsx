import React, { useState } from "react";

function Debounce() {
  const [data, setData] = useState();
  function getData(e) {
    setData(e.target.value);
  }

  function debounce(func, delay) {
    let timer;
    return function (e) {
      clearTimeout(timer);
      timer = setTimeout(() => {
        func(e);
      }, delay);
    };
  }
  const handleKey = debounce(getData, 300);

  return (
    <div>
      <h1>Search Bar</h1>
      <input
        style={{ width: "300px", height: "30px" }}
        type="text"
        onKeyUp={(e) => handleKey(e)}
      />
      <p>
        Search for <span style={{ fontStyle: "italic" }}>{data}</span>
      </p>
    </div>
  );
}

export default Debounce;
