import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import axios from "axios";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";


const Auth = () => {
  const [action, setAction] = useState("Login");
  const [showPassword, setShowPassword] = useState(false);       
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    newPassword: "",
    reEnterPassword: ""
  });
  const navigate = useNavigate();


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePasswordToggle = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (action === "Sign Up") {
        if (formData.password !== formData.confirmPassword) {
          alert("Passwords do not match!");
          return;
        }
        const res = await axios.post("http://localhost:5000/api/auth/signup", formData);
        alert(res.data.message);
        setAction("Login");
      } else if (action === "Login") {
        const res = await axios.post("http://localhost:5000/api/auth/login", {
          email: formData.email,
          password: formData.password,
        });
      const { token, user } = res.data;
      localStorage.setItem("token", token);
      localStorage.setItem("user", user.name);
      localStorage.setItem("userId", user.id);
// Assuming res.data.user contains { name, email }
        alert("Login successful!");
        navigate("/chatbot"); // ✅ Redirects to chatbot page

        const profileRes = await fetch("http://localhost:5000/api/auth/profile", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      
        if (!profileRes.ok) {
          const errorData = await profileRes.json();
          console.error("Token error:", errorData.message);
          alert("Session expired or invalid token.");
          return;
        }
        const profileData = await profileRes.json();
        console.log("User Details:", profileData);
      } 
       else if (action === "Forgot Password") {
        if (formData.newPassword !== formData.reEnterPassword) {
          alert("New passwords do not match!");
          return;
        }

        const res = await axios.post("http://localhost:5000/api/auth/forgot-password", {
          email: formData.email,
          password: formData.newPassword,
        });

        alert(res.data.message);
        setAction("Login");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong. Please try again.");
    }
  };
  
 return (
    <Container
      fluid
      className="login-container"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(to top, #EDDE5D, #F09819)",
        WebkitBackground: "linear-gradient(to top, #EDDE5D, #F09819)",
        
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Row className="align-items-center">
        <Col lg={6} md={6} sm={12} className="left-section">
          <img
            src="/src/assets/career.gif"
            className="img-fluid rounded-circle d-block mx-auto w-50 mt-4 mb-4"
            alt="Profile"
          />
          <p className="quote-section text-dark">
            Every expert was once a beginner. Stay patient, work hard, and believe in your ability to achieve greatness....
          </p>
        </Col>
        <Col lg={6} md={6} sm={12} className="d-flex justify-content-center align-items-center">
          <Card
          
            className="p-4 shadow-lg form-card bg-transparent"
            style={{
              background: "rgba(255,255,255,0.2)",
              
              borderRadius: "15px",
              border: "3px solid rgba(255,255,255,0.2)",
              boxShadow: "0 6px 12px rgba(16,101,141,0.2)",
              maxWidth: "500px",
              margin: "auto",
              padding: "1rem",
            }}
          >
            <Card.Body>
              <h2 className="text-center text-dark">{action}</h2>
              <Form onSubmit={handleSubmit}>
                {action === "Sign Up" && (
                  <Form.Group className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control type="text" name="name" placeholder="Enter your name" onChange={handleChange} required />
                  </Form.Group>
                )}
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" name="email" placeholder="Enter your email" onChange={handleChange} required />
                </Form.Group>
                {action !== "Forgot Password" && (
                  <Form.Group className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control 
                      type={showPassword ? "text" : "password"} 
                      name="password" 
                      placeholder="Enter password" 
                      onChange={handleChange} 
                      required 
                    />
                  </Form.Group>
                )}
                {action === "Sign Up" && (
                  <Form.Group className="mb-3">
                    <Form.Label>Confirm Password</Form.Label>
                    <Form.Control 
                      type={showPassword ? "text" : "password"} 
                      name="confirmPassword" 
                      placeholder="Confirm password" 
                      onChange={handleChange} 
                      required 
                    />
                  </Form.Group>
                )}
                {action === "Forgot Password" && (
                  <>
                    <Form.Group className="mb-3">
                      <Form.Label>New Password</Form.Label>
                      <Form.Control 
                        type={showPassword ? "text" : "password"} 
                        name="newPassword" 
                        placeholder="Enter new password" 
                        onChange={handleChange} 
                        required 
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Re-enter Password</Form.Label>
                      <Form.Control 
                        type={showPassword ? "text" : "password"} 
                        name="reEnterPassword" 
                        placeholder="Re-enter password" 
                        onChange={handleChange} 
                        required 
                      />
                    </Form.Group>
                  </>
                )}
                <Form.Group className="mb-3">
                  <Form.Check 
                    type="checkbox" 
                    label="Show Password" 
                    onChange={handlePasswordToggle} 
                    checked={showPassword} 
                  />
                </Form.Group>
                {action === "Login" && (
                  <p className="text-center">
                   <span
  className="text-danger switch-link"
  style={{ cursor: "pointer", textDecoration: "underline" }}
  onClick={() => setAction("Forgot Password")}
>
  Forgot Password? Click Here!
</span>
                  </p>
                )}
                <Button variant="dark" className="w-100" type="submit">
                  {action}
                </Button>
                <p className="text-center mt-3">
                  {action === "Login" ? "Don't have an account?" : "Already have an account?"}{" "}
                  <span
  className="text-dark switch-link"
  style={{ cursor: "pointer", textDecoration: "underline" }}
  onClick={() => setAction(action === "Login" ? "Sign Up" : "Login")}
>
  {action === "Login" ? "Sign Up" : "Login"}
</span>
                </p>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Auth;