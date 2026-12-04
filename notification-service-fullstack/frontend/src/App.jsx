import { useCallback, useEffect, useMemo, useState } from 'react'
import { Bell, Plus, Search, Inbox, CheckCheck, Archive, Activity, RefreshCw, Layers3 } from 'lucide-react'
import { api } from './api'
import NotificationItem from './components/NotificationItem'
import NotificationModal from './components/NotificationModal'

const tabs = [
  { id: 'ALL', label: 'All notifications', icon: Inbox },
  { id: 'UNREAD', label: 'Unread', icon: Bell },
  { id: 'READ', label: 'Read', icon: CheckCheck },
  { id: 'ARCHIVED', label: 'Archived', icon: Archive }
]

export default function App() {
  const [items, setItems] = useState([])
  const [stats, setStats] = useState({ total: 0, unread: 0, read: 0, archived: 0 })
  const [activeTab, setActiveTab] = useState('ALL')
  const [type, setType] = useState('ALL')
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setError('')
    try {
      const filters = {}
      if (activeTab !== 'ALL') filters.status = activeTab
      if (type !== 'ALL') filters.type = type
      if (search.trim()) filters.search = search.trim()
      const [notifications, dashboard] = await Promise.all([api.list(filters), api.stats()])
      setItems(notifications)
      setStats(dashboard)
    } catch (err) {
      setError(err.message || 'Could not connect to the server.')
    } finally {
      setLoading(false)
    }
  }, [activeTab, type, search])

  useEffect(() => { load() }, [load])

  async function perform(action, id) {
    try {
      await action(id)
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function create(data) {
    await api.create(data)
    setActiveTab('ALL')
    setType('ALL')
    setSearch('')
    await load()
  }

  const visibleCount = items.length
  const greeting = useMemo(() => new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date()), [])

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Bell size={20}/></div><span>notify<span className="brand-period">.</span></span></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-item ${activeTab === id ? 'active' : ''}`} onClick={() => setActiveTab(id)}>
              <Icon size={18}/><span>{label}</span>
              {id === 'ALL' ? <b>{stats.total}</b> : id === 'UNREAD' ? <b className="count-unread">{stats.unread}</b> : null}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom"><div className="sidebar-status"><span className="online-dot"/> API connection <strong>Local</strong></div><p>Notification Service · v1.0</p></div>
      </aside>

      <main className="main-area">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> Notifications</div><div className="topbar-right"><span className="date-label">{greeting}</span><div className="avatar">D</div></div></header>
        <div className="page-content">
          <section className="page-heading">
            <div><div className="eyebrow">YOUR WORKSPACE</div><h1>Notifications</h1><p>Stay on top of what matters. All your updates in one place.</p></div>
            <button className="button button-primary create-button" onClick={() => setShowModal(true)}><Plus size={17}/> New notification</button>
          </section>

          <section className="stats-grid">
            <StatCard label="Total notifications" value={stats.total} icon={Layers3} tone="violet"/>
            <StatCard label="Unread" value={stats.unread} icon={Bell} tone="blue"/>
            <StatCard label="Read" value={stats.read} icon={CheckCheck} tone="green"/>
            <StatCard label="Archived" value={stats.archived} icon={Archive} tone="orange"/>
          </section>

          <section className="inbox-panel">
            <div className="inbox-heading"><div><h2>Inbox</h2><span>{visibleCount} {visibleCount === 1 ? 'notification' : 'notifications'}</span></div><button className="refresh-button" onClick={load}><RefreshCw size={15}/> Refresh</button></div>
            <div className="filters">
              <div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search notifications..." /></div>
              <select value={type} onChange={e => setType(e.target.value)} aria-label="Filter by type"><option value="ALL">All types</option><option value="INFO">Information</option><option value="SUCCESS">Success</option><option value="WARNING">Warning</option><option value="ERROR">Error</option><option value="REMINDER">Reminder</option></select>
            </div>
            {error && <div className="error-banner"><span>{error}</span><button onClick={load}>Retry</button></div>}
            {loading ? <div className="empty-state"><Activity className="spin" size={24}/><p>Loading notifications...</p></div>
              : items.length === 0 ? <div className="empty-state"><div className="empty-icon"><Inbox size={25}/></div><h3>No notifications found</h3><p>Try changing your filters or create a new notification.</p><button className="button button-quiet" onClick={() => { setActiveTab('ALL'); setType('ALL'); setSearch('') }}>Clear filters</button></div>
              : <div className="notification-list">{items.map(item => <NotificationItem key={item.id} item={item} onRead={id => perform(api.read, id)} onUnread={id => perform(api.unread, id)} onArchive={id => perform(api.archive, id)} onDelete={id => { if (window.confirm('Delete this notification permanently?')) perform(api.remove, id) }}/>)}</div>}
          </section>
          <footer className="footer-note"><span><span className="online-dot"/> All systems operational</span><span>Built with React + Spring Boot</span></footer>
        </div>
      </main>
      {showModal && <NotificationModal onClose={() => setShowModal(false)} onCreate={create}/>}
    </div>
  )
}

function StatCard({ label, value, icon: Icon, tone }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={18}/></div><div><p>{label}</p><strong>{value}</strong></div></div>
}
