import { useEffect, useState } from "react";
import { getUsers } from "./services/api";
import SearchBar from "./components/SearchBar";
import DataList from "./components/DataList";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    getUsers().then((res) => setUsers(res.data));
  }, []);

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <div className="container">
        <h1>🔍 User Search</h1>
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <DataList data={filtered} />
      </div>
    </div>
  );
}

export default App;