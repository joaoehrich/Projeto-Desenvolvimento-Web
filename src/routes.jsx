import { createBrowserRouter } from 'react-router-dom';

import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import SobrePage from './pages/SobrePage';
import LivrosPage from './pages/LivrosPage';
import UsuariosPage from './pages/UsuariosPage';
import EmprestimosPage from './pages/EmprestimosPage';
import CategoriasPage from './pages/CategoriasPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LoginPage />
  },
  {
    path: '/dashboard',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: 'sobre',
        element: <SobrePage />
      }
    ]
  },
  {
  path: "/dashboard",
  element: <Layout />,
  children: [
    { index: true, element: <HomePage /> },
    { path: "livros", element: <LivrosPage /> },
    { path: "usuarios", element: <UsuariosPage /> },
    { path: "emprestimos", element: <EmprestimosPage /> },
    { path: "categorias", element: <CategoriasPage /> }
  ]
}
]);