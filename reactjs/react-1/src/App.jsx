import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Debounce from "./components/debounce";
import Cart from "./components/cart";
import  TodoApp  from "./components/todoApp";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <Debounce /> */}
      {/* <Cart /> */}
      <TodoApp />
    </>
  );
}

export default App;
