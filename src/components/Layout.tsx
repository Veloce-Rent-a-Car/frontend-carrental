import { Outlet, Link, useLocation, NavLink } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useState, type ReactNode } from 'react'

interface LayoutProps { children?: ReactNode }
const navItems = [
  { path: '/carros', label: 'Veículos', icon: '🚘', description: 'Gerencie sua frota' },
  { path: '/alugueis', label: 'Aluguéis', icon: '🗓️', description: 'Reservas e contratos' },
  { path: '/pagamentos', label: 'Pagamentos', icon: '💳', description: 'Controle financeiro' },
  { path: '/relatorios', label: 'Relatórios', icon: '📊', description: 'Dados e indicadores' },
]
const Layout = ({ children }: LayoutProps) => {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const current = navItems.find(item => location.pathname.startsWith(item.path)) ?? navItems[0]
  return (
    <div className="app-shell">
      {menuOpen && <button className="mobile-overlay" aria-label="Fechar menu" onClick={() => setMenuOpen(false)} />}
      <aside className={`app-sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <Link to="/carros" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-icon">V</span><span><strong>VELOCE</strong><small>RENT A CAR</small></span>
        </Link>
        <div className="sidebar-section-label">MENU PRINCIPAL</div>
        <nav className="sidebar-nav" aria-label="Navegação principal">
          {navItems.map(item => <NavLink key={item.path} to={item.path} onClick={() => setMenuOpen(false)} className={({isActive}) => `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}><span className="sidebar-link-icon">{item.icon}</span><span>{item.label}</span><span className="sidebar-chevron">›</span></NavLink>)}
        </nav>
        <div className="sidebar-bottom"><div className="sidebar-help"><span>✦</span><strong>Gestão simplificada</strong><p>Todos os seus veículos e aluguéis em um só lugar.</p></div><div className="sidebar-user"><span className="user-avatar">{user?.nome?.charAt(0)?.toUpperCase() || 'U'}</span><span className="user-details"><strong>{user?.nome || 'Usuário'}</strong><small>Minha conta</small></span><button className="logout-button" onClick={logout} title="Sair" aria-label="Sair">↪</button></div></div>
      </aside>
      <div className="app-content"><header className="app-topbar"><div className="topbar-left"><button className="menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Abrir menu">☰</button><span className="breadcrumb">Painel <span>/</span> <strong>{current.label}</strong></span></div><div className="topbar-right"><span className="topbar-status"><i /> Sistema online</span><span className="topbar-avatar">{user?.nome?.charAt(0)?.toUpperCase() || 'U'}</span></div></header><main className="app-main"><div className="page-intro"><div><span className="eyebrow">PAINEL DE CONTROLE</span><h2>{current.icon} {current.label}</h2><p>{current.description}</p></div><span className="page-intro-mark">VELOCE / ADMIN</span></div>{children ?? <Outlet />}</main><footer className="app-footer">© {new Date().getFullYear()} Veloce Rent a Car <span>Gestão de locação de veículos</span></footer></div>
    </div>
  )
}
export default Layout
