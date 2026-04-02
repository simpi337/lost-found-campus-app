import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { createItem } from './itemSlice'
import { itemsAPI } from '../../services/api'
import { Upload, X } from 'lucide-react'
import toast from 'react-hot-toast'

const CATEGORIES = ['electronics', 'clothing', 'books', 'id_card', 'keys', 'bag', 'wallet', 'other']
const CATEGORY_ICONS = { electronics: '💻', clothing: '👕', books: '📚', id_card: '🪪', keys: '🔑', bag: '🎒', wallet: '👛', other: '📦' }

export default function ItemForm() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading } = useSelector(s => s.items)
  const [form, setForm] = useState({
    title: '', description: '', category: 'other', status: 'lost',
    location: '', date_lost_found: '',
  })
  const [images, setImages] = useState([])
  const [previews, setPreviews] = useState([])
  const [submitting, setSubmitting] = useState(false)

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files)
    setImages(files)
    setPreviews(files.map(f => URL.createObjectURL(f)))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const data = { ...form, date_lost_found: form.date_lost_found || undefined }
      const res = await dispatch(createItem(data))
      if (res.meta.requestStatus === 'fulfilled') {
        const itemId = res.payload.id
        for (const img of images) {
          try { await itemsAPI.uploadImage(itemId, img) } catch {}
        }
        toast.success('Item reported successfully!')
        navigate(`/items/${itemId}`)
      } else {
        toast.error(res.payload || 'Failed to create item')
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page" style={{ maxWidth: 640 }}>
      <h1 className="page-title">Report an Item</h1>
      <p className="page-sub">Help others find their belongings or get yours back</p>

      {/* Type selector */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
        {['lost', 'found'].map(s => (
          <button key={s} type="button" onClick={() => setForm({ ...form, status: s })}
            style={{
              flex: 1, padding: '14px 20px', borderRadius: 10, fontSize: 15, fontWeight: 600,
              fontFamily: 'Syne, sans-serif', cursor: 'pointer', border: '2px solid',
              borderColor: form.status === s ? 'var(--accent)' : 'var(--border)',
              background: form.status === s ? 'var(--accent-soft)' : 'var(--bg-card)',
              color: form.status === s ? 'var(--accent)' : 'var(--text-muted)',
              transition: 'all 0.2s',
            }}>
            {s === 'lost' ? '😢 I Lost Something' : '🎉 I Found Something'}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="form-group">
          <label>Item Title *</label>
          <input placeholder="e.g. Blue JanSport Backpack" value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })} required />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Category *</label>
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{CATEGORY_ICONS[c]} {c.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Date Lost/Found</label>
            <input type="date" value={form.date_lost_found}
              onChange={e => setForm({ ...form, date_lost_found: e.target.value })} />
          </div>
        </div>

        <div className="form-group">
          <label>Location *</label>
          <input placeholder="e.g. Library 2nd Floor, near main entrance" value={form.location}
            onChange={e => setForm({ ...form, location: e.target.value })} required />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Describe the item in detail — color, brand, special marks, etc." value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
            style={{ minHeight: 100, resize: 'vertical' }} />
        </div>

        {/* Image upload */}
        <div className="form-group">
          <label>Photos (optional)</label>
          <label style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            gap: 8, padding: 24, border: '2px dashed var(--border)', borderRadius: 10,
            cursor: 'pointer', color: 'var(--text-muted)', transition: 'border-color 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <Upload size={22} />
            <span style={{ fontSize: 13 }}>Click to upload images</span>
            <input type="file" accept="image/*" multiple onChange={handleImageChange} style={{ display: 'none' }} />
          </label>
          {previews.length > 0 && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
              {previews.map((src, i) => (
                <div key={i} style={{ position: 'relative' }}>
                  <img src={src} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8 }} />
                  <button type="button" onClick={() => {
                    setImages(imgs => imgs.filter((_, j) => j !== i))
                    setPreviews(ps => ps.filter((_, j) => j !== i))
                  }} style={{ position: 'absolute', top: -6, right: -6, background: 'var(--red)', border: 'none', borderRadius: '50%', width: 20, height: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
                    <X size={11} color="white" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button type="submit" className="btn btn-primary" style={{ padding: 13, justifyContent: 'center', fontSize: 15 }} disabled={submitting}>
          {submitting ? <><span className="spinner" /> Submitting...</> : '📋 Submit Report'}
        </button>
      </form>
    </div>
  )
}
