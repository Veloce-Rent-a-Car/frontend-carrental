import { createBrowserRouter, Outlet, Navigate } from 'react-router-dom'
import { ProtectedRoute } from './ProtectedRoute'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { CarrosPage } from '@/features/carros/pages/CarrosPage'
import { AlugueisPage } from '@/features/alugueis/pages/AlugueisPage'
import { PagamentosPage } from '@/features/pagamentos/pages/PagamentosPage'
import { RelatoriosPage } from '@/features/relatorios/pages/RelatoriosPage'
import { AuthProvider } from '@/features/auth/hooks/useAuth'
import Layout from '@/components/Layout'
import { createElement } from 'react'

const AuthLayout = () => createElement(AuthProvider, null, createElement(Outlet))
const PrivateLayout = () => createElement(ProtectedRoute, null, createElement(Layout, null, createElement(Outlet)))

export const router = createBrowserRouter([
  {
    element: createElement(AuthLayout),
    children: [
      { path: '/login', element: createElement(LoginPage) },
      {
        element: createElement(PrivateLayout),
        children: [
          { index: true, element: createElement(Navigate, { to: '/carros', replace: true }) },
          { path: 'carros', element: createElement(CarrosPage) },
          { path: 'alugueis', element: createElement(AlugueisPage) },
          { path: 'pagamentos', element: createElement(PagamentosPage) },
          { path: 'relatorios', element: createElement(RelatoriosPage) },
        ],
      },
    ],
  },
])
