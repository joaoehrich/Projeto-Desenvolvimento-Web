// src/components/Layout.jsx
import React from 'react';
import { Link, Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div id="wrapper">
      {/* SIDEBAR */}
      <ul
        className="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion"
        id="accordionSidebar"
      >
        <Link
          className="sidebar-brand d-flex align-items-center justify-content-center"
          to="/dashboard"
        >
          <div className="sidebar-brand-icon rotate-n-15">
            <i className="fas fa-book"></i>
          </div>
          <div className="sidebar-brand-text mx-3">
            Biblioteca
          </div>
        </Link>

        <hr className="sidebar-divider my-0" />

        {/* DASHBOARD */}
        <li className="nav-item">
          <Link className="nav-link" to="/dashboard">
            <i className="fas fa-fw fa-tachometer-alt"></i>
            <span>Dashboard</span>
          </Link>
        </li>

        {/* LIVROS */}
        <li className="nav-item">
          <Link className="nav-link" to="/dashboard/livros">
            <i className="fas fa-fw fa-book"></i>
            <span>Livros</span>
          </Link>
        </li>

        {/* USUÁRIOS */}
        <li className="nav-item">
          <Link className="nav-link" to="/dashboard/usuarios">
            <i className="fas fa-fw fa-user"></i>
            <span>Usuários</span>
          </Link>
        </li>

        {/* EMPRÉSTIMOS */}
        <li className="nav-item">
          <Link className="nav-link" to="/dashboard/emprestimos">
            <i className="fas fa-fw fa-exchange-alt"></i>
            <span>Empréstimos</span>
          </Link>
        </li>

        {/* CATEGORIAS */}
        <li className="nav-item">
          <Link className="nav-link" to="/dashboard/categorias">
            <i className="fas fa-fw fa-tags"></i>
            <span>Categorias</span>
          </Link>
        </li>
      </ul>

      {/* CONTEÚDO PRINCIPAL */}
      <div id="content-wrapper" className="d-flex flex-column">
        <div id="content">

          {/* TOPBAR */}
          <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow">
            <ul className="navbar-nav ml-auto">
              <span className="mr-2 d-none d-lg-inline text-gray-600 small">
                Sistema Biblioteca
              </span>
            </ul>
          </nav>

          {/* PÁGINAS */}
          <div className="container-fluid">
            <Outlet />
          </div>

        </div>
      </div>
    </div>
  );
}

export default Layout;