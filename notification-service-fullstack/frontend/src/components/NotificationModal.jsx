import { useState } from 'react'
import { X } from 'lucide-react'

const initial = { title: '', message: '', type: 'INFO', recipient: '' }

export default function NotificationModal({ onClose, onCreate }) {
  const [form, setForm] = useState(initial)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  async function submit(event) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      await onCreate(form)
      onClose()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="modal">
        <div className="modal-heading">
          <div><span className="eyebrow">NEW MESSAGE</span><h2>Create notification</h2></div>
          <button className="icon-button" onClick={onClose} aria-label="Close"><X size={19}/></button>
        </div>
        <form onSubmit={submit} className="form">
          <label>Title<input name="title" value={form.title} onChange={update} maxLength="120" placeholder="e.g. Assignment deadline" required /></label>
          <label>Message<textarea name="message" value={form.message} onChange={update} maxLength="2000" rows="4" placeholder="Write your notification..." required /></label>
          <div className="form-row">
            <label>Type<select name="type" value={form.type} onChange={update}>
              <option value="INFO">Information</option><option value="SUCCESS">Success</option><option value="WARNING">Warning</option><option value="ERROR">Error</option><option value="REMINDER">Reminder</option>
            </select></label>
            <label>Recipient<input name="recipient" type="email" value={form.recipient} onChange={update} placeholder="name@example.com" required /></label>
          </div>
          {error && <p className="form-error">{error}</p>}
          <div className="modal-actions"><button type="button" className="button button-quiet" onClick={onClose}>Cancel</button><button disabled={busy} className="button button-primary">{busy ? 'Creating...' : 'Create notification'}</button></div>
        </form>
      </section>
    </div>
  )
}
