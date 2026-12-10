import { useState, useEffect } from "react";
import axios from "axios";
import SearchBar from "./Components/SearchBar";
import UserCard from "./Components/UserCard";
import UserDetails from "./Components/UserDetails";
import studentProfiles from "./data/studentProfiles";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/users"
  );

  // The API gives 10 users, but takes the studentProfiles data and merges it with the API data based on the user id.
  // For each one, the original data is kept but overwrites it 
  // student profile that has the same id. If no match exists,
  // the original API data is kept.
  const studentUsers = response.data.map((user) => ({
    ...user,
    ...studentProfiles[user.id],
  }));

  setUsers(studentUsers);
} catch (err) {
        setError("Failed to load users. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="message">Loading users...</p>;
  if (error) return <p className="message error">{error}</p>;

  return (
    <div className="container">
      <h1>Student Directory</h1>
      <SearchBar search={search} setSearch={setSearch} />

      {filteredUsers.length === 0 ? (
        <p className="message">No users found.</p>
      ) : (
        <div className="grid">
          {filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onSelect={() => setSelectedUser(user)}
            />
          ))}
        </div>
      )}

      {selectedUser && (
        <UserDetails
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  );
}

export default App;