import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchItem, deleteItem } from './itemSlice'
import ClaimModal from '../claims/ClaimModal'
import { MapPin, Clock, User, Trash2, Edit, ArrowLeft } from 'lucide-react'
import Loader from '../../shared/components/Loader'
import { formatDistanceToNow } from 'date-fns'
import toast from 'react-hot-toast'

const CATEGORY_ICONS = { electronics: '💻', clothing: '👕', books: '📚', id_card: '🪪', keys: '🔑', bag: '🎒', wallet: '👛', other: '📦' }

export default function ItemDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { current: item, loading } = useSelector(s => s.items)
  const { user } = useSelector(s => s.auth)
  const [showClaim, setShowClaim] = useState(false)
  const [imgIdx, setImgIdx] = useState(0)

  useEffect(() => { dispatch(fetchItem(id)) }, [id])

  const handleDelete = async () => {
    if (!confirm('Delete this item?')) return
    await dispatch(deleteItem(id))
    toast.success('Item deleted')
    navigate('/items')
  }

  if (loading || !item) return <Loader />

  const isOwner = user && item.reporter_id === user.id
  const canClaim = user && !isOwner && ['lost', 'found'].includes(item.status)

  return (
    <div className="page" style={{ maxWidth: 800 }}>
      <button onClick={() => navigate(-1)} className="btn btn-ghost" style={{ marginBottom: 20, padding: '6px 12px', fontSize: 13 }}>
        <ArrowLeft size={14} /> Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: item.image_urls?.length ? '1fr 1fr' : '1fr', gap: 32 }}>
        {/* Images */}
        {item.image_urls?.length > 0 && (
          <div>
            <img src={item.image_urls[imgIdx]} alt={item.title}
              style={{ width: '100%', borderRadius: 12, objectFit: 'cover', maxHeight: 320, background: 'var(--bg-card)' }} />
            {item.image_urls.length > 1 && (
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                {item.image_urls.map((url, i) => (
                  <img key={i} src={url} alt="" onClick={() => setImgIdx(i)}
                    style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 6, cursor: 'pointer', border: `2px solid ${i === imgIdx ? 'var(--accent)' : 'transparent'}` }} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: 32 }}>{CATEGORY_ICONS[item.category]}</span>
              <h1 style={{ fontSize: 24, marginTop: 8 }}>{item.title}</h1>
            </div>
            <span className={`badge badge-${item.status}`}>{item.status}</span>
          </div>

          {item.description && (
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: 14 }}>{item.description}</p>
          )}

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <InfoRow icon={<MapPin size={14} />} label="Location" value={item.location} />
            <InfoRow icon={<Clock size={14} />} label="Reported" value={formatDistanceToNow(new Date(item.date_reported), { addSuffix: true })} />
            {item.date_lost_found && (
              <InfoRow icon={<Clock size={14} />} label="Date Lost/Found" value={new Date(item.date_lost_found).toLocaleDateString()} />
            )}
            <InfoRow icon={<span>🏷️</span>} label="Category" value={item.category.replace('_', ' ')} />
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {canClaim && (
              <button className="btn btn-primary" onClick={() => setShowClaim(true)}>
                📋 Submit Claim
              </button>
            )}
            {isOwner && (
              <>
                <button className="btn btn-ghost" onClick={() => navigate(`/items/${id}/edit`)}>
                  <Edit size={14} /> Edit
                </button>
                <button className="btn btn-danger" onClick={handleDelete}>
                  <Trash2 size={14} /> Delete
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {showClaim && <ClaimModal itemId={item.id} onClose={() => setShowClaim(false)} />}
    </div>
  )
}

function InfoRow({ icon, label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <span style={{ color: 'var(--text-muted)', display: 'flex' }}>{icon}</span>
      <span style={{ fontSize: 13, color: 'var(--text-muted)', minWidth: 90 }}>{label}</span>
      <span style={{ fontSize: 14, fontWeight: 500 }}>{value}</span>
    </div>
  )
}
