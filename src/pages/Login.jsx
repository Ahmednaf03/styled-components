import { useState, useContext, useRef, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Form, Button, Container, Card } from "react-bootstrap";
import styled from "styled-components";


const PageWrapper = styled.div`
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f6fa;
`;

const LoginContainer = styled(Container)`
  max-width: 500px;
  padding: 40px;
  
`;

const LoginCard = styled(Card)`
  border-radius: 10px;
  box-shadow: 0px 10px 25px rgba(0,0,0,0.1);
  padding: 30px;
`;
const Login = () => {

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // states for form inputs
  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");
  const inputRef = useRef();

   // on mount focus username input
    useEffect(() => {
      inputRef.current.focus();
    }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const success = login(username,password);

    if(success){
      navigate("/");
    }else{
      alert("Invalid credentials");
    }
  };

  return (
    <PageWrapper>

      <LoginContainer>

        <LoginCard>

          <Card.Body>

            <h3 className="text-center mb-4">Login</h3>

            <Form onSubmit={handleSubmit}>

              <Form.Group className="mb-3">
                <Form.Label>Username</Form.Label>
                <Form.Control
                  type="text"
                  value={username}
                  onChange={(e)=>setUsername(e.target.value)}
                    ref={inputRef}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                />
              </Form.Group>

              <div className="d-grid">
                <Button type="submit">Login</Button>
              </div>

            </Form>

          </Card.Body>

        </LoginCard>

      </LoginContainer>

    </PageWrapper>
  );
};

export default Login;