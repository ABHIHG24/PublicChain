import { useEffect, useState } from 'react'
import api from '../axios/api'

export default function Admin() {
  const [pending, setPending] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    fetchPending()
  }, [])

  async function fetchPending() {
    setLoading(true)
    setMessage(null)
    try {
      const res = await api.get('/api/admin/pending-users')
      setPending(res.data.users || [])
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  async function verify(userId) {
    setMessage(null)
    try {
      const res = await api.post('/api/admin/verify-user', { userId })
      // show returned credentials
      const { username, password } = res.data
      setMessage(`Verified user ${userId}. Username: ${username} Password: ${password}`)
      // remove verified user from list
      setPending((p) => p.filter((u) => u.id !== userId))
    } catch (err) {
      setMessage(err.response?.data?.message || 'Verify failed')
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">Admin — Pending Department Registrations</h2>
      {message && <div className="mb-4 p-3 bg-yellow-100 rounded">{message}</div>}
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="space-y-4">
          {pending.length === 0 && <div>No pending registrations</div>}
          {pending.map((u) => (
            <div key={u.id} className="border rounded p-4 flex justify-between items-start">
              <div>
                <div className="font-semibold">{u.department_name} — {u.department_type}</div>
                <div className="text-sm text-gray-600">Contact: {u.head_name} • {u.contact_number}</div>
                <div className="text-sm">Email: {u.email}</div>
                <div className="text-sm mt-2">State/District: {u.state} / {u.district}</div>
                <div className="text-sm mt-2">Address: {u.address}</div>
                <div className="text-xs text-gray-500 mt-1">Registered: {new Date(u.created_at).toLocaleString()}</div>
              </div>
              <div className="ml-4 shrink-0">
                <button onClick={() => verify(u.id)} className="bg-blue-600 text-white px-3 py-2 rounded">Verify & Generate Credentials</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
