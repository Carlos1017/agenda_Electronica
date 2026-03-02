import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'
import toast from 'react-hot-toast'

const Dashboard = () => {
  const { user, logout } = useAuth()
  const [notifications, setNotifications] = useState([])
  const [events, setEvents] = useState([])

  useEffect(() => {
    fetchNotifications()
    fetchEvents()
  }, [])

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications')
      setNotifications(res.data.filter(n => !n.read))
    } catch (err) {}
  }

  const fetchEvents = async () => {
    try {
      const res = await api.get('/events')
      setEvents(res.data.slice(0, 5))
    } catch (err) {}
  }

  const markAsRead = async (id) => {
    await api.put(`/notifications/${id}/read`)
    setNotifications(notifications.filter(n => n.id !== id))
    toast.success('Notificación leída')
  }

  return (
    <div>
      <nav className="navbar">
        <h1>📅 Agenda Electrónica</h1>
        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/contacts">Contactos</Link>
          <Link to="/calendar">Calendario</Link>
          <button className="btn-logout" onClick={logout}>Cerrar Sesión</button>
        </nav>
      </nav>

      <div className="page">
        <h2>Bienvenido, {user?.name} 👋</h2>

        {notifications.length > 0 && (
          <div className="card" style={{borderLeft: '4px solid #4f46e5'}}>
            <h3 style={{marginBottom:'1rem'}}>
              🔔 Notificaciones <span className="badge">{notifications.length}</span>
            </h3>
            {notifications.map(n => (
              <div key={n.id} style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0.5rem 0', borderBottom:'1px solid #f0f0f0'}}>
                <div>
                  <strong>{n.title}</strong>
                  <p style={{color:'#666', fontSize:'0.9rem'}}>{n.message}</p>
                </div>
                <button className="btn btn-primary" style={{padding:'0.3rem 0.8rem', fontSize:'0.8rem'}}
                  onClick={() => markAsRead(n.id)}>
                  Marcar leída
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="grid-2">
          <div className="card">
            <h3>📆 Próximos Eventos</h3>
            {events.length === 0 ? (
              <p style={{color:'#999', marginTop:'1rem'}}>No hay eventos próximos</p>
            ) : (
              events.map(e => (
                <div key={e.id} style={{padding:'0.5rem 0', borderBottom:'1px solid #f0f0f0'}}>
                  <strong>{e.title}</strong>
                  <p style={{color:'#666', fontSize:'0.85rem'}}>{e.date} — {e.time}</p>
                </div>
              ))
            )}
            <Link to="/calendar" className="btn btn-primary" style={{display:'inline-block', marginTop:'1rem', textDecoration:'none'}}>
              Ver Calendario
            </Link>
          </div>

          <div className="card">
            <h3>⚡ Accesos Rápidos</h3>
            <div style={{display:'flex', flexDirection:'column', gap:'0.8rem', marginTop:'1rem'}}>
              <Link to="/contacts" className="btn btn-primary" style={{textDecoration:'none', textAlign:'center'}}>
                👥 Gestionar Contactos
              </Link>
              <Link to="/calendar" className="btn btn-success" style={{textDecoration:'none', textAlign:'center'}}>
                📅 Ir al Calendario
              </Link>

              <button className="btn btn-success" style={{textAlign:'center'}}
               onClick={async () => {
                await api.post('/reminders/send')
                 toast.success('Recordatorios enviados, revisa Mailtrap')
                  }}>
                     📧 Enviar Recordatorios
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
