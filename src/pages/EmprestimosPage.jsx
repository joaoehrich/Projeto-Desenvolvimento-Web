import { useState } from "react";

function EmprestimosPage() {
  const [emprestimos, setEmprestimos] = useState([
    {
        id: 1,
        usuario: "Thiago Silva",
        livro: "1984",
        retirada: "2026-06-10",
        devolucao: "2026-06-20"
    },
    {
        id: 2,
        usuario: "Maria Souza",
        livro: "Dom Casmurro",
        retirada: "2026-06-12",
        devolucao: "2026-06-22"
    },
    {
        id: 3,
        usuario: "João Pereira",
        livro: "O Pequeno Príncipe",
        retirada: "2026-06-13",
        devolucao: "2026-06-23"
    },
    {
        id: 4,
        usuario: "Ana Costa",
        livro: "Harry Potter e a Pedra Filosofal",
        retirada: "2026-06-14",
        devolucao: "2026-06-24"
    },
    {
        id: 5,
        usuario: "Carlos Mendes",
        livro: "O Senhor dos Anéis",
        retirada: "2026-06-15",
        devolucao: "2026-06-25"
    },
    {
        id: 6,
        usuario: "Fernanda Lima",
        livro: "A Revolução dos Bichos",
        retirada: "2026-06-16",
        devolucao: "2026-06-26"
    },
    {
        id: 7,
        usuario: "Ricardo Alves",
        livro: "Capitães da Areia",
        retirada: "2026-06-17",
        devolucao: "2026-06-27"
    },
    {
        id: 8,
        usuario: "Juliana Rocha",
        livro: "Memórias Póstumas de Brás Cubas",
        retirada: "2026-06-18",
        devolucao: "2026-06-28"
    }
  ]);

  const [form, setForm] = useState({
    usuario: "",
    livro: "",
    retirada: "",
    devolucao: ""
  });

  const [editId, setEditId] = useState(null);

  // atualizar inputs
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // adicionar / editar
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.usuario || !form.livro) return;

    if (editId) {
      setEmprestimos(
        emprestimos.map((emp) =>
          emp.id === editId ? { ...emp, ...form } : emp
        )
      );
      setEditId(null);
    } else {
      const novoEmprestimo = {
        id: Date.now(),
        ...form
      };
      setEmprestimos([...emprestimos, novoEmprestimo]);
    }

    setForm({
      usuario: "",
      livro: "",
      retirada: "",
      devolucao: ""
    });
  };

  // deletar
  const handleDelete = (id) => {
    setEmprestimos(emprestimos.filter((emp) => emp.id !== id));
  };

  // editar
  const handleEdit = (emp) => {
    setForm(emp);
    setEditId(emp.id);
  };

  return (
    <div>
      <h2 className="mb-4">📦 Empréstimos</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="card p-3 mb-4">
        <div className="row">
          <div className="col">
            <input
              name="usuario"
              value={form.usuario}
              onChange={handleChange}
              className="form-control"
              placeholder="Usuário"
            />
          </div>

          <div className="col">
            <input
              name="livro"
              value={form.livro}
              onChange={handleChange}
              className="form-control"
              placeholder="Livro"
            />
          </div>

          <div className="col">
            <input
              type="date"
              name="retirada"
              value={form.retirada}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <div className="col">
            <input
              type="date"
              name="devolucao"
              value={form.devolucao}
              onChange={handleChange}
              className="form-control"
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
              <th>Usuário</th>
              <th>Livro</th>
              <th>Retirada</th>
              <th>Devolução</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {emprestimos.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.usuario}</td>
                <td>{emp.livro}</td>
                <td>{emp.retirada}</td>
                <td>{emp.devolucao}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(emp)}
                  >
                    Editar
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(emp.id)}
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

export default EmprestimosPage;