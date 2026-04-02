import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { submitClaim } from './claimSlice'
import { X } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ClaimModal({ itemId, onClose }) {
  const dispatch = useDispatch()
  const [proof, setProof] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!proof.trim()) return
    setLoading(true)
    try {
      const res = await dispatch(submitClaim({ item_id: itemId, proof_description: proof }))
      if (res.meta.requestStatus === 'fulfilled') {
        toast.success('Claim submitted! The reporter will be notified.')
        onClose()
      } else {
        toast.error(res.payload || 'Failed to submit claim')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 200,
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
      backdropFilter: 'blur(4px)',
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="card" style={{ width: '100%', maxWidth: 480, padding: 28, animation: 'fadeUp 0.2s ease' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: 20 }}>Submit a Claim</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4 }}>Describe why this item belongs to you</p>
          </div>
          <button onClick={onClose} className="btn btn-ghost" style={{ padding: 8, borderRadius: 8 }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ background: 'var(--amber-soft)', border: '1px solid var(--amber)', borderRadius: 8, padding: 12, marginBottom: 16, fontSize: 13, color: 'var(--amber)' }}>
          💡 Be specific — mention unique identifiers, purchase date, serial numbers, or anything only the real owner would know.
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="form-group">
            <label>Proof of Ownership *</label>
            <textarea
              placeholder="e.g. It's a black Lenovo laptop with a sticker of a rocket ship on the lid. The wallpaper is a photo of a dog named Bruno. Last 4 digits of serial: 4821."
              value={proof}
              onChange={e => setProof(e.target.value)}
              style={{ minHeight: 120, resize: 'vertical' }}
              required
            />
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{proof.length}/500 characters</span>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" onClick={onClose} className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
            <button type="submit" className="btn btn-primary" style={{ flex: 2, justifyContent: 'center' }} disabled={loading || !proof.trim()}>
              {loading ? <span className="spinner" /> : '📋 Submit Claim'}
            </button>
          </div>
        </form>
      </div>

      <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </div>
  )
}
