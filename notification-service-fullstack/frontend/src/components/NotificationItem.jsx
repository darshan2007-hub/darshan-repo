import { Archive, Check, Mail, MailOpen, Trash2, Info, CircleCheck, AlertTriangle, CircleAlert, Bell } from 'lucide-react'

const icons = {
  INFO: Info, SUCCESS: CircleCheck, WARNING: AlertTriangle, ERROR: CircleAlert, REMINDER: Bell
}

function timeAgo(value) {
  const date = new Date(value)
  const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000))
  if (seconds < 60) return 'Just now'
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
  return `${Math.floor(seconds / 86400)}d ago`
}

export default function NotificationItem({ item, onRead, onUnread, onArchive, onDelete }) {
  const TypeIcon = icons[item.type] || Info
  return (
    <article className={`notification ${item.status === 'UNREAD' ? 'is-unread' : ''}`}>
      <div className={`type-icon type-${item.type.toLowerCase()}`}><TypeIcon size={19}/></div>
      <div className="notification-content">
        <div className="notification-topline">
          <div className="notification-title-wrap"><h3>{item.title}</h3>{item.status === 'UNREAD' && <span className="unread-dot"/>}</div>
          <time>{timeAgo(item.createdAt)}</time>
        </div>
        <p className="notification-message">{item.message}</p>
        <div className="notification-meta"><span className={`type-label label-${item.type.toLowerCase()}`}>{item.type}</span><span>{item.recipient}</span><span className={`status-label status-${item.status.toLowerCase()}`}>{item.status.toLowerCase()}</span></div>
      </div>
      <div className="notification-actions">
        {item.status === 'UNREAD'
          ? <button title="Mark as read" onClick={() => onRead(item.id)}><MailOpen size={16}/></button>
          : <button title="Mark as unread" onClick={() => onUnread(item.id)}><Mail size={16}/></button>}
        {item.status !== 'ARCHIVED' && <button title="Archive" onClick={() => onArchive(item.id)}><Archive size={16}/></button>}
        <button title="Delete" className="danger-action" onClick={() => onDelete(item.id)}><Trash2 size={16}/></button>
      </div>
    </article>
  )
}
