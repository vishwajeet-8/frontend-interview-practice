import { useReducer, useState } from "react";

const initialState = { todos: [], input: "" };
function reducer(state, action) {
  switch (action.type) {
    case "set_todo":
      return {
        ...state,
        input: action.payload,
      };
    case "add_todo":
      return {
        ...state,
        todos: [
          ...state.todos,
          { id: Date.now(), text: state.input, done: false },
        ],
        input: "",
      };
    case "toggle_todo":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload ? { ...todo, done: !todo.done } : todo,
        ),
      };
    case "delete_todo":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };
    default:
      return state;
  }
}
export default function TodoApp() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <input
        type="text"
        value={state.input}
        onChange={(e) =>
          dispatch({ type: "set_todo", payload: e.target.value })
        }
      />
      <button onClick={() => dispatch({ type: "add_todo" })}>Add</button>
      <div>
        {state.todos.map((todo) => (
          <p
            key={todo.id}
            onClick={() => dispatch({ type: "toggle_todo", payload: todo.id })}
            style={{ textDecoration: todo.done ? "line-through" : "none" }}
          >
            {todo.text}
            <span
              onClick={() =>
                dispatch({ type: "delete_todo", payload: todo.id })
              }
            >
              ❎
            </span>
          </p>
        ))}
      </div>
    </div>
  );
}

// const initialState = { todos: [], input: "" };

// function reducer(state, action) {
//   switch (action.type) {
//     case "set_input":
//       return { ...state, input: action.payload };

//     case "add_todo":
//       return {
//         ...state,
//         todos: [
//           ...state.todos,
//           { id: Date.now(), text: state.input, done: false },
//         ],
//         input: "",
//       };

//     case "toggle_todo":
//       return {
//         ...state,
//         todos: state.todos.map((todo) =>
//           todo.id === action.payload ? { ...todo, done: !todo.done } : todo,
//         ),
//       };

//     case "delete_todo":
//       return {
//         ...state,
//         todos: state.todos.filter((todo) => todo.id !== action.payload),
//       };

//     default:
//       return state;
//   }
// }

// export default function TodoApp() {
//   const [state, dispatch] = useReducer(reducer, initialState);

//   return (
//     <div>
//       <input
//         value={state.input}
//         onChange={(e) =>
//           dispatch({ type: "set_input", payload: e.target.value })
//         }
//       />
//       <button onClick={() => dispatch({ type: "add_todo" })}>Add</button>

//       {state.todos.map((todo) => (
//         <div key={todo.id}>
//           <span
//             style={{ textDecoration: todo.done ? "line-through" : "none" }}
//             onClick={() => dispatch({ type: "toggle_todo", payload: todo.id })}
//           >
//             {todo.text}
//           </span>
//           <button
//             onClick={() => dispatch({ type: "delete_todo", payload: todo.id })}
//           >
//             ✕
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }
