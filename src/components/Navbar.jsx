import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";



const AppNavbar = () => {

  const { logout } = useContext(AuthContext);

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container fluid className="px-4">

        <Navbar.Brand as={Link} to="/">
          MedTracker
        </Navbar.Brand>

        <Nav className="ms-auto me-3">

          <Nav.Link as={Link} to="/">
            Dashboard
          </Nav.Link>

          <Nav.Link as={Link} to="/medications">
            Medications
          </Nav.Link>

          <Nav.Link as={Link} to="/add">
            Add Medication
          </Nav.Link>

          <Nav.Link as={Link} to="/reminders">
            Reminders
          </Nav.Link>

          <Nav.Link as={Link} to="/history">
            History
          </Nav.Link>

        </Nav>

        <Button variant="outline-light" onClick={logout}>
          Logout
        </Button>

      </Container>
    </Navbar>
  );
};

export default AppNavbar;