import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchItems } from './itemSlice'
import { Search, MapPin, Clock, Filter } from 'lucide-react'
import Loader from '../../shared/components/Loader'
import { formatDistanceToNow } from 'date-fns'

const CATEGORIES = ['', 'electronics', 'clothing', 'books', 'id_card', 'keys', 'bag', 'wallet', 'other']
const STATUSES = ['', 'lost', 'found', 'claimed', 'returned']
const CATEGORY_ICONS = { electronics: '💻', clothing: '👕', books: '📚', id_card: '🪪', keys: '🔑', bag: '🎒', wallet: '👛', other: '📦' }

export default function ItemList() {
  const dispatch = useDispatch()
  const { list, loading } = useSelector(s => s.items)
  const [filters, setFilters] = useState({ status: 'lost', category: '', q: '' })

  useEffect(() => {
    const params = {}
    if (filters.status) params.status = filters.status
    if (filters.category) params.category = filters.category
    if (filters.q) params.q = filters.q
    dispatch(fetchItems(params))
  }, [filters.status, filters.category])

  const handleSearch = (e) => {
    e.preventDefault()
    dispatch(fetchItems({ q: filters.q, status: filters.status || undefined, category: filters.category || undefined }))
  }

  return (
    <div className="page">
      <h1 className="page-title">Browse Items</h1>
      <p className="page-sub">Search lost & found items reported on campus</p>

      {/* Search + Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8, flex: 1, minWidth: 260 }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              placeholder="Search items..."
              value={filters.q}
              onChange={e => setFilters({ ...filters, q: e.target.value })}
              style={{ paddingLeft: 36 }}
            />
          </div>
          <button type="submit" className="btn btn-primary">Search</button>
        </form>

        <select value={filters.status} onChange={e => setFilters({ ...filters, status: e.target.value })} style={{ width: 'auto', minWidth: 120 }}>
          {STATUSES.map(s => <option key={s} value={s}>{s ? s.charAt(0).toUpperCase() + s.slice(1) : 'All Status'}</option>)}
        </select>

        <select value={filters.category} onChange={e => setFilters({ ...filters, category: e.target.value })} style={{ width: 'auto', minWidth: 140 }}>
          {CATEGORIES.map(c => <option key={c} value={c}>{c ? (CATEGORY_ICONS[c] + ' ' + c.charAt(0).toUpperCase() + c.slice(1)) : 'All Categories'}</option>)}
        </select>
      </div>

      {/* Stats bar */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        {['lost', 'found', 'claimed'].map(s => (
          <button key={s} onClick={() => setFilters({ ...filters, status: s })}
            className="btn" style={{
              padding: '6px 14px', fontSize: 13,
              background: filters.status === s ? 'var(--accent-soft)' : 'transparent',
              border: `1.5px solid ${filters.status === s ? 'var(--accent)' : 'var(--border)'}`,
              color: filters.status === s ? 'var(--accent)' : 'var(--text-muted)',
            }}>
            <span className={`badge badge-${s}`} style={{ padding: '2px 8px', fontSize: 11 }}>{s}</span>
            {list.filter(i => i.status === s).length}
          </button>
        ))}
      </div>

      {loading ? <Loader /> : list.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: 48 }}>🔍</div>
          <h3>No items found</h3>
          <p>Try changing filters or <Link to="/report">report a new item</Link></p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {list.map(item => <ItemCard key={item.id} item={item} />)}
        </div>
      )}
    </div>
  )
}

function ItemCard({ item }) {
  return (
    <Link to={`/items/${item.id}`} style={{ textDecoration: 'none' }}>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12, cursor: 'pointer' }}>
        {item.image_urls?.length > 0 ? (
          <img src={item.image_urls[0]} alt={item.title}
            style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 8, background: 'var(--bg)' }} />
        ) : (
          <div style={{ width: '100%', height: 120, background: 'var(--bg)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>
            {CATEGORY_ICONS[item.category] || '📦'}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.3 }}>{item.title}</h3>
          <span className={`badge badge-${item.status}`}>{item.status}</span>
        </div>

        {item.description && (
          <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {item.description}
          </p>
        )}

        <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--text-muted)', marginTop: 'auto' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <MapPin size={12} /> {item.location}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: 'auto' }}>
            <Clock size={12} /> {formatDistanceToNow(new Date(item.date_reported), { addSuffix: true })}
          </span>
        </div>
      </div>
    </Link>
  )
}
