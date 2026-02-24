import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Navbar, Nav, Container, Row, Col, Button } from 'react-bootstrap';
import { products } from './data/products';
import ProductCard from './components/ProductCard';
import ProductDetail from './pages/ProductDetail';
import { useState } from 'react';

function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <Router>
      <div className="App">
        <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
          <Container>
            <Navbar.Brand as={Link} to="/">E-Shop</Navbar.Brand>
            <Navbar.Toggle />
            <Navbar.Collapse>
              <Nav className="me-auto">
                <Nav.Link as={Link} to="/">Accueil</Nav.Link>
                <Nav.Link as={Link} to="/products">Produits</Nav.Link>
              </Nav>
              <Nav>
                <Nav.Link as={Link} to="/cart">Panier ({cartCount})</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </div>
    </Router>
  );
}

// Page d'accueil
function HomePage() {
  return (
    <>
      <Hero />
      <ProductsSection title="Produits Populaires" products={products.slice(0, 4)} />
    </>
  );
}

// Page produits
function ProductsPage() {
  return <ProductsSection title="Tous les Produits" products={products} />;
}

// Section produits réutilisable
function ProductsSection({ title, products }) {
  return (
    <>
      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-center mb-5">{title}</h2>
          <Row>
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
}

// Hero Section
function Hero() {
  return (
    <section className="bg-primary text-white py-5 mb-0">
      <Container>
        <Row className="align-items-center">
          <Col lg={6}>
            <h1 className="display-4 fw-bold mb-4">Bienvenue sur E-Shop</h1>
            <p className="lead mb-4">Découvrez nos meilleures offres !</p>
            <Button size="lg" as={Link} to="/products" variant="light">Voir tous les produits</Button>
          </Col>
          <Col lg={6}>
            <img src="https://via.placeholder.com/500x300/007bff/ffffff?text=E-Shop" 
                 className="img-fluid rounded shadow" alt="E-Shop" />
          </Col>
        </Row>
      </Container>
    </section>
  );
}

// Page panier (basique)
function CartPage() {
  return (
    <Container className="py-5">
      <h1>Panier</h1>
      <p>Votre panier est vide pour le moment.</p>
    </Container>
  );
}

export default App;
