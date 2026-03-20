import { useEffect, useState } from 'react'
import { Table, Container } from 'react-bootstrap'

function Tabla() {
  const [usuarios, setUsuarios] = useState([])

  useEffect(() => {
    fetch('https://randomuser.me/api/?results=10')
      .then(res => res.json())
      .then(data => setUsuarios(data.results))
  }, [])

  return (
    <Container className="mt-4">
      <h2>Usuarios</h2>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>País</th>
            <th>Teléfono</th>
            <th>Foto</th>
          </tr>
        </thead>

        <tbody>
          {usuarios.map((user, index) => (
            <tr key={index}>
              <td>{user.name.first} {user.name.last}</td>
              <td>{user.email}</td>
              <td>{user.location.country}</td>
              <td>{user.phone}</td>
              <td>
                <img src={user.picture.thumbnail} />
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  )
}

export default Tabla