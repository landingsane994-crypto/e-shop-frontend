import { Card, Button, Col } from 'react-bootstrap';

function ProductCard({ product }) {
  return (
    <Col md={4} lg={3} className="mb-4">
      <Card className="h-100 shadow-sm">
        <Card.Img 
          variant="top" 
          src={product.image}
          style={{ height: '200px', objectFit: 'cover' }}
        />
        <Card.Body className="d-flex flex-column">
          <Card.Title className="fs-5">{product.title}</Card.Title>
          <Card.Text className="text-success fw-bold fs-4">
            {product.price.toLocaleString()} FCFA
          </Card.Text>
          <Button variant="primary" className="mt-auto">Ajouter au panier</Button>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default ProductCard;
