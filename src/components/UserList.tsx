import { useCallback, useEffect, useMemo, useState } from "react";
import { UserCard } from "./UserCard";
import type { User, UsersState } from "../types/user";

export const UserList = () => {
  const [usersState, setUsersState] = useState<UsersState>({
    loading: true,
    data: [],
    error: null,
  });

  const [searchValue, setSearchValue] = useState<string>("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [counter, setCounter] = useState<number>(0);

  useEffect(() => {
    const fetchUsers = async (): Promise<void> => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 2000));

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const users: User[] = await response.json();

        setUsersState({
          loading: false,
          data: users,
          error: null,
        });
      } catch (error) {
        setUsersState({
          loading: false,
          data: [],
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = useMemo<User[]>(() => {
    console.log("Filtering users...");

    return usersState.data.filter((user) =>
      user.name.toLowerCase().includes(searchValue.toLowerCase())
    );
  }, [usersState.data, searchValue]);

  const handleSelectUser = useCallback((user: User): void => {
    setSelectedUser(user);
  }, []);

  if (usersState.loading) {
    return <p>Loading users...</p>;
  }

  if (usersState.error) {
    return <p className="error">{usersState.error}</p>;
  }

  return (
    <section className="users-section">
      <h1>React Memoization Demo</h1>

      <p>
        This project demonstrates <strong>useMemo</strong>,{" "}
        <strong>useCallback</strong> and <strong>React.memo</strong>.
      </p>

      <div className="controls">
        <input
          type="text"
          placeholder="Search user..."
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
        />

        <button onClick={() => setCounter((prevCounter) => prevCounter + 1)}>
          Counter: {counter}
        </button>
      </div>

      {selectedUser && (
        <div className="selected-user">
          Selected user: <strong>{selectedUser.name}</strong>
        </div>
      )}

      <ul className="users-list">
        {filteredUsers.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onSelectUser={handleSelectUser}
          />
        ))}
      </ul>
    </section>
  );
};