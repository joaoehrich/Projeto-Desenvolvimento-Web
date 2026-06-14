import { useState } from "react";

function LivrosPage() {
  const [livros, setLivros] = useState([
    { id: 1, titulo: "1984", autor: "George Orwell", categoria: "Distopia", quantidade: 5 },
    { id: 2, titulo: "Dom Casmurro", autor: "Machado de Assis", categoria: "Romance", quantidade: 3 },
    { id: 3, titulo: "O Pequeno Príncipe", autor: "Antoine de Saint-Exupéry", categoria: "Infantil", quantidade: 7 },
    { id: 4, titulo: "Harry Potter e a Pedra Filosofal", autor: "J. K. Rowling", categoria: "Fantasia", quantidade: 4 },
    { id: 5, titulo: "O Senhor dos Anéis", autor: "J. R. R. Tolkien", categoria: "Fantasia", quantidade: 2 },
    { id: 6, titulo: "A Revolução dos Bichos", autor: "George Orwell", categoria: "Sátira", quantidade: 6 },
    { id: 7, titulo: "Capitães da Areia", autor: "Jorge Amado", categoria: "Romance", quantidade: 3 },
    { id: 8, titulo: "Memórias Póstumas de Brás Cubas", autor: "Machado de Assis", categoria: "Clássico", quantidade: 5 }
  ]);

  const [form, setForm] = useState({
    titulo: "",
    autor: "",
    categoria: "",
    quantidade: ""
  });

  const [editId, setEditId] = useState(null);

  // 📌 atualizar inputs
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 📌 adicionar ou editar
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.titulo || !form.autor) return;

    if (editId) {
      setLivros(
        livros.map((livro) =>
          livro.id === editId ? { ...livro, ...form } : livro
        )
      );
      setEditId(null);
    } else {
      const novoLivro = {
        id: Date.now(),
        ...form
      };
      setLivros([...livros, novoLivro]);
    }

    setForm({ titulo: "", autor: "", categoria: "", quantidade: "" });
  };

  // 📌 deletar
  const handleDelete = (id) => {
    setLivros(livros.filter((livro) => livro.id !== id));
  };

  // 📌 editar
  const handleEdit = (livro) => {
    setForm(livro);
    setEditId(livro.id);
  };

  return (
    <div>
      <h2 className="mb-4">📖 Livros</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="card p-3 mb-4">
        <div className="row">
          <div className="col">
            <input
              name="titulo"
              value={form.titulo}
              onChange={handleChange}
              className="form-control"
              placeholder="Título"
            />
          </div>

          <div className="col">
            <input
              name="autor"
              value={form.autor}
              onChange={handleChange}
              className="form-control"
              placeholder="Autor"
            />
          </div>

          <div className="col">
            <input
              name="categoria"
              value={form.categoria}
              onChange={handleChange}
              className="form-control"
              placeholder="Categoria"
            />
          </div>

          <div className="col">
            <input
              name="quantidade"
              type="number"
              value={form.quantidade}
              onChange={handleChange}
              className="form-control"
              placeholder="Qtd"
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
              <th>Título</th>
              <th>Autor</th>
              <th>Categoria</th>
              <th>Quantidade</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {livros.map((livro) => (
              <tr key={livro.id}>
                <td>{livro.titulo}</td>
                <td>{livro.autor}</td>
                <td>{livro.categoria}</td>
                <td>{livro.quantidade}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(livro)}
                  >
                    Editar
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(livro.id)}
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

export default LivrosPage;