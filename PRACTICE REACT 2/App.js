import React from "react";
import { createBrowserRouter } from "react-router-dom";
import ReactDOM from "react-dom/client";
import { Link } from "react-router-dom";
// const parent = React.createElement(
//   "div",
//   { id: "parent" },
//   [
//     React.createElement(
//       "div",
//       { id: "child", key: "child1" },
//       [
//         React.createElement("h1", { key: "h1a" }, "I AM TANISH"),
//         React.createElement("h1", { key: "h1b" }, "I AM TANISH"),
//       ]
//     ),
//     React.createElement(
//       "div",
//       { id: "child2", key: "child2" },
//       [
//         React.createElement("h1", { key: "h2a" }, "I AM TANISH"),
//         React.createElement("h1", { key: "h2b" }, "I AM TANISH"),
//       ]
//     ),
//   ]
// );

const Header=()=>{
    return (
        <div>
            <h1>THE TANISH TANDON</h1>
            <Link to="Home">Home</Link>

            <Link to="About">About</Link>
            <Link to="Grocery">Grocery</Link>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
