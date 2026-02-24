import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Container, Row, Col, Image, Button, ListGroup } from 'react-bootstrap';
import { products } from '../data/products';

function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  
  if (!product) return <div>Produit non trouvé</div>;

  return (
    <Container className="py-5">
      <Row>
        <Col md={6}>
          <Image src={product.image} fluid rounded className="shadow" />
        </Col>
        <Col md={6}>
          <h1 className="mb-4">{product.title}</h1>
          <h3 className="text-success mb-3">{product.price.toLocaleString()} FCFA</h3>
          <p className="lead mb-4">Description détaillée du produit...</p>
          
          <Button size="lg" variant="primary" className="mb-3">
            Ajouter au panier
          </Button>
          
          <ListGroup>
            <ListGroup.Item>Livraison gratuite</ListGroup.Item>
            <ListGroup.Item>En stock</ListGroup.Item>
            <ListGroup.Item>Retour 30 jours</ListGroup.Item>
          </ListGroup>
        </Col>
      </Row>
    </Container>
  );
}

export default ProductDetail;
