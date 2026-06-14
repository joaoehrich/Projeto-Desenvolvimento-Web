import { useState } from "react";

function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([
    { id: 1, nome: "Thiago Silva", email: "thiago@email.com", tipo: "Aluno" },
    { id: 2, nome: "Maria Souza", email: "maria@email.com", tipo: "Professor" },
    { id: 3, nome: "João Pereira", email: "joao@email.com", tipo: "Aluno" },
    { id: 4, nome: "Ana Costa", email: "ana@email.com", tipo: "Bibliotecário" },
    { id: 5, nome: "Carlos Mendes", email: "carlos@email.com", tipo: "Professor" },
    { id: 6, nome: "Fernanda Lima", email: "fernanda@email.com", tipo: "Aluno" },
    { id: 7, nome: "Ricardo Alves", email: "ricardo@email.com", tipo: "Bibliotecário" },
    { id: 8, nome: "Juliana Rocha", email: "juliana@email.com", tipo: "Aluno" }
  ]);

  const [form, setForm] = useState({
    nome: "",
    email: "",
    tipo: ""
  });

  const [editId, setEditId] = useState(null);

  // atualizar inputs
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // adicionar ou editar
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.nome || !form.email) return;

    if (editId) {
      setUsuarios(
        usuarios.map((user) =>
          user.id === editId ? { ...user, ...form } : user
        )
      );
      setEditId(null);
    } else {
      const novoUsuario = {
        id: Date.now(),
        ...form
      };
      setUsuarios([...usuarios, novoUsuario]);
    }

    setForm({ nome: "", email: "", tipo: "" });
  };

  // deletar
  const handleDelete = (id) => {
    setUsuarios(usuarios.filter((user) => user.id !== id));
  };

  // editar
  const handleEdit = (user) => {
    setForm(user);
    setEditId(user.id);
  };

  return (
    <div>
      <h2 className="mb-4">👤 Usuários</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="card p-3 mb-4">
        <div className="row">
          <div className="col">
            <input
              name="nome"
              value={form.nome}
              onChange={handleChange}
              className="form-control"
              placeholder="Nome"
            />
          </div>

          <div className="col">
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              className="form-control"
              placeholder="Email"
            />
          </div>

          <div className="col">
            <select
              name="tipo"
              value={form.tipo}
              onChange={handleChange}
              className="form-control"
            >
              <option value="">Tipo</option>
              <option value="Aluno">Aluno</option>
              <option value="Professor">Professor</option>
            </select>
          </div>

          <div className="col">
            <button className="btn btn-success w-100">
              {editId ? "Atualizar" : "Adicionar"}
            </button>
          </div>
        </div>
      </form>

      {/* TABELA */}
      <div className="card p-3">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>Tipo</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {usuarios.map((user) => (
              <tr key={user.id}>
                <td>{user.nome}</td>
                <td>{user.email}</td>
                <td>{user.tipo}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(user)}
                  >
                    Editar
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(user.id)}
                  >
                    Deletar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UsuariosPage;