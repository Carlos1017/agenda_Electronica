import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'

const Contacts = () => {
  const { logout } = useAuth()
  const [contacts, setContacts] = useState([])
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '' })
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => { fetchContacts() }, [])

  const fetchContacts = async () => {
    const res = await api.get('/contacts')
    setContacts(res.data)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editing) {
        await api.put(`/contacts/${editing}`, form)
        toast.success('Contacto actualizado')
      } else {
        await api.post('/contacts', form)
        toast.success('Contacto creado')
      }
      setForm({ name: '', email: '', phone: '', notes: '' })
      setEditing(null)
      setShowForm(false)
      fetchContacts()
    } catch (err) {
      toast.error('Error al guardar contacto')
    }
  }

  const handleEdit = (contact) => {
    setForm({ name: contact.name, email: contact.email || '', phone: contact.phone || '', notes: contact.notes || '' })
    setEditing(contact.id)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar este contacto?')) return
    await api.delete(`/contacts/${id}`)
    toast.success('Contacto eliminado')
    fetchContacts()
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
          <h2>👥 Contactos</h2>
          <button className="btn btn-primary" onClick={() => { setShowForm(!showForm); setEditing(null); setForm({ name:'', email:'', phone:'', notes:'' }) }}>
            {showForm ? 'Cancelar' : '+ Nuevo Contacto'}
          </button>
        </div>

        {showForm && (
          <div className="card">
            <h3>{editing ? 'Editar Contacto' : 'Nuevo Contacto'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="grid-2">
                <div className="form-group">
                  <label>Nombre *</label>
                  <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Correo</label>
                  <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Teléfono</label>
                  <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Notas</label>
                  <input value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
                </div>
              </div>
              <button className="btn btn-primary" type="submit">
                {editing ? 'Actualizar' : 'Guardar'}
              </button>
            </form>
          </div>
        )}

        <div>
          {contacts.length === 0 ? (
            <div className="card" style={{textAlign:'center', color:'#999'}}>
              No hay contactos aún. ¡Crea el primero!
            </div>
          ) : (
            contacts.map(c => (
              <div key={c.id} className="card" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <div>
                  <strong style={{fontSize:'1.1rem'}}>👤 {c.name}</strong>
                  <p style={{color:'#666', margin:'0.3rem 0'}}>
                    {c.email && `✉️ ${c.email}`} {c.phone && `📞 ${c.phone}`}
                  </p>
                  {c.notes && <p style={{color:'#999', fontSize:'0.85rem'}}>📝 {c.notes}</p>}
                </div>
                <div style={{display:'flex', gap:'0.5rem'}}>
                  <button className="btn btn-primary" style={{padding:'0.4rem 0.8rem'}} onClick={() => handleEdit(c)}>Editar</button>
                  <button className="btn btn-danger" style={{padding:'0.4rem 0.8rem'}} onClick={() => handleDelete(c.id)}>Eliminar</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Contacts
