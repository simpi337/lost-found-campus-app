import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchItems } from '../items/itemSlice'
import { claimsAPI } from '../../services/api'
import { formatDistanceToNow } from 'date-fns'
import { Plus, MapPin } from 'lucide-react'
import Loader from '../../shared/components/Loader'
import { useState } from 'react'

const CATEGORY_ICONS = { electronics: '💻', clothing: '👕', books: '📚', id_card: '🪪', keys: '🔑', bag: '🎒', wallet: '👛', other: '📦' }

export default function MyItems() {
  const dispatch = useDispatch()
  const { list, loading } = useSelector(s => s.items)
  const { user } = useSelector(s => s.auth)
  const [pendingClaims, setPendingClaims] = useState({})

  const myItems = list.filter(i => i.reporter_id === user?.id)

  useEffect(() => { dispatch(fetchItems({})) }, [])

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 className="page-title">My Reports</h1>
          <p className="page-sub">Items you've reported on campus</p>
        </div>
        <Link to="/report" className="btn btn-primary"><Plus size={15} /> New Report</Link>
      </div>

      {loading ? <Loader /> : myItems.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: 48 }}>📋</div>
          <h3>No reports yet</h3>
          <p>Lost something? <Link to="/report">Report it now</Link></p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {myItems.map(item => (
            <Link to={`/items/${item.id}`} key={item.id} style={{ textDecoration: 'none' }}>
              <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ fontSize: 32, flexShrink: 0 }}>{CATEGORY_ICONS[item.category] || '📦'}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <h3 style={{ fontSize: 15 }}>{item.title}</h3>
                    <span className={`badge badge-${item.status}`}>{item.status}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text-muted)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={11} />{item.location}</span>
                    <span>{formatDistanceToNow(new Date(item.date_reported), { addSuffix: true })}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
