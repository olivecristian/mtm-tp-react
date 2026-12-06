import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'

import TarjetaProducto from '../TarjetaProducto/TarjetaProducto'

function ListaProductos({ productos }) {
  return (
    <Container fluid>
      <Row className="g-4 justify-content-center">
        {productos.map((producto) => (
          <Col
            key={producto.id}
            xs={12}
            sm={6}
            lg={4}
            className="d-flex justify-content-center"
          >
            <TarjetaProducto {...producto} />
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default ListaProductos