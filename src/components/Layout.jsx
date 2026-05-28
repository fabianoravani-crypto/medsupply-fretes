import { BarChart3, ClipboardList, Database, LogOut, Settings, Users } from 'lucide-react'
import { roleLabel } from '../utils/formatters'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Indicadores', icon: BarChart3, roles: ['read', 'write', 'power'] },
  { id: 'records', label: 'Formularios', icon: ClipboardList, roles: ['read', 'write', 'power'] },
  { id: 'users', label: 'Usuarios', icon: Users, roles: ['power'] },
  { id: 'settings', label: 'Config.', icon: Settings, roles: ['power'] },
]

export function Layout({ user, activePage, onPageChange, onLogout, children }) {
  const visibleItems = NAV_ITEMS.filter((item) => item.roles.includes(user.role))

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Database size={20} /></div>
          <div>
            <strong>MedSupply</strong>
            <span>Fretes & CTEs</span>
          </div>
        </div>

        <nav className="nav-list" aria-label="Navegacao principal">
          {visibleItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                onClick={() => onPageChange(item.id)}
                type="button"
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-user">
          <div>
            <strong>{user.name}</strong>
            <span>{roleLabel(user.role)}</span>
          </div>
          <button className="icon-button" onClick={onLogout} title="Sair" type="button">
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      <main className="main-content">{children}</main>
    </div>
  )
}
