import React from "react";
import useUsers from "./hooks/useUsers";
import UserCard from "./components/UserCard";
import "./App.css";

export default function App() {
  const { users, loading, error } = useUsers();

  if (loading) {
    return <h1 className="status">Loading...</h1>;
  }

  if (error) {
    return <h1 className="status error">{error}</h1>;
  }

  return (
    <div className="app">
      <h1 className="title">Users Dashboard</h1>

      <div className="grid">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}