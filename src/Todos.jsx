import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data.slice(0, 10)));
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h2>Todos</h2>

      <button onClick={logout} style={{ marginBottom: 20 }}>
        Logout
      </button>

      {todos.map((todo) => (
        <div
          key={todo.id}
          style={{
            padding: 10,
            marginBottom: 10,
            background: "#f3f3f3",
            borderRadius: 5,
          }}
        >
          <Link to={`/todos/${todo.id}`} style={{ textDecoration: "none" }}>
            {todo.title}
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Todos;