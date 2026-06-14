import React from 'react';

function HomePage() {
  return (
    <div>
      {/* TÍTULO */}
      <div className="d-sm-flex align-items-center justify-content-between mb-4">
        <h1 className="h3 mb-0 text-gray-800">📚 Dashboard da Biblioteca</h1>
      </div>

      {/* CARDS */}
      <div className="row">

        {/* LIVROS */}
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-primary shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                    Livros
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    120 cadastrados
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fas fa-book fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* USUÁRIOS */}
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-success shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs font-weight-bold text-success text-uppercase mb-1">
                    Usuários
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    45 ativos
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fas fa-user fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* EMPRÉSTIMOS */}
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-warning shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs font-weight-bold text-warning text-uppercase mb-1">
                    Empréstimos
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    12 em andamento
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fas fa-exchange-alt fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CATEGORIAS */}
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-info shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs font-weight-bold text-info text-uppercase mb-1">
                    Categorias
                  </div>
                  <div className="h5 mb-0 font-weight-bold text-gray-800">
                    8 tipos
                  </div>
                </div>
                <div className="col-auto">
                  <i className="fas fa-tags fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* FRASE FINAL */}
      <div className="card shadow p-4">
        <h5>📌 Bem-vindo ao Sistema de Biblioteca</h5>
        <p className="mb-0">
          Gerencie livros, usuários, empréstimos e categorias de forma simples e organizada.
        </p>
      </div>

    </div>
  );
}

export default HomePage;