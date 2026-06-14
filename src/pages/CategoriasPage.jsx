import { useState } from "react";

function CategoriasPage() {
  const [categorias, setCategorias] = useState([
    { id: 1, nome: "Romance" },
    { id: 2, nome: "Distopia" },
    { id: 3, nome: "Tecnologia" },
    { id: 4, nome: "Fantasia" },
    { id: 5, nome: "Ficção Científica" },
    { id: 6, nome: "Suspense" },
    { id: 7, nome: "Terror" },
    { id: 8, nome: "Biografia" },
    { id: 9, nome: "História" }
  ]);

  const [form, setForm] = useState({
    nome: ""
  });

  const [editId, setEditId] = useState(null);

  // atualizar input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // adicionar ou editar
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.nome) return;

    if (editId) {
      setCategorias(
        categorias.map((cat) =>
          cat.id === editId ? { ...cat, ...form } : cat
        )
      );
      setEditId(null);
    } else {
      const novaCategoria = {
        id: Date.now(),
        ...form
      };
      setCategorias([...categorias, novaCategoria]);
    }

    setForm({ nome: "" });
  };

  // deletar
  const handleDelete = (id) => {
    setCategorias(categorias.filter((cat) => cat.id !== id));
  };

  // editar
  const handleEdit = (cat) => {
    setForm(cat);
    setEditId(cat.id);
  };

  return (
    <div>
      <h2 className="mb-4">🏷️ Categorias</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="card p-3 mb-4">
        <div className="row">
          <div className="col">
            <input
              name="nome"
              value={form.nome}
              onChange={handleChange}
              className="form-control"
              placeholder="Nome da categoria"
            />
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
              <th>Categoria</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {categorias.map((cat) => (
              <tr key={cat.id}>
                <td>{cat.nome}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(cat)}
                  >
                    Editar
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(cat.id)}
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

export default CategoriasPage;