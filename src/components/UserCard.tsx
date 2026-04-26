import React from "react";
import type { User } from "../types/user";

interface UserCardProps {
  user: User;
  onSelectUser: (user: User) => void;
}

const UserCardComponent = ({ user, onSelectUser }: UserCardProps) => {
  console.log("Render UserCard:", user.name);

  return (
    <li className="user-card">
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <p>{user.company.name}</p>

      <button onClick={() => onSelectUser(user)}>
        Select user
      </button>
    </li>
  );
};

export const UserCard = React.memo(UserCardComponent);