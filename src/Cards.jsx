import { useEffect, useState } from 'react'
import { Card, Button, Container, Row, Col } from 'react-bootstrap'

function Cards() {
  const [repuestos, setRepuestos] = useState([])

  useEffect(() => {
    fetch('https://api.escuelajs.co/api/v1/products')
      .then(res => res.json())
      .then(data => setRepuestos(data))
  }, [])

  return (
    <Container className="mt-4">
      <h2>Catálogo</h2>

      <Row>
        {repuestos.slice(0, 12).map(item => (
          <Col md={4} key={item.id} className="mb-4">
            <Card>
              <Card.Img
                variant="top"
                src={item.images[0]}
                style={{ height: '200px', objectFit: 'cover' }}
              />

              <Card.Body>
                <Card.Title>{item.title}</Card.Title>

                <Card.Text>
                  {item.description.substring(0, 80)}...
                </Card.Text>

                <p><strong>Precio:</strong> ${item.price}</p>
                <p><strong>Categoría:</strong> {item.category.name}</p>

                <Button variant="primary">Ver más</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default Cards