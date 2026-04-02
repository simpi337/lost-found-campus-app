import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchMyClaims } from './claimSlice'
import { formatDistanceToNow } from 'date-fns'
import Loader from '../../shared/components/Loader'

export default function MyClaims() {
  const dispatch = useDispatch()
  const { myClaims, loading } = useSelector(s => s.claims)

  useEffect(() => { dispatch(fetchMyClaims()) }, [])

  return (
    <div className="page">
      <h1 className="page-title">My Claims</h1>
      <p className="page-sub">Track the status of your item claims</p>

      {loading ? <Loader /> : myClaims.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: 48 }}>📋</div>
          <h3>No claims yet</h3>
          <p>Found your item? <Link to="/items">Browse items</Link> and submit a claim</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {myClaims.map(claim => (
            <div key={claim.id} className="card" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
                  <Link to={`/items/${claim.item_id}`} style={{ fontWeight: 600, fontSize: 15, color: 'var(--text)' }}>
                    View Item →
                  </Link>
                  <span className={`badge badge-${claim.status}`}>{claim.status}</span>
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>{claim.proof_description}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>
                  Submitted {formatDistanceToNow(new Date(claim.created_at), { addSuffix: true })}
                </p>
              </div>

              {claim.status === 'pending' && (
                <div style={{ background: 'var(--amber-soft)', border: '1px solid var(--amber)', borderRadius: 8, padding: '8px 14px', fontSize: 12, color: 'var(--amber)', whiteSpace: 'nowrap' }}>
                  ⏳ Awaiting review
                </div>
              )}
              {claim.status === 'approved' && (
                <div style={{ background: 'var(--green-soft)', border: '1px solid var(--green)', borderRadius: 8, padding: '8px 14px', fontSize: 12, color: 'var(--green)', whiteSpace: 'nowrap' }}>
                  ✅ Approved!
                </div>
              )}
              {claim.status === 'rejected' && (
                <div style={{ background: 'var(--red-soft)', border: '1px solid var(--red)', borderRadius: 8, padding: '8px 14px', fontSize: 12, color: 'var(--red)', whiteSpace: 'nowrap' }}>
                  ❌ Rejected
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
