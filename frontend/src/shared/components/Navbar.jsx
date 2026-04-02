import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../features/auth/authSlice'
import NotificationBell from '../../features/notifications/NotificationBell'
import { Search, Plus, LogOut, User } from 'lucide-react'

export default function Navbar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useSelector(s => s.auth)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(15,15,17,0.9)', backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border)',
      padding: '0 24px',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', height: 60, gap: 32 }}>
        {/* Logo */}
        <Link to="/" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 18, color: 'var(--text)', display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <span style={{ background: 'var(--accent)', width: 28, height: 28, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🔍</span>
          Lost&amp;Found
        </Link>

        {/* Nav links */}
        {user && (
          <div style={{ display: 'flex', gap: 4, flex: 1 }}>
            {[{ label: 'Browse', path: '/items' }, { label: 'My Reports', path: '/my-items' }, { label: 'My Claims', path: '/my-claims' }].map(link => (
              <Link key={link.path} to={link.path} style={{
                padding: '6px 14px', borderRadius: 8, fontSize: 14, fontWeight: 500,
                color: isActive(link.path) ? 'var(--accent)' : 'var(--text-muted)',
                background: isActive(link.path) ? 'var(--accent-soft)' : 'transparent',
                textDecoration: 'none', transition: 'all 0.2s',
              }}>
                {link.label}
              </Link>
            ))}
          </div>
        )}

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          {user ? (
            <>
              <NotificationBell />
              <Link to="/report" className="btn btn-primary" style={{ padding: '7px 14px', fontSize: 13 }}>
                <Plus size={14} /> Report
              </Link>
              <button onClick={handleLogout} className="btn btn-ghost" style={{ padding: '7px 12px' }}>
                <LogOut size={14} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost" style={{ padding: '7px 16px', fontSize: 13 }}>Login</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '7px 16px', fontSize: 13 }}>Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
