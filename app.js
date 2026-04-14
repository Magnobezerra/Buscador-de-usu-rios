import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Buscador de Usuários</h1>

      <input
        type="text"
        placeholder="Buscar usuário..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <div className="skeleton"></div>}

      {error && <p>Erro ao carregar usuários.</p>}

      <div className="container">
        {filteredUsers.map(user => (
          <div
            className="card"
            key={user.id}
            onClick={() => setSelectedUser(user)}
          >
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>{user.address.city}</p>
          </div>
        ))}
      </div>

      {selectedUser && (
        <div className="modal" onClick={() => setSelectedUser(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedUser.name}</h2>
            <p>Email: {selectedUser.email}</p>
            <p>Telefone: {selectedUser.phone}</p>
            <p>Empresa: {selectedUser.company.name}</p>
            <button onClick={() => setSelectedUser(null)}>Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;