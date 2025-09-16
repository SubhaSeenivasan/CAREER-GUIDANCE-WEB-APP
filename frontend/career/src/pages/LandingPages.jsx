import { Container, Navbar, Nav, Button, Row, Col, Card } from 'react-bootstrap';
import { FaBrain, FaLaptopCode, FaChalkboardTeacher, FaProjectDiagram, FaSearch, FaClipboardList, FaGraduationCap, FaQuoteLeft, FaRocket } from 'react-icons/fa';
import { GiTrophyCup, GiSkills, GiPathDistance, GiStethoscope, GiCheckMark } from 'react-icons/gi';
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <>
      {/* Navbar with Logo */}
      <Navbar bg="dark" variant="dark" expand="lg" fixed="top" className="shadow-sm navbar-custom py-2" style={{
        backdropFilter: 'blur(10px)',
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        transition: '0.3s ease-in-out'
      }}>
        <Container>
          {/* Logo + Brand Name */}
          <Navbar.Brand href="#" className="fw-bold text-warning d-flex align-items-center" style={{
            fontSize: '1.8rem',
            letterSpacing: '1px',
            textShadow: '2px 2px 5px rgba(255, 193, 7, 0.5)',
            animation: 'fadeIn 1.5s ease-in-out',
          }}>
            <FaGraduationCap size={40} className="me-2" /> {/* Logo */}
           Smart Steps to Success
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#features" className="text-light custom-nav-link" style={{ transition: 'color 0.3s ease-in-out' }}>Features</Nav.Link>
              <Nav.Link href="#how-it-works" className="text-light custom-nav-link" style={{ transition: 'color 0.3s ease-in-out' }}>How It Works</Nav.Link>
              <Nav.Link href="#career-roadmap" className="text-light custom-nav-link" style={{ transition: 'color 0.3s ease-in-out' }}>Career Roadmap</Nav.Link>
              <Nav.Link href="#testimonials" className="text-light custom-nav-link" style={{ transition: 'color 0.3s ease-in-out' }}>Testimonials</Nav.Link>
              
              {/* Login / Sign Up Button */}
              
              <Button
      variant="warning"
      className="ms-3 text-dark fw-bold px-4 py-2"
      style={{
        borderRadius: '30px',
        boxShadow: '0px 4px 10px rgba(255, 193, 7, 0.4)',
        transition: '0.3s ease-in-out'
      }}
      onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
      onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
      onClick={() => navigate('/AuthPage')} // 👈 navigate to your Auth page
    >
      Login / Sign Up
    </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* CSS Animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .custom-nav-link:hover {
            color: #ffc107 !important;
            transform: scale(1.1);
          }
        `}
      </style>
    

        {/* Hero Section */}
        <Container
        fluid
        className="text-center d-flex align-items-center justify-content-center position-relative"
        id="hero"
        style={{
          minHeight: '100vh',
          background: "url('/src/assets/book.jpeg') center/cover no-repeat",
          position: 'relative',
        }}
      >
        {/* Dark Overlay for Better Contrast */}
        <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-75"></div>
        
        <Container className="position-relative text-white text-center p-5">
          <h1 className="fw-bold display-3 text-warning mt-5" style={{
            textShadow: '2px 2px 10px rgba(0,0,0,0.7)',
            animation: 'fadeIn 1.5s ease-in-out'
          }}>
            Find Your Perfect Career Path!
          </h1>
          <p className="lead fw-bold fs-4 mt-4" style={{
            textShadow: '1px 1px 8px rgba(0,0,0,0.5)',
            animation: 'fadeIn 2s ease-in-out'
          }}>
            AI-powered personalized learning paths to help you succeed.
          </p>
        </Container>
      </Container>
      
     

     {/* Features Section */}
     <Container className="text-center my-5" id="features">
        <h2 className="text-dark fw-bold display-4" style={{
          textShadow: '2px 2px 8px rgba(0,0,0,0.3)',
          animation: 'fadeIn 1.5s ease-in-out'
        }}>Why Choose Us?</h2>
        <Row className="mt-4">            
          {[  
            { icon: <FaBrain size={50} className="text-warning mb-3" />, title: 'AI based Career Guidance' },
            { icon: <FaLaptopCode size={50} className="text-warning mb-3" />, title: 'Structured Learning Paths' },
            { icon: <FaChalkboardTeacher size={50} className="text-warning mb-3" />, title: 'Interactive AI Chatbot' },
            { icon: <FaProjectDiagram size={50} className="text-warning mb-3" />, title: 'Career-Based Learning' }
          ].map((feature, index) => (
            <Col key={index} md={3} className="mb-4">
              <Card className="p-4 shadow-lg border-warning text-center" style={{
                borderRadius: '15px',
                transition: '0.3s ease-in-out',
                background: 'linear-gradient(to bottom, #fff, #f8f9fa)',
                boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)'
              }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                <Card.Body>
                  {feature.icon}
                  <Card.Title className="text-warning fw-bold mt-2" style={{
                    textShadow: '1px 1px 6px rgba(255, 193, 7, 0.4)',
                    fontSize: '1.2rem'
                  }}>{feature.title}</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      


      {/* How It Works Section */}
      <Container className="text-center my-5" id="how-it-works">
        <h2 className="text-dark fw-bold display-4" style={{
          textShadow: '2px 2px 8px rgba(0,0,0,0.3)',
          animation: 'fadeIn 1.5s ease-in-out'
        }}>How It Works</h2>
        <Row className="mt-4">
          {[                 
            { icon: <FaSearch size={50} className="text-warning mb-3" />, title: 'Discover', desc: 'Explore various career paths tailored to your interests.' },
            { icon: <FaClipboardList size={50} className="text-warning mb-3" />, title: 'Learn', desc: 'Access structured learning paths and expert resources.' },
            { icon: <FaGraduationCap size={50} className="text-warning mb-3" />, title: 'Achieve', desc: 'Complete projects and land your dream job.' }
          ].map((step, index) => (
            <Col key={index} md={4} className="mb-4">
              <Card className="p-4 shadow-lg border-warning text-center" style={{
                borderRadius: '15px',
                transition: '0.3s ease-in-out',
                background: 'linear-gradient(to bottom, #fff, #f8f9fa)',
                boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)'
              }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                <Card.Body>
                  {step.icon}
                  <Card.Title className="text-warning fw-bold mt-2">{step.title}</Card.Title>
                  <Card.Text>{step.desc}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      <div className="image-container position-relative d-flex align-items-center">
  {/* Image Section (Left Side) */}
  <div className="image-section w-50">
    <img 
      src="/src/assets/3 men.jpeg" 
      alt="Feature Image" 
      className="img-fluid rounded-3 w-100"
    />
    <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>
  </div>

  {/* Empty Section for Text (Right Side) */}
  <div className="text-section w-50 position-relative">
    {/* Overlay Text */}
    <div className="overlay-text position-absolute top-50 start-50 translate-middle w-100 text-center">
      <h1 
        className="text-black fw-bold display-3 p-4 rounded-3"
        style={{
          letterSpacing: '1px', 
          textShadow: '2px 2px 8px rgba(255, 193, 7, 0.6)',
          animation: 'fadeIn 1.5s ease-in-out',
          lineHeight: '1.5',
         
          width: '100%'
        }}
      >
        Your Future Starts Here...!
      </h1>
    </div>
  </div>
</div>









   {/* Career Roadmap Section */}
<Container className="text-center my-5" id="career-roadmap">
  <h2 className="text-dark fw-bold display-4" style={{
    textShadow: '2px 2px 8px rgba(0,0,0,0.3)',
    animation: 'fadeIn 1.5s ease-in-out'
  }}>
    Personalized Career Roadmap
  </h2>
  <Row className="mt-4">
    {[
      { icon: <GiTrophyCup size={50} className="text-warning mb-3" style={{ textShadow: '0px 0px 10px rgba(255, 193, 7, 0.6)' }} />, title: '1. Career Self-Assessment', desc: 'Identify your strengths and weaknesses. Get proper guidance and support.', path: '/learning-path/self-assessment' },
      { icon: <GiStethoscope size={50} className="text-warning mb-3" style={{ textShadow: '0px 0px 10px rgba(255, 193, 7, 0.6)' }} />, title: '2. Find the Right Career Path', desc: 'Match careers based on your personality & interests. Explore industry opportunities.', path: '/learning-path/career-path' },
      { icon: <GiSkills size={50} className="text-warning mb-3" style={{ textShadow: '0px 0px 10px rgba(255, 193, 7, 0.6)' }} />, title: '3. Develop the Right Skills', desc: 'Learn essential skills for your chosen career. Bridge the gap between current skills & industry expectations.', path: '/learning-path/skill-development' },
      { icon: <GiPathDistance size={50} className="text-warning mb-3" style={{ textShadow: '0px 0px 10px rgba(255, 193, 7, 0.6)' }} />, title: '4. Plan Your Career Roadmap', desc: 'Step-by-step procedural  execution strategy. Set achievable goals and milestones.', path: '/learning-path/career-roadmap' },
      { icon: <GiCheckMark size={50} className="text-warning mb-3" style={{ textShadow: '0px 0px 10px rgba(255, 193, 7, 0.6)' }} />, title: '5. Career Feasibility & Demand', desc: 'Evaluate job demand, salary, and preparation requirements.', path: '/learning-path/career-feasibility' }
    ].map((roadmap, index) => (
      <Col key={index} md={4} className="mb-4">
        <Card className="p-4 shadow-lg border-warning text-center" style={{
          borderRadius: '15px',
          transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
          background: 'linear-gradient(to bottom, #fff, #f8f9fa)',
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)'
        }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0px 6px 15px rgba(255, 193, 7, 0.3)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0px 4px 12px rgba(0, 0, 0, 0.1)';
          }}>
          <Card.Body>
            {roadmap.icon}
            <Card.Title className="text-warning fw-bold mt-2">
              <a href={roadmap.path} className="text-warning text-decoration-none">{roadmap.title}</a>
            </Card.Title>
            <Card.Text>{roadmap.desc}</Card.Text>
          </Card.Body>
        </Card>
      </Col>
    ))}
  </Row>
</Container>



{/* Call-to-Action (CTA) Section */}
<Container className="text-center my-5" id="cta">
  <Card className="p-5 bg-warning text-dark shadow-lg border-0" style={{
    borderRadius: '15px',
    transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
    background: 'linear-gradient(135deg, #FFD700, #FF8C00)'
  }}
    onMouseOver={(e) => {
      e.currentTarget.style.transform = 'scale(1.05)';
      e.currentTarget.style.boxShadow = '0px 8px 20px rgba(0, 0, 0, 0.2)';
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = 'scale(1)';
      e.currentTarget.style.boxShadow = '0px 4px 12px rgba(0, 0, 0, 0.1)';
    }}>
    <Card.Body>
      <FaRocket size={60} className="text-dark mb-3" style={{ animation: 'bounce 1s infinite' }} />
      <h2 className="fw-bold display-4" style={{
        textShadow: '2px 2px 6px rgba(0,0,0,0.3)',
        animation: 'fadeIn 1.5s ease-in-out'
      }}>Ready to Kickstart Your Career?</h2>
      <p className="lead" style={{
        fontSize: '1.2rem',
        textShadow: '1px 1px 6px rgba(0, 0, 0, 0.2)',
        animation: 'fadeIn 1.5s ease-in-out'
      }}>To Achieve our Goals, we must know our Strengths.</p>
      <Button variant="dark" size="lg" className="fw-bold px-4 py-2" style={{
        borderRadius: '30px',
        fontSize: '1.1rem',
        boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
        transition: '0.3s ease-in-out'
      }}
        onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>Get Started Now</Button>
    </Card.Body>
  </Card>
</Container>








     {/* Testimonials Section */}
<Container className="text-center my-5" id="testimonials">
  <h2 className="text-dark fw-bold display-4" style={{
    textShadow: '2px 2px 6px rgba(0,0,0,0.3)',
    animation: 'fadeIn 1.5s ease-in-out'
  }}>What Our Users Say</h2>
  <Row className="mt-4">
    {[ 
      { name: 'Subha', review: 'SSS Guidance helped me find my true passion in data science!', icon: <FaQuoteLeft size={30} className="text-warning mb-3" /> },
      { name: 'Jothi', review: 'The structured learning paths and resources are fantastic!', icon: <FaQuoteLeft size={30} className="text-warning mb-3" /> },
      { name: 'Shamima', review: 'Landing my first tech job was so much easier with SSS Guidance!', icon: <FaQuoteLeft size={30} className="text-warning mb-3" /> }
    ].map((testimonial, index) => (
      <Col key={index} md={4} className="mb-4">
        <Card className="p-4 shadow-lg border-warning text-center" style={{
          borderRadius: '15px',
          transition: '0.3s ease-in-out',
          background: 'linear-gradient(to bottom, #fff, #f8f9fa)',
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
          height: '100%'
        }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0px 8px 20px rgba(0, 0, 0, 0.2)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0px 4px 12px rgba(0, 0, 0, 0.1)';
          }}>
          <Card.Body>
            {testimonial.icon}
            <Card.Text className="fst-italic" style={{
              fontSize: '1.1rem',
              fontStyle: 'italic',
              color: '#6c757d',
              animation: 'fadeIn 1.5s ease-in-out'
            }}>"{testimonial.review}"</Card.Text>
            <Card.Title className="text-warning fw-bold mt-2" style={{
              fontSize: '1.2rem',
              textShadow: '1px 1px 6px rgba(255, 193, 7, 0.4)',
              animation: 'fadeIn 1.5s ease-in-out'
            }}>- {testimonial.name}</Card.Title>
          </Card.Body>
        </Card>
      </Col>
    ))}
  </Row>
</Container>


     {/* Footer */}
<Container fluid className="text-center py-4 bg-dark text-white" style={{
  position: 'relative',
  bottom: '0',
  width: '100%',
  backgroundColor: '#343a40',
  boxShadow: '0px -4px 10px rgba(0, 0, 0, 0.1)'
}}>
  <Row className="justify-content-center">
    <Col md={4} className="mb-3">
      <h5 className="fw-bold text-warning" style={{ textShadow: '1px 1px 5px rgba(255, 193, 7, 0.6)' }}>Quick Links</h5>
      <ul className="list-unstyled">
        <li><a href="#features" className="text-white" style={{ textDecoration: 'none', transition: 'color 0.3s ease-in-out' }}>Features</a></li>
        <li><a href="#how-it-works" className="text-white" style={{ textDecoration: 'none', transition: 'color 0.3s ease-in-out' }}>How It Works</a></li>
        <li><a href="#career-roadmap" className="text-white" style={{ textDecoration: 'none', transition: 'color 0.3s ease-in-out' }}>Career Roadmap</a></li>
        <li><a href="#contact" className="text-white" style={{ textDecoration: 'none', transition: 'color 0.3s ease-in-out' }}>Contact Us</a></li>
      </ul>
    </Col>

    <Col md={4} className="mb-3">
      <h5 className="fw-bold text-warning" style={{ textShadow: '1px 1px 5px rgba(255, 193, 7, 0.6)' }}>Contact Us</h5>
      <p> <a href="mailto:support@sssguidance.com" className="text-white" style={{ textDecoration: 'none', transition: 'color 0.3s ease-in-out' }}>support@sssguidance.com</a></p>
    </Col>
  </Row>

  <p className="mt-3" style={{ fontSize: '0.9rem', color: '#6c757d' }}>&copy; 2025 Smart Step to Success. All rights reserved.</p>
</Container>


    </>
  );
}