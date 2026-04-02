export default function Loader({ size = 24 }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: 48 }}>
      <div className="spinner" style={{ width: size, height: size }} />
    </div>
  )
}
