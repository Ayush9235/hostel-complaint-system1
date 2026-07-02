// src/pages/HomePage.js
import React from "react";
import { motion } from "framer-motion";
import { Container, Row, Col, Card } from "react-bootstrap";
import "./HomePage.css";

function HomePage() {
  return (
    <div className="homepage">
      <div className="overlay">
        <Container className="text-center text-light py-5">
          {/* Hero Section */}
          <motion.h1
            className="display-4 fw-bold mb-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Welcome to Online Complaint Management System
          </motion.h1>

          <motion.p
            className="lead mb-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            A simple and effective way for hostel students to submit complaints,
            track their status, and stay updated.
          </motion.p>

          {/* Features Section */}
          <Row className="g-4 justify-content-center">
            {[
              { title: "Easy Complaint Registration", icon: "📝" },
              { title: "Track Complaint Status", icon: "📊" },
              { title: "Student Dashboard", icon: "🎓" },
              { title: "Secure Login & User Management", icon: "🔒" },
            ].map((feature, index) => (
              <Col md={3} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.3 }}
                >
                  <Card className="feature-card bg-dark text-light shadow-lg border-0">
                    <Card.Body>
                      <h2 style={{ fontSize: "2.5rem" }}>{feature.icon}</h2>
                      <Card.Title className="mt-3">{feature.title}</Card.Title>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>

          {/* Call to Action */}
          <motion.div
            className="mt-5"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 120, delay: 1 }}
          >
            <a href="/register" className="btn btn-primary btn-lg shadow-lg">
              🚀 Get Started
            </a>
          </motion.div>
        </Container>
      </div>
    </div>
  );
}

export default HomePage;
