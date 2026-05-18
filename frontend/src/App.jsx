import { useEffect, useState } from 'react';
import './App.css';

function App() {

  const API = 'http://3.142.96.20:3001/api/proveedores';

  const [proveedores, setProveedores] = useState([]);

  const [form, setForm] = useState({
    nombre: '',
    empresa: '',
    telefono: '',
    correo: ''
  });

  const [editingId, setEditingId] = useState(null);

  const getProveedores = async () => {

    const response = await fetch(API);

    const data = await response.json();

    setProveedores(data);
  };

  useEffect(() => {
    getProveedores();
  }, []);

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (editingId) {

      await fetch(`${API}/${editingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

    } else {

      await fetch(API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });
    }

    setForm({
      nombre: '',
      empresa: '',
      telefono: '',
      correo: ''
    });

    setEditingId(null);

    getProveedores();
  };

  const handleDelete = async (id) => {

    await fetch(`${API}/${id}`, {
      method: 'DELETE'
    });

    getProveedores();
  };

  const handleEdit = (proveedor) => {

    setEditingId(proveedor.id);

    setForm({
      nombre: proveedor.nombre,
      empresa: proveedor.empresa,
      telefono: proveedor.telefono,
      correo: proveedor.correo
    });
  };

  return (
    <div className="container">

      <h1>Maxivale Proveedores</h1>

      <form onSubmit={handleSubmit} className="form">

        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="empresa"
          placeholder="Empresa"
          value={form.empresa}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="telefono"
          placeholder="Teléfono"
          value={form.telefono}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="correo"
          placeholder="Correo"
          value={form.correo}
          onChange={handleChange}
          required
        />

        <div className="form-buttons">

  <button type="submit">
    {editingId ? 'Actualizar' : 'Guardar'}
  </button>

  {editingId && (

    <button
      type="button"
      className="cancel"
      onClick={() => {

        setEditingId(null);

        setForm({
          nombre: '',
          empresa: '',
          telefono: '',
          correo: ''
        });
      }}
    >
      Cancelar
    </button>
  )}

</div>

      </form>

      <div className="cards">

        {proveedores.map((p) => (

          <div className="card" key={p.id}>

            <h2>{p.nombre}</h2>

            <p><strong>Empresa:</strong> {p.empresa}</p>

            <p><strong>Teléfono:</strong> {p.telefono}</p>

            <p><strong>Correo:</strong> {p.correo}</p>

            <div className="buttons">

              <button
                className="edit"
                onClick={() => handleEdit(p)}
              >
                Editar
              </button>

              <button
                className="delete"
                onClick={() => handleDelete(p.id)}
              >
                Eliminar
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default App;