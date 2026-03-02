import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import api from '../api/axios'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'

const Calendar = () => {
  const { logout } = useAuth()
  const [events, setEvents] = useState([])
  const [form, setForm] = useState({ title: '', description: '', date: '', time: '' })
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => { fetchEvents() }, [])

  const fetchEvents = async () => {
    const res = await api.get('/events')
    setEvents(res.data.map(e => ({
      id: e.id,
      title: e.title,
      start: `${e.date}T${e.time}`,
      extendedProps: { description: e.description }
    })))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editing) {
        await api.put(`/events/${editing}`, form)
        toast.success('Evento actualizado')
      } else {
        await api.post('/events', form)
        toast.success('Evento creado')
      }
      setForm({ title: '', description: '', date: '', time: '' })
      setEditing(null)
      setShowForm(false)
      fetchEvents()
    } catch (err) {
      toast.error('Error al guardar evento')
    }
  }

  const handleDateClick = (info) => {
    setForm({ title: '', description: '', date: info.dateStr, time: '09:00' })
    setEditing(null)
    setShowForm(true)
  }

  const handleEventClick = (info) => {
    const id = info.event.id
    const event = info.event
    setForm({
      title: event.title,
      description: event.extendedProps.description || '',
      date: event.startStr.split('T')[0],
      time: event.startStr.split('T')[1]?.slice(0,5) || '09:00'
    })
    setEditing(id)
    setShowForm(true)
  }

  const handleDelete = async () => {
    if (!editing) return
    if (!confirm('¿Eliminar este evento?')) return
    await api.delete(`/events/${editing}`)
    toast.success('Evento eliminado')
    setShowForm(false)
    setEditing(null)
    fetchEvents()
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
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <h2>📆 Calendario</h2>
          <button className="btn btn-primary" onClick={() => { setShowForm(!showForm); setEditing(null); setForm({ title:'', description:'', date:'', time:'' }) }}>
            {showForm ? 'Cancelar' : '+ Nuevo Evento'}
          </button>
        </div>

        {showForm && (
          <div className="card">
            <h3>{editing ? 'Editar Evento' : 'Nuevo Evento'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="grid-2">
                <div className="form-group">
                  <label>Título *</label>
                  <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Descripción</label>
                  <input value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Fecha *</label>
                  <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Hora *</label>
                  <input type="time" value={form.time} onChange={e => setForm({...form, time: e.target.value})} required />
                </div>
              </div>
              <div style={{display:'flex', gap:'0.5rem'}}>
                <button className="btn btn-primary" type="submit">
                  {editing ? 'Actualizar' : 'Guardar'}
                </button>
                {editing && (
                  <button className="btn btn-danger" type="button" onClick={handleDelete}>
                    Eliminar
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        <div className="card">
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            initialView="dayGridMonth"
            headerToolbar={{
              left: 'prev,next today',
              center: 'title',
              right: 'dayGridMonth,timeGridWeek'
            }}
            events={events}
            dateClick={handleDateClick}
            eventClick={handleEventClick}
            height="600px"
            locale="es"
          />
        </div>
      </div>
    </div>
  )
}

export default Calendar
