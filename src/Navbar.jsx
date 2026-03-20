import { Navbar, Nav, Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function NavbarApp() {
  return (
    <Navbar bg="dark" variant="dark">
      <Container>
        <Navbar.Brand>Actividad API</Navbar.Brand>
        <Nav>
          <Nav.Link as={Link} to="/">Home</Nav.Link>
          <Nav.Link as={Link} to="/tabla">Tabla</Nav.Link>
          <Nav.Link as={Link} to="/cards">Cards</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  )
}

export default NavbarApp