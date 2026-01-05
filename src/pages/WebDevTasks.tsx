
import React, { useState } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Tabs,
  Tab,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Code,
  Web,
  Download,
  PlayArrow,
  Close,
  Language,
  Storage,
  Palette,
  Animation,
  Api,
  Security,
  Devices,
  Speed,
  BugReport,
  NavigateNext,
  NavigateBefore,
} from '@mui/icons-material';

interface WebDevStep {
  step: number;
  title: string;
  description: string;
  concept: string;
  htmlCode: string;
  cssCode: string;
  jsCode: string;
  instructions: string;
  previewUpdate: any;
}

interface WebDevTask {
  id: number;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  technologies: string[];
  steps: WebDevStep[];
  totalSteps: number;
  icon: React.ReactNode;
}

const webDevTasks: WebDevTask[] = [
  {
    id: 1,
    title: 'Complete Personal Portfolio Website',
    description: 'Build a modern portfolio website from scratch with step-by-step guidance through each component.',
    difficulty: 'Beginner',
    category: 'Frontend',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    icon: <Palette />,
    totalSteps: 6,
    steps: [
      {
        step: 1,
        title: "Setting Up the HTML Structure",
        description: "Create the basic HTML skeleton for your portfolio website.",
        concept: "HTML Document Structure",
        htmlCode: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Portfolio</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- Navigation will go here -->
    
    <!-- Hero section will go here -->
    
    <!-- About section will go here -->
    
    <!-- Projects section will go here -->
    
    <!-- Contact section will go here -->
    
    <script src="script.js"></script>
</body>
</html>`,
        cssCode: ``,
        jsCode: ``,
        instructions: "Create a new HTML file with the basic document structure. Include proper meta tags for responsiveness.",
        previewUpdate: { showBasicStructure: true }
      },
      {
        step: 2,
        title: "Designing the Navigation Bar",
        description: "Create a responsive navigation bar with smooth scrolling links.",
        concept: "CSS Flexbox & Navigation",
        htmlCode: `<nav class="navbar">
    <div class="nav-container">
        <div class="logo">
            <h2>Portfolio</h2>
        </div>
        <ul class="nav-menu">
            <li><a href="#home" class="nav-link">Home</a></li>
            <li><a href="#about" class="nav-link">About</a></li>
            <li><a href="#projects" class="nav-link">Projects</a></li>
            <li><a href="#contact" class="nav-link">Contact</a></li>
        </ul>
        <div class="hamburger">
            <span class="bar"></span>
            <span class="bar"></span>
            <span class="bar"></span>
        </div>
    </div>
</nav>`,
        cssCode: `.navbar {
    position: fixed;
    top: 0;
    width: 100%;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    z-index: 1000;
    transition: all 0.3s ease;
}

.nav-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 70px;
}

.logo h2 {
    color: #333;
    margin: 0;
    font-size: 1.8rem;
}

.nav-menu {
    display: flex;
    list-style: none;
    margin: 0;
    padding: 0;
}

.nav-link {
    text-decoration: none;
    color: #333;
    padding: 10px 20px;
    transition: color 0.3s ease;
}

.nav-link:hover {
    color: #007bff;
}

.hamburger {
    display: none;
    cursor: pointer;
}

.bar {
    display: block;
    width: 25px;
    height: 3px;
    margin: 5px auto;
    background-color: #333;
    transition: all 0.3s ease;
}

@media screen and (max-width: 768px) {
    .nav-menu {
        position: fixed;
        left: -100%;
        top: 70px;
        flex-direction: column;
        background-color: white;
        width: 100%;
        text-align: center;
        transition: 0.3s;
        box-shadow: 0 10px 27px rgba(0, 0, 0, 0.05);
        padding: 20px 0;
    }
    
    .hamburger {
        display: block;
    }
}`,
        jsCode: `// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        targetSection.scrollIntoView({ behavior: 'smooth' });
        
        // Close mobile menu
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});`,
        instructions: "Add the navigation HTML, then style it with CSS for desktop and mobile responsiveness. Include JavaScript for mobile menu toggle and smooth scrolling.",
        previewUpdate: { showNavbar: true }
      },
      {
        step: 3,
        title: "Creating the Hero Section",
        description: "Design an eye-catching hero section with your introduction and call-to-action.",
        concept: "CSS Grid & Typography",
        htmlCode: `<section id="home" class="hero">
    <div class="hero-container">
        <div class="hero-content">
            <h1 class="hero-title">
                Hi, I'm <span class="highlight">Your Name</span>
            </h1>
            <h2 class="hero-subtitle">Full Stack Web Developer</h2>
            <p class="hero-description">
                I create beautiful and functional websites that help businesses grow and succeed online.
            </p>
            <div class="hero-buttons">
                <a href="#projects" class="btn btn-primary">View My Work</a>
                <a href="#contact" class="btn btn-secondary">Get In Touch</a>
            </div>
        </div>
        <div class="hero-image">
            <div class="profile-image">
                <!-- Add your profile image here -->
            </div>
        </div>
    </div>
</section>`,
        cssCode: `.hero {
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    align-items: center;
    padding: 70px 20px 0;
}

.hero-container {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 50px;
    align-items: center;
}

.hero-title {
    font-size: 3.5rem;
    color: white;
    margin-bottom: 10px;
    font-weight: 700;
}

.highlight {
    color: #ffd700;
}

.hero-subtitle {
    font-size: 2rem;
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: 20px;
    font-weight: 300;
}

.hero-description {
    font-size: 1.2rem;
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 30px;
    line-height: 1.6;
}

.hero-buttons {
    display: flex;
    gap: 20px;
}

.btn {
    padding: 12px 30px;
    border-radius: 50px;
    text-decoration: none;
    font-weight: 600;
    transition: all 0.3s ease;
    display: inline-block;
}

.btn-primary {
    background: #ffd700;
    color: #333;
}

.btn-primary:hover {
    background: #ffed4e;
    transform: translateY(-2px);
}

.btn-secondary {
    background: transparent;
    color: white;
    border: 2px solid white;
}

.btn-secondary:hover {
    background: white;
    color: #333;
}

.profile-image {
    width: 300px;
    height: 300px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    margin: 0 auto;
    border: 5px solid rgba(255, 255, 255, 0.3);
}

@media screen and (max-width: 768px) {
    .hero-container {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 30px;
    }
    
    .hero-title {
        font-size: 2.5rem;
    }
    
    .hero-buttons {
        justify-content: center;
    }
}`,
        jsCode: `// Add any interactive elements for the hero section
const heroTitle = document.querySelector('.hero-title');
const text = heroTitle.textContent;
heroTitle.textContent = '';

let i = 0;
function typeWriter() {
    if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}

// Start typing animation when page loads
window.addEventListener('load', typeWriter);`,
        instructions: "Create the hero section HTML with your personal information. Style it with modern CSS gradients and responsive design. Add a typing animation with JavaScript.",
        previewUpdate: { showHero: true }
      },
      {
        step: 4,
        title: "Building the About Section",
        description: "Create an about section showcasing your skills and experience.",
        concept: "CSS Animations & Skills Display",
        htmlCode: `<section id="about" class="about">
    <div class="container">
        <h2 class="section-title">About Me</h2>
        <div class="about-content">
            <div class="about-text">
                <p>
                    I'm a passionate web developer with 3+ years of experience creating 
                    digital experiences. I specialize in front-end development with 
                    expertise in modern frameworks and technologies.
                </p>
                <p>
                    When I'm not coding, you can find me exploring new technologies, 
                    contributing to open-source projects, or sharing knowledge with the developer community.
                </p>
            </div>
            <div class="skills">
                <h3>My Skills</h3>
                <div class="skills-grid">
                    <div class="skill-item">
                        <div class="skill-name">HTML/CSS</div>
                        <div class="skill-bar">
                            <div class="skill-fill" style="width: 95%"></div>
                        </div>
                    </div>
                    <div class="skill-item">
                        <div class="skill-name">JavaScript</div>
                        <div class="skill-bar">
                            <div class="skill-fill" style="width: 90%"></div>
                        </div>
                    </div>
                    <div class="skill-item">
                        <div class="skill-name">React</div>
                        <div class="skill-bar">
                            <div class="skill-fill" style="width: 85%"></div>
                        </div>
                    </div>
                    <div class="skill-item">
                        <div class="skill-name">Node.js</div>
                        <div class="skill-bar">
                            <div class="skill-fill" style="width: 80%"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>`,
        cssCode: `.about {
    padding: 100px 20px;
    background: #f8f9fa;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
}

.section-title {
    font-size: 2.5rem;
    text-align: center;
    margin-bottom: 50px;
    color: #333;
    position: relative;
}

.section-title::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background: linear-gradient(90deg, #667eea, #764ba2);
    border-radius: 2px;
}

.about-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 50px;
    align-items: start;
}

.about-text p {
    font-size: 1.1rem;
    line-height: 1.8;
    color: #666;
    margin-bottom: 20px;
}

.skills h3 {
    font-size: 1.5rem;
    margin-bottom: 30px;
    color: #333;
}

.skills-grid {
    display: grid;
    gap: 20px;
}

.skill-item {
    margin-bottom: 15px;
}

.skill-name {
    font-weight: 600;
    margin-bottom: 8px;
    color: #333;
}

.skill-bar {
    height: 8px;
    background: #e9ecef;
    border-radius: 4px;
    overflow: hidden;
}

.skill-fill {
    height: 100%;
    background: linear-gradient(90deg, #667eea, #764ba2);
    border-radius: 4px;
    transition: width 1s ease;
}

@media screen and (max-width: 768px) {
    .about-content {
        grid-template-columns: 1fr;
        gap: 30px;
    }
}`,
        jsCode: `// Animate skill bars on scroll
const skillFills = document.querySelectorAll('.skill-fill');
const aboutSection = document.querySelector('#about');

function animateSkills() {
    skillFills.forEach(fill => {
        fill.style.width = fill.style.width;
    });
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkills();
        }
    });
});

observer.observe(aboutSection);`,
        instructions: "Add the about section HTML with personal description and skills. Create animated skill bars with CSS and trigger animations when the section comes into view.",
        previewUpdate: { showAbout: true }
      },
      {
        step: 5,
        title: "Adding Projects Showcase",
        description: "Create a projects section with interactive project cards.",
        concept: "CSS Cards & Hover Effects",
        htmlCode: `<section id="projects" class="projects">
    <div class="container">
        <h2 class="section-title">My Projects</h2>
        <div class="projects-grid">
            <div class="project-card">
                <div class="project-image">
                    <img src="project1.jpg" alt="Project 1">
                    <div class="project-overlay">
                        <div class="project-links">
                            <a href="#" class="project-link">Live Demo</a>
                            <a href="#" class="project-link">Source Code</a>
                        </div>
                    </div>
                </div>
                <div class="project-info">
                    <h3>E-commerce Website</h3>
                    <p>A full-stack e-commerce platform built with React and Node.js</p>
                    <div class="project-tech">
                        <span class="tech-tag">React</span>
                        <span class="tech-tag">Node.js</span>
                        <span class="tech-tag">MongoDB</span>
                    </div>
                </div>
            </div>
            
            <div class="project-card">
                <div class="project-image">
                    <img src="project2.jpg" alt="Project 2">
                    <div class="project-overlay">
                        <div class="project-links">
                            <a href="#" class="project-link">Live Demo</a>
                            <a href="#" class="project-link">Source Code</a>
                        </div>
                    </div>
                </div>
                <div class="project-info">
                    <h3>Task Management App</h3>
                    <p>A productivity app for managing daily tasks and projects</p>
                    <div class="project-tech">
                        <span class="tech-tag">Vue.js</span>
                        <span class="tech-tag">Firebase</span>
                        <span class="tech-tag">SCSS</span>
                    </div>
                </div>
            </div>
            
            <div class="project-card">
                <div class="project-image">
                    <img src="project3.jpg" alt="Project 3">
                    <div class="project-overlay">
                        <div class="project-links">
                            <a href="#" class="project-link">Live Demo</a>
                            <a href="#" class="project-link">Source Code</a>
                        </div>
                    </div>
                </div>
                <div class="project-info">
                    <h3>Weather Dashboard</h3>
                    <p>A responsive weather app with location-based forecasts</p>
                    <div class="project-tech">
                        <span class="tech-tag">JavaScript</span>
                        <span class="tech-tag">API</span>
                        <span class="tech-tag">CSS3</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>`,
        cssCode: `.projects {
    padding: 100px 20px;
    background: white;
}

.projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 30px;
    margin-top: 50px;
}

.project-card {
    background: white;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.project-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
}

.project-image {
    position: relative;
    height: 250px;
    overflow: hidden;
}

.project-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.project-card:hover .project-image img {
    transform: scale(1.1);
}

.project-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(102, 126, 234, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.project-card:hover .project-overlay {
    opacity: 1;
}

.project-links {
    display: flex;
    gap: 20px;
}

.project-link {
    color: white;
    text-decoration: none;
    padding: 10px 20px;
    border: 2px solid white;
    border-radius: 25px;
    font-weight: 600;
    transition: all 0.3s ease;
}

.project-link:hover {
    background: white;
    color: #667eea;
}

.project-info {
    padding: 25px;
}

.project-info h3 {
    font-size: 1.3rem;
    margin-bottom: 10px;
    color: #333;
}

.project-info p {
    color: #666;
    line-height: 1.6;
    margin-bottom: 15px;
}

.project-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.tech-tag {
    background: #f8f9fa;
    color: #667eea;
    padding: 5px 12px;
    border-radius: 15px;
    font-size: 0.85rem;
    font-weight: 500;
}`,
        jsCode: `// Add any interactive features for projects
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        // Add any hover effects
    });
    
    card.addEventListener('mouseleave', () => {
        // Remove hover effects
    });
});`,
        instructions: "Create project cards with hover effects and overlay links. Use CSS Grid for responsive layout and add smooth transitions.",
        previewUpdate: { showProjects: true }
      },
      {
        step: 6,
        title: "Practice Task: Build Your Own Portfolio",
        description: "Now it's your turn! Customize this portfolio with your own content and add additional features.",
        concept: "Full Website Integration",
        htmlCode: `<!-- Your complete portfolio website -->
<!-- Customize with your own information, images, and content -->
<!-- Add more sections like testimonials, blog, or contact form -->`,
        cssCode: `/* Add your custom styles */
/* Experiment with colors, fonts, and layouts */
/* Make it uniquely yours */`,
        jsCode: `// Add your own interactive features
// Try adding:
// - Contact form validation
// - Dark mode toggle
// - Scroll animations
// - Modal windows for project details
// - Smooth page transitions`,
        instructions: "Customize this portfolio with your own information. Add at least 3 new features: a contact form, dark mode toggle, or animated elements. Experiment with different layouts and colors.",
        previewUpdate: { showPractice: true }
      }
    ]
  },
  {
    id: 2,
    title: 'E-commerce Product Page',
    description: 'Build a dynamic product page with image gallery, reviews, and shopping cart functionality.',
    difficulty: 'Intermediate',
    category: 'Frontend',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'DOM Manipulation'],
    icon: <Web />,
    totalSteps: 6,
    steps: [
      {
        step: 1,
        title: "Setting Up Product Page Structure",
        description: "Create the basic HTML structure for an e-commerce product page.",
        concept: "Semantic HTML & Product Layout",
        htmlCode: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Product Details</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header class="header">
        <nav class="nav">
            <div class="logo">ShopLogo</div>
            <div class="cart-icon">🛒 <span class="cart-count">0</span></div>
        </nav>
    </header>
    
    <main class="product-page">
        <div class="product-container">
            <!-- Product images will go here -->
            
            <!-- Product details will go here -->
            
            <!-- Reviews section will go here -->
        </div>
    </main>
    
    <script src="script.js"></script>
</body>
</html>`,
        cssCode: `.header {
    background: white;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    position: sticky;
    top: 0;
    z-index: 100;
}

.nav {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1rem 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    font-size: 1.5rem;
    font-weight: bold;
    color: #333;
}

.cart-icon {
    font-size: 1.2rem;
    position: relative;
}

.cart-count {
    position: absolute;
    top: -8px;
    right: -8px;
    background: #ff4444;
    color: white;
    border-radius: 50%;
    padding: 2px 6px;
    font-size: 0.8rem;
    min-width: 18px;
    text-align: center;
}

.product-page {
    max-width: 1200px;
    margin: 2rem auto;
    padding: 0 2rem;
}`,
        jsCode: ``,
        instructions: "Create the basic HTML structure with header navigation and main product container. Style the header with a sticky navigation bar.",
        previewUpdate: { showProductStructure: true }
      },
      {
        step: 2,
        title: "Building Product Image Gallery",
        description: "Create an interactive image gallery with thumbnail navigation.",
        concept: "Image Gallery & JavaScript Events",
        htmlCode: `<div class="product-images">
    <div class="main-image">
        <img id="mainImg" src="product1.jpg" alt="Product Main Image">
    </div>
    <div class="thumbnail-gallery">
        <img class="thumbnail active" src="product1.jpg" alt="Product 1" data-index="0">
        <img class="thumbnail" src="product2.jpg" alt="Product 2" data-index="1">
        <img class="thumbnail" src="product3.jpg" alt="Product 3" data-index="2">
        <img class="thumbnail" src="product4.jpg" alt="Product 4" data-index="3">
    </div>
</div>`,
        cssCode: `.product-images {
    display: grid;
    grid-template-columns: 1fr 100px;
    gap: 1rem;
}

.main-image {
    position: relative;
    overflow: hidden;
    border-radius: 8px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.main-image img {
    width: 100%;
    height: 500px;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.main-image:hover img {
    transform: scale(1.05);
}

.thumbnail-gallery {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.thumbnail {
    width: 100px;
    height: 100px;
    object-fit: cover;
    border-radius: 4px;
    cursor: pointer;
    border: 2px solid transparent;
    transition: all 0.3s ease;
}

.thumbnail:hover {
    border-color: #007bff;
}

.thumbnail.active {
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0,123,255,0.2);
}`,
        jsCode: `// Image gallery functionality
const mainImg = document.getElementById('mainImg');
const thumbnails = document.querySelectorAll('.thumbnail');

const productImages = [
    'product1.jpg',
    'product2.jpg',
    'product3.jpg',
    'product4.jpg'
];

thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', () => {
        // Remove active class from all thumbnails
        thumbnails.forEach(t => t.classList.remove('active'));
        
        // Add active class to clicked thumbnail
        thumbnail.classList.add('active');
        
        // Update main image
        const index = thumbnail.dataset.index;
        mainImg.src = productImages[index];
    });
});`,
        instructions: "Create an image gallery with a main image and thumbnail navigation. Add JavaScript to switch images when thumbnails are clicked.",
        previewUpdate: { showImageGallery: true }
      },
      {
        step: 3,
        title: "Adding Product Details & Pricing",
        description: "Create the product information section with title, description, price, and add to cart functionality.",
        concept: "Product Information & Cart Logic",
        htmlCode: `<div class="product-details">
    <div class="product-info">
        <h1 class="product-title">Wireless Bluetooth Headphones</h1>
        <div class="product-rating">
            <div class="stars">★★★★☆</div>
            <span class="rating-text">(4.5) • 128 reviews</span>
        </div>
        <div class="product-price">
            <span class="current-price">$89.99</span>
            <span class="original-price">$129.99</span>
            <span class="discount">30% off</span>
        </div>
        
        <div class="product-description">
            <p>Experience premium sound quality with our wireless Bluetooth headphones. 
            Featuring noise cancellation, 30-hour battery life, and comfortable over-ear design.</p>
            <ul class="features-list">
                <li>Active Noise Cancellation</li>
                <li>30-hour battery life</li>
                <li>Wireless Bluetooth 5.0</li>
                <li>Comfortable over-ear design</li>
                <li>Built-in microphone</li>
            </ul>
        </div>
        
        <div class="product-options">
            <div class="option-group">
                <label>Color:</label>
                <div class="color-options">
                    <button class="color-btn active" data-color="black">Black</button>
                    <button class="color-btn" data-color="white">White</button>
                    <button class="color-btn" data-color="blue">Blue</button>
                </div>
            </div>
            
            <div class="quantity-selector">
                <label>Quantity:</label>
                <div class="quantity-controls">
                    <button class="qty-btn" id="decrease">-</button>
                    <input type="number" id="quantity" value="1" min="1" max="10">
                    <button class="qty-btn" id="increase">+</button>
                </div>
            </div>
        </div>
        
        <div class="product-actions">
            <button class="add-to-cart-btn" id="addToCart">Add to Cart</button>
            <button class="buy-now-btn">Buy Now</button>
        </div>
    </div>
</div>`,
        cssCode: `.product-details {
    padding: 2rem;
}

.product-title {
    font-size: 2rem;
    margin-bottom: 0.5rem;
    color: #333;
}

.product-rating {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
}

.stars {
    color: #ffd700;
    font-size: 1.2rem;
}

.rating-text {
    color: #666;
    font-size: 0.9rem;
}

.product-price {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.5rem;
}

.current-price {
    font-size: 2rem;
    font-weight: bold;
    color: #333;
}

.original-price {
    text-decoration: line-through;
    color: #999;
    font-size: 1.2rem;
}

.discount {
    background: #ff4444;
    color: white;
    padding: 0.2rem 0.5rem;
    border-radius: 4px;
    font-size: 0.8rem;
    font-weight: bold;
}

.product-description {
    margin-bottom: 2rem;
}

.features-list {
    margin-top: 1rem;
    padding-left: 1.5rem;
}

.features-list li {
    margin-bottom: 0.5rem;
    color: #555;
}

.product-options {
    margin-bottom: 2rem;
}

.option-group {
    margin-bottom: 1.5rem;
}

.option-group label {
    display: block;
    font-weight: bold;
    margin-bottom: 0.5rem;
    color: #333;
}

.color-options {
    display: flex;
    gap: 0.5rem;
}

.color-btn {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 2px solid transparent;
    cursor: pointer;
    transition: all 0.3s ease;
}

.color-btn.active {
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0,123,255,0.2);
}

.quantity-controls {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.qty-btn {
    width: 30px;
    height: 30px;
    border: 1px solid #ddd;
    background: white;
    cursor: pointer;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.3s ease;
}

.qty-btn:hover {
    background: #f8f9fa;
}

#quantity {
    width: 60px;
    text-align: center;
    border: 1px solid #ddd;
    border-radius: 4px;
    padding: 0.5rem;
}

.product-actions {
    display: flex;
    gap: 1rem;
}

.add-to-cart-btn, .buy-now-btn {
    padding: 1rem 2rem;
    border: none;
    border-radius: 6px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s ease;
}

.add-to-cart-btn {
    background: #007bff;
    color: white;
}

.add-to-cart-btn:hover {
    background: #0056b3;
}

.buy-now-btn {
    background: #28a745;
    color: white;
}

.buy-now-btn:hover {
    background: #218838;
}`,
        jsCode: `// Product options and cart functionality
let cartCount = 0;
let selectedColor = 'black';
let quantity = 1;

const cartCountElement = document.querySelector('.cart-count');
const colorButtons = document.querySelectorAll('.color-btn');
const quantityInput = document.getElementById('quantity');
const decreaseBtn = document.getElementById('decrease');
const increaseBtn = document.getElementById('increase');
const addToCartBtn = document.getElementById('addToCart');

// Color selection
colorButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        colorButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedColor = btn.dataset.color;
    });
});

// Quantity controls
decreaseBtn.addEventListener('click', () => {
    if (quantity > 1) {
        quantity--;
        quantityInput.value = quantity;
    }
});

increaseBtn.addEventListener('click', () => {
    if (quantity < 10) {
        quantity++;
        quantityInput.value = quantity;
    }
});

quantityInput.addEventListener('change', () => {
    quantity = Math.max(1, Math.min(10, parseInt(quantityInput.value) || 1));
    quantityInput.value = quantity;
});

// Add to cart
addToCartBtn.addEventListener('click', () => {
    cartCount += quantity;
    cartCountElement.textContent = cartCount;
    
    // Show success message
    addToCartBtn.textContent = 'Added to Cart!';
    addToCartBtn.style.background = '#28a745';
    
    setTimeout(() => {
        addToCartBtn.textContent = 'Add to Cart';
        addToCartBtn.style.background = '#007bff';
    }, 2000);
});`,
        instructions: "Create the product details section with pricing, options, and cart functionality. Add JavaScript for color selection, quantity controls, and add to cart feature.",
        previewUpdate: { showProductDetails: true }
      },
      {
        step: 4,
        title: "Adding Customer Reviews",
        description: "Create a reviews section with star ratings and customer feedback.",
        concept: "Dynamic Content & User Reviews",
        htmlCode: `<div class="reviews-section">
    <h2>Customer Reviews</h2>
    
    <div class="review-summary">
        <div class="overall-rating">
            <div class="big-stars">★★★★☆</div>
            <div class="rating-number">4.5</div>
            <div class="total-reviews">128 reviews</div>
        </div>
        
        <div class="rating-breakdown">
            <div class="rating-bar">
                <span>5 stars</span>
                <div class="bar">
                    <div class="fill" style="width: 70%"></div>
                </div>
                <span>89</span>
            </div>
            <div class="rating-bar">
                <span>4 stars</span>
                <div class="bar">
                    <div class="fill" style="width: 20%"></div>
                </div>
                <span>25</span>
            </div>
            <div class="rating-bar">
                <span>3 stars</span>
                <div class="bar">
                    <div class="fill" style="width: 7%"></div>
                </div>
                <span>9</span>
            </div>
            <div class="rating-bar">
                <span>2 stars</span>
                <div class="bar">
                    <div class="fill" style="width: 2%"></div>
                </div>
                <span>3</span>
            </div>
            <div class="rating-bar">
                <span>1 star</span>
                <div class="bar">
                    <div class="fill" style="width: 1%"></div>
                </div>
                <span>2</span>
            </div>
        </div>
    </div>
    
    <div class="reviews-list">
        <div class="review-item">
            <div class="review-header">
                <div class="reviewer-info">
                    <div class="reviewer-avatar">JD</div>
                    <div class="reviewer-details">
                        <div class="reviewer-name">John Doe</div>
                        <div class="review-date">2 weeks ago</div>
                    </div>
                </div>
                <div class="review-rating">★★★★★</div>
            </div>
            <div class="review-content">
                <p>Excellent headphones! The sound quality is amazing and the noise cancellation works perfectly. 
                Battery life is exactly as advertised. Highly recommend!</p>
            </div>
            <div class="review-helpful">
                <button class="helpful-btn">Helpful (12)</button>
            </div>
        </div>
        
        <div class="review-item">
            <div class="review-header">
                <div class="reviewer-info">
                    <div class="reviewer-avatar">SM</div>
                    <div class="reviewer-details">
                        <div class="reviewer-name">Sarah Miller</div>
                        <div class="review-date">1 month ago</div>
                    </div>
                </div>
                <div class="review-rating">★★★★☆</div>
            </div>
            <div class="review-content">
                <p>Great headphones overall. Comfortable to wear for long periods and the wireless connection is stable. 
                Only minor complaint is that the case could be a bit smaller.</p>
            </div>
            <div class="review-helpful">
                <button class="helpful-btn">Helpful (8)</button>
            </div>
        </div>
    </div>
</div>`,
        cssCode: `.reviews-section {
    margin-top: 3rem;
    padding: 2rem;
    background: #f8f9fa;
    border-radius: 8px;
}

.reviews-section h2 {
    margin-bottom: 2rem;
    color: #333;
}

.review-summary {
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 2rem;
    margin-bottom: 3rem;
}

.overall-rating {
    text-align: center;
    padding: 2rem;
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.big-stars {
    font-size: 2rem;
    color: #ffd700;
    margin-bottom: 0.5rem;
}

.rating-number {
    font-size: 3rem;
    font-weight: bold;
    color: #333;
    margin-bottom: 0.5rem;
}

.total-reviews {
    color: #666;
    font-size: 0.9rem;
}

.rating-breakdown {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.rating-bar {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.rating-bar span:first-child {
    width: 60px;
    font-size: 0.9rem;
    color: #666;
}

.bar {
    flex: 1;
    height: 8px;
    background: #e9ecef;
    border-radius: 4px;
    overflow: hidden;
}

.fill {
    height: 100%;
    background: #007bff;
    border-radius: 4px;
}

.rating-bar span:last-child {
    width: 30px;
    text-align: right;
    font-size: 0.9rem;
    color: #666;
}

.reviews-list {
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

.review-item {
    background: white;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.review-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 1rem;
}

.reviewer-info {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.reviewer-avatar {
    width: 40px;
    height: 40px;
    background: #007bff;
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
}

.reviewer-name {
    font-weight: bold;
    color: #333;
}

.review-date {
    color: #666;
    font-size: 0.9rem;
}

.review-rating {
    color: #ffd700;
    font-size: 1.2rem;
}

.review-content {
    margin-bottom: 1rem;
}

.review-content p {
    color: #555;
    line-height: 1.6;
}

.review-helpful {
    border-top: 1px solid #eee;
    padding-top: 1rem;
}

.helpful-btn {
    background: none;
    border: 1px solid #ddd;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.helpful-btn:hover {
    background: #f8f9fa;
    border-color: #007bff;
}`,
        jsCode: `// Review functionality
const helpfulButtons = document.querySelectorAll('.helpful-btn');

helpfulButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const currentText = btn.textContent;
        const match = currentText.match(/Helpful \((\d+)\)/);
        if (match) {
            const count = parseInt(match[1]) + 1;
            btn.textContent = \`Helpful (\${count})\`;
            btn.style.background = '#e3f2fd';
            btn.style.borderColor = '#007bff';
            btn.disabled = true;
        }
    });
});`,
        instructions: "Create a comprehensive reviews section with rating breakdown and individual customer reviews. Add JavaScript for the helpful button functionality.",
        previewUpdate: { showReviews: true }
      },
      {
        step: 5,
        title: "Adding Related Products",
        description: "Create a related products carousel with navigation.",
        concept: "Carousel & Product Recommendations",
        htmlCode: `<div class="related-products">
    <h2>Related Products</h2>
    <div class="carousel-container">
        <button class="carousel-btn prev-btn" id="prevBtn">‹</button>
        <div class="carousel-track" id="carouselTrack">
            <div class="product-card">
                <img src="related1.jpg" alt="Wireless Earbuds">
                <h3>Wireless Earbuds</h3>
                <p>$49.99</p>
                <button class="quick-view">Quick View</button>
            </div>
            <div class="product-card">
                <img src="related2.jpg" alt="Bluetooth Speaker">
                <h3>Bluetooth Speaker</h3>
                <p>$79.99</p>
                <button class="quick-view">Quick View</button>
            </div>
            <div class="product-card">
                <img src="related3.jpg" alt="Phone Case">
                <h3>Phone Case</h3>
                <p>$19.99</p>
                <button class="quick-view">Quick View</button>
            </div>
            <div class="product-card">
                <img src="related4.jpg" alt="Charging Cable">
                <h3>Charging Cable</h3>
                <p>$14.99</p>
                <button class="quick-view">Quick View</button>
            </div>
            <div class="product-card">
                <img src="related5.jpg" alt="Screen Protector">
                <h3>Screen Protector</h3>
                <p>$9.99</p>
                <button class="quick-view">Quick View</button>
            </div>
        </div>
        <button class="carousel-btn next-btn" id="nextBtn">›</button>
    </div>
</div>`,
        cssCode: `.related-products {
    margin-top: 3rem;
    padding: 2rem;
}

.related-products h2 {
    margin-bottom: 2rem;
    color: #333;
}

.carousel-container {
    position: relative;
    overflow: hidden;
}

.carousel-track {
    display: flex;
    gap: 1rem;
    transition: transform 0.3s ease;
}

.product-card {
    min-width: 250px;
    background: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    text-align: center;
    transition: transform 0.3s ease;
}

.product-card:hover {
    transform: translateY(-5px);
}

.product-card img {
    width: 100%;
    height: 200px;
    object-fit: cover;
}

.product-card h3 {
    margin: 1rem;
    color: #333;
    font-size: 1.1rem;
}

.product-card p {
    color: #007bff;
    font-weight: bold;
    margin-bottom: 1rem;
}

.quick-view {
    background: #007bff;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    margin-bottom: 1rem;
    transition: background 0.3s ease;
}

.quick-view:hover {
    background: #0056b3;
}

.carousel-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: white;
    border: 2px solid #007bff;
    color: #007bff;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    transition: all 0.3s ease;
    z-index: 10;
}

.prev-btn {
    left: -20px;
}

.next-btn {
    right: -20px;
}

.carousel-btn:hover {
    background: #007bff;
    color: white;
}

.carousel-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}`,
        jsCode: `// Carousel functionality
const carouselTrack = document.getElementById('carouselTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentPosition = 0;
const cardWidth = 260; // 250px width + 10px gap
const visibleCards = 3;
const totalCards = 5;

function updateCarousel() {
    carouselTrack.style.transform = \`translateX(\${-currentPosition * cardWidth}px)\`;
    
    prevBtn.disabled = currentPosition === 0;
    nextBtn.disabled = currentPosition >= totalCards - visibleCards;
}

prevBtn.addEventListener('click', () => {
    if (currentPosition > 0) {
        currentPosition--;
        updateCarousel();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentPosition < totalCards - visibleCards) {
        currentPosition++;
        updateCarousel();
    }
});

// Initialize carousel
updateCarousel();

// Quick view functionality
const quickViewButtons = document.querySelectorAll('.quick-view');

quickViewButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const productCard = btn.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        alert(\`Quick view for: \${productName}\`);
    });
});`,
        instructions: "Create a product carousel with navigation buttons and quick view functionality. Add JavaScript for carousel sliding and button interactions.",
        previewUpdate: { showRelatedProducts: true }
      },
      {
        step: 6,
        title: "Practice Task: Enhance Product Page",
        description: "Add advanced features like product variants, wishlist, and improved cart functionality.",
        concept: "Advanced E-commerce Features",
        htmlCode: `<!-- Add more advanced features -->
<!-- Product variants, wishlist, compare products -->
<!-- Shopping cart sidebar, product zoom, etc. -->`,
        cssCode: `/* Add styles for advanced features */
/* Shopping cart sidebar, product zoom, wishlist */`,
        jsCode: `// Implement advanced features:
// - Product variant selection
// - Add to wishlist functionality
// - Shopping cart sidebar
// - Product image zoom
// - Product comparison
// - Recently viewed products
// - Size guide modal`,
        instructions: "Enhance the product page with advanced e-commerce features. Add wishlist functionality, cart sidebar, product zoom, and other modern features.",
        previewUpdate: { showAdvancedFeatures: true }
      }
    ]
  },
  {
    id: 3,
    title: 'Blog Website',
    description: 'Create a modern blog website with articles, categories, and search functionality.',
    difficulty: 'Intermediate',
    category: 'Frontend',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Content Management'],
    icon: <Language />,
    totalSteps: 6,
    steps: [
      {
        step: 1,
        title: "Setting Up Blog Structure",
        description: "Create the basic HTML structure for a blog website with header, navigation, and content areas.",
        concept: "Blog Layout & Content Structure",
        htmlCode: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Blog</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header class="blog-header">
        <nav class="main-nav">
            <div class="nav-container">
                <div class="logo">MyBlog</div>
                <ul class="nav-menu">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
                <div class="search-box">
                    <input type="text" placeholder="Search articles..." id="searchInput">
                    <button id="searchBtn">🔍</button>
                </div>
            </div>
        </nav>
    </header>
    
    <main class="blog-content">
        <!-- Featured posts will go here -->
        
        <!-- Blog posts grid will go here -->
        
        <!-- Sidebar will go here -->
    </main>
    
    <footer class="blog-footer">
        <p>&copy; 2024 My Blog. All rights reserved.</p>
    </footer>
    
    <script src="script.js"></script>
</body>
</html>`,
        cssCode: `body {
    font-family: 'Arial', sans-serif;
    line-height: 1.6;
    color: #333;
    margin: 0;
    padding: 0;
}

.blog-header {
    background: #fff;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    position: sticky;
    top: 0;
    z-index: 100;
}

.main-nav {
    padding: 1rem 0;
}

.nav-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    font-size: 1.8rem;
    font-weight: bold;
    color: #333;
}

.nav-menu {
    display: flex;
    list-style: none;
    gap: 2rem;
}

.nav-menu a {
    text-decoration: none;
    color: #333;
    transition: color 0.3s ease;
}

.nav-menu a:hover {
    color: #007bff;
}

.search-box {
    display: flex;
    gap: 0.5rem;
}

.search-box input {
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    width: 200px;
}

.search-box button {
    background: #007bff;
    color: white;
    border: none;
    padding: 0.5rem;
    border-radius: 4px;
    cursor: pointer;
}

.blog-content {
    max-width: 1200px;
    margin: 2rem auto;
    padding: 0 2rem;
    display: grid;
    grid-template-columns: 1fr 300px;
    gap: 2rem;
}

.blog-footer {
    background: #333;
    color: white;
    text-align: center;
    padding: 2rem;
    margin-top: 4rem;
}

@media (max-width: 768px) {
    .nav-container {
        flex-direction: column;
        gap: 1rem;
    }
    
    .search-box input {
        width: 150px;
    }
    
    .blog-content {
        grid-template-columns: 1fr;
        gap: 2rem;
    }
}`,
        jsCode: `// Basic search functionality
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        alert(\`Searching for: \${query}\`);
        // Implement actual search functionality
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});`,
        instructions: "Create the basic blog structure with header navigation, main content area, and footer. Style the layout with CSS Grid and add basic search functionality.",
        previewUpdate: { showBlogStructure: true }
      },
      {
        step: 2,
        title: "Creating Featured Posts Section",
        description: "Build a featured posts carousel showcasing the best articles.",
        concept: "Content Carousel & Featured Content",
        htmlCode: `<section class="featured-posts">
    <h2>Featured Articles</h2>
    <div class="featured-carousel">
        <div class="featured-slide active">
            <div class="featured-content">
                <div class="featured-image">
                    <img src="featured1.jpg" alt="Featured Article 1">
                </div>
                <div class="featured-text">
                    <span class="category">Technology</span>
                    <h3>The Future of Web Development</h3>
                    <p>Explore the latest trends and technologies shaping the future of web development...</p>
                    <div class="post-meta">
                        <span class="author">By John Doe</span>
                        <span class="date">Dec 15, 2024</span>
                        <span class="read-time">5 min read</span>
                    </div>
                    <a href="#" class="read-more">Read More</a>
                </div>
            </div>
        </div>
        
        <div class="featured-slide">
            <div class="featured-content">
                <div class="featured-image">
                    <img src="featured2.jpg" alt="Featured Article 2">
                </div>
                <div class="featured-text">
                    <span class="category">Design</span>
                    <h3>Mastering UI/UX Design Principles</h3>
                    <p>Learn the fundamental principles of user interface and user experience design...</p>
                    <div class="post-meta">
                        <span class="author">By Jane Smith</span>
                        <span class="date">Dec 12, 2024</span>
                        <span class="read-time">7 min read</span>
                    </div>
                    <a href="#" class="read-more">Read More</a>
                </div>
            </div>
        </div>
        
        <div class="featured-slide">
            <div class="featured-content">
                <div class="featured-image">
                    <img src="featured3.jpg" alt="Featured Article 3">
                </div>
                <div class="featured-text">
                    <span class="category">Tutorial</span>
                    <h3>Building Modern Web Applications</h3>
                    <p>A comprehensive guide to building scalable and maintainable web applications...</p>
                    <div class="post-meta">
                        <span class="author">By Mike Johnson</span>
                        <span class="date">Dec 10, 2024</span>
                        <span class="read-time">10 min read</span>
                    </div>
                    <a href="#" class="read-more">Read More</a>
                </div>
            </div>
        </div>
    </div>
    
    <div class="carousel-indicators">
        <button class="indicator active" data-slide="0"></button>
        <button class="indicator" data-slide="1"></button>
        <button class="indicator" data-slide="2"></button>
    </div>
</section>`,
        cssCode: `.featured-posts {
    margin-bottom: 3rem;
}

.featured-posts h2 {
    text-align: center;
    margin-bottom: 2rem;
    color: #333;
}

.featured-carousel {
    position: relative;
    overflow: hidden;
    border-radius: 12px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.featured-slide {
    display: none;
    opacity: 0;
    transition: opacity 0.5s ease;
}

.featured-slide.active {
    display: block;
    opacity: 1;
}

.featured-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    min-height: 400px;
}

.featured-image {
    position: relative;
    overflow: hidden;
}

.featured-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.featured-text {
    padding: 3rem;
    background: white;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.category {
    background: #007bff;
    color: white;
    padding: 0.3rem 0.8rem;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: bold;
    align-self: flex-start;
    margin-bottom: 1rem;
}

.featured-text h3 {
    font-size: 2rem;
    margin-bottom: 1rem;
    color: #333;
}

.featured-text p {
    color: #666;
    margin-bottom: 1.5rem;
    line-height: 1.6;
}

.post-meta {
    display: flex;
    gap: 1rem;
    margin-bottom: 1.5rem;
    font-size: 0.9rem;
    color: #888;
}

.read-more {
    background: #007bff;
    color: white;
    text-decoration: none;
    padding: 0.8rem 1.5rem;
    border-radius: 25px;
    align-self: flex-start;
    transition: background 0.3s ease;
}

.read-more:hover {
    background: #0056b3;
}

.carousel-indicators {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    margin-top: 2rem;
}

.indicator {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: none;
    background: #ddd;
    cursor: pointer;
    transition: background 0.3s ease;
}

.indicator.active {
    background: #007bff;
}

@media (max-width: 768px) {
    .featured-content {
        grid-template-columns: 1fr;
    }
    
    .featured-text {
        padding: 2rem;
    }
    
    .featured-text h3 {
        font-size: 1.5rem;
    }
}`,
        jsCode: `// Featured posts carousel
const slides = document.querySelectorAll('.featured-slide');
const indicators = document.querySelectorAll('.indicator');

let currentSlide = 0;
const totalSlides = slides.length;

function showSlide(index) {
    // Hide all slides
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Remove active class from all indicators
    indicators.forEach(indicator => {
        indicator.classList.remove('active');
    });
    
    // Show current slide and activate indicator
    slides[index].classList.add('active');
    indicators[index].classList.add('active');
    
    currentSlide = index;
}

// Auto advance slides
function autoAdvance() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

// Start auto advancement
let slideInterval = setInterval(autoAdvance, 5000);

// Handle indicator clicks
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        showSlide(index);
        // Reset auto advancement
        clearInterval(slideInterval);
        slideInterval = setInterval(autoAdvance, 5000);
    });
});

// Pause on hover
const carousel = document.querySelector('.featured-carousel');
carousel.addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
});

carousel.addEventListener('mouseleave', () => {
    slideInterval = setInterval(autoAdvance, 5000);
});`,
        instructions: "Create a featured posts carousel with automatic advancement and indicator controls. Add hover effects and responsive design.",
        previewUpdate: { showFeaturedPosts: true }
      },
      {
        step: 3,
        title: "Building Blog Posts Grid",
        description: "Create a responsive grid layout for blog posts with categories and metadata.",
        concept: "Grid Layout & Content Cards",
        htmlCode: `<section class="blog-posts">
    <div class="posts-header">
        <h2>Latest Articles</h2>
        <div class="filter-tabs">
            <button class="tab-btn active" data-category="all">All</button>
            <button class="tab-btn" data-category="technology">Technology</button>
            <button class="tab-btn" data-category="design">Design</button>
            <button class="tab-btn" data-category="tutorial">Tutorial</button>
        </div>
    </div>
    
    <div class="posts-grid" id="postsGrid">
        <article class="post-card" data-category="technology">
            <div class="post-image">
                <img src="post1.jpg" alt="Post 1">
                <span class="post-category">Technology</span>
            </div>
            <div class="post-content">
                <h3><a href="#">The Rise of Artificial Intelligence in Web Development</a></h3>
                <p>Discover how AI is transforming the way we build and maintain web applications...</p>
                <div class="post-meta">
                    <span class="author">By John Doe</span>
                    <span class="date">Dec 15, 2024</span>
                    <span class="comments">12 comments</span>
                </div>
            </div>
        </article>
        
        <article class="post-card" data-category="design">
            <div class="post-image">
                <img src="post2.jpg" alt="Post 2">
                <span class="post-category">Design</span>
            </div>
            <div class="post-content">
                <h3><a href="#">Color Psychology in Web Design</a></h3>
                <p>Understanding how colors affect user behavior and conversion rates...</p>
                <div class="post-meta">
                    <span class="author">By Jane Smith</span>
                    <span class="date">Dec 14, 2024</span>
                    <span class="comments">8 comments</span>
                </div>
            </div>
        </article>
        
        <article class="post-card" data-category="tutorial">
            <div class="post-image">
                <img src="post3.jpg" alt="Post 3">
                <span class="post-category">Tutorial</span>
            </div>
            <div class="post-content">
                <h3><a href="#">Building Responsive Navigation Menus</a></h3>
                <p>Learn how to create mobile-friendly navigation that works on all devices...</p>
                <div class="post-meta">
                    <span class="author">By Mike Johnson</span>
                    <span class="date">Dec 13, 2024</span>
                    <span class="comments">15 comments</span>
                </div>
            </div>
        </article>
        
        <article class="post-card" data-category="technology">
            <div class="post-image">
                <img src="post4.jpg" alt="Post 4">
                <span class="post-category">Technology</span>
            </div>
            <div class="post-content">
                <h3><a href="#">The Future of JavaScript Frameworks</a></h3>
                <p>Exploring the next generation of JavaScript frameworks and their impact...</p>
                <div class="post-meta">
                    <span class="author">By Sarah Wilson</span>
                    <span class="date">Dec 12, 2024</span>
                    <span class="comments">20 comments</span>
                </div>
            </div>
        </article>
        
        <article class="post-card" data-category="design">
            <div class="post-image">
                <img src="post5.jpg" alt="Post 5">
                <span class="post-category">Design</span>
            </div>
            <div class="post-content">
                <h3><a href="#">Typography Best Practices for Web</a></h3>
                <p>Essential typography rules that every web designer should know...</p>
                <div class="post-meta">
                    <span class="author">By David Brown</span>
                    <span class="date">Dec 11, 2024</span>
                    <span class="comments">6 comments</span>
                </div>
            </div>
        </article>
        
        <article class="post-card" data-category="tutorial">
            <div class="post-image">
                <img src="post6.jpg" alt="Post 6">
                <span class="post-category">Tutorial</span>
            </div>
            <div class="post-content">
                <h3><a href="#">CSS Grid vs Flexbox: When to Use Which</a></h3>
                <p>A comprehensive comparison of CSS Grid and Flexbox layout systems...</p>
                <div class="post-meta">
                    <span class="author">By Lisa Davis</span>
                    <span class="date">Dec 10, 2024</span>
                    <span class="comments">25 comments</span>
                </div>
            </div>
        </article>
    </div>
    
    <div class="load-more">
        <button id="loadMoreBtn">Load More Articles</button>
    </div>
</section>`,
        cssCode: `.blog-posts {
    margin-bottom: 3rem;
}

.posts-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
}

.posts-header h2 {
    color: #333;
}

.filter-tabs {
    display: flex;
    gap: 0.5rem;
}

.tab-btn {
    background: none;
    border: 1px solid #ddd;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.tab-btn.active {
    background: #007bff;
    color: white;
    border-color: #007bff;
}

.posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 2rem;
    margin-bottom: 3rem;
}

.post-card {
    background: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.post-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 20px rgba(0,0,0,0.15);
}

.post-image {
    position: relative;
    height: 200px;
    overflow: hidden;
}

.post-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.post-card:hover .post-image img {
    transform: scale(1.1);
}

.post-category {
    position: absolute;
    top: 10px;
    left: 10px;
    background: rgba(0,123,255,0.9);
    color: white;
    padding: 0.3rem 0.8rem;
    border-radius: 15px;
    font-size: 0.8rem;
    font-weight: bold;
}

.post-content {
    padding: 1.5rem;
}

.post-content h3 {
    margin-bottom: 0.5rem;
}

.post-content h3 a {
    text-decoration: none;
    color: #333;
    transition: color 0.3s ease;
}

.post-content h3 a:hover {
    color: #007bff;
}

.post-content p {
    color: #666;
    margin-bottom: 1rem;
    line-height: 1.6;
}

.post-meta {
    display: flex;
    gap: 1rem;
    font-size: 0.9rem;
    color: #888;
}

.load-more {
    text-align: center;
}

#loadMoreBtn {
    background: #007bff;
    color: white;
    border: none;
    padding: 1rem 2rem;
    border-radius: 25px;
    cursor: pointer;
    font-size: 1rem;
    transition: background 0.3s ease;
}

#loadMoreBtn:hover {
    background: #0056b3;
}

@media (max-width: 768px) {
    .posts-header {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
    }
    
    .filter-tabs {
        justify-content: center;
    }
    
    .posts-grid {
        grid-template-columns: 1fr;
        gap: 1.5rem;
    }
}`,
        jsCode: `// Posts filtering and load more functionality
const tabButtons = document.querySelectorAll('.tab-btn');
const postCards = document.querySelectorAll('.post-card');
const loadMoreBtn = document.getElementById('loadMoreBtn');

let visiblePosts = 6;

// Filter posts by category
tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all tabs
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const category = btn.dataset.category;
        
        postCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Load more functionality
loadMoreBtn.addEventListener('click', () => {
    visiblePosts += 3;
    
    // In a real application, you would load more posts from a server
    // For demo purposes, we'll just show a message
    alert(\`Loading \${visiblePosts} posts...\`);
    
    // Hide load more button if all posts are loaded
    if (visiblePosts >= postCards.length) {
        loadMoreBtn.style.display = 'none';
    }
});`,
        instructions: "Create a responsive blog posts grid with category filtering and load more functionality. Add hover effects and smooth transitions.",
        previewUpdate: { showBlogPosts: true }
      },
      {
        step: 4,
        title: "Adding Blog Sidebar",
        description: "Create a sidebar with popular posts, categories, and newsletter signup.",
        concept: "Sidebar Components & Newsletter",
        htmlCode: `<aside class="blog-sidebar">
    <div class="sidebar-widget">
        <h3>About the Author</h3>
        <div class="author-info">
            <img src="author.jpg" alt="Author" class="author-avatar">
            <h4>John Doe</h4>
            <p>Full-stack web developer and tech enthusiast with 5+ years of experience in creating amazing web experiences.</p>
            <div class="social-links">
                <a href="#" class="social-link">Twitter</a>
                <a href="#" class="social-link">LinkedIn</a>
                <a href="#" class="social-link">GitHub</a>
            </div>
        </div>
    </div>
    
    <div class="sidebar-widget">
        <h3>Categories</h3>
        <ul class="categories-list">
            <li><a href="#" data-category="technology">Technology <span class="count">(12)</span></a></li>
            <li><a href="#" data-category="design">Design <span class="count">(8)</span></a></li>
            <li><a href="#" data-category="tutorial">Tutorial <span class="count">(15)</span></a></li>
            <li><a href="#" data-category="news">News <span class="count">(6)</span></a></li>
            <li><a href="#" data-category="opinion">Opinion <span class="count">(4)</span></a></li>
        </ul>
    </div>
    
    <div class="sidebar-widget">
        <h3>Popular Posts</h3>
        <div class="popular-posts">
            <div class="popular-post">
                <img src="popular1.jpg" alt="Popular Post 1">
                <div class="popular-post-info">
                    <h4><a href="#">The Future of Web Development</a></h4>
                    <span class="popular-post-date">Dec 15, 2024</span>
                </div>
            </div>
            <div class="popular-post">
                <img src="popular2.jpg" alt="Popular Post 2">
                <div class="popular-post-info">
                    <h4><a href="#">Mastering CSS Grid</a></h4>
                    <span class="popular-post-date">Dec 10, 2024</span>
                </div>
            </div>
            <div class="popular-post">
                <img src="popular3.jpg" alt="Popular Post 3">
                <div class="popular-post-info">
                    <h4><a href="#">JavaScript Best Practices</a></h4>
                    <span class="popular-post-date">Dec 5, 2024</span>
                </div>
            </div>
        </div>
    </div>
    
    <div class="sidebar-widget">
        <h3>Newsletter</h3>
        <p>Subscribe to get the latest articles and tutorials delivered to your inbox.</p>
        <form class="newsletter-form">
            <input type="email" placeholder="Enter your email" required>
            <button type="submit">Subscribe</button>
        </form>
    </div>
    
    <div class="sidebar-widget">
        <h3>Tags</h3>
        <div class="tags-cloud">
            <a href="#" class="tag">JavaScript</a>
            <a href="#" class="tag">CSS</a>
            <a href="#" class="tag">HTML</a>
            <a href="#" class="tag">React</a>
            <a href="#" class="tag">Node.js</a>
            <a href="#" class="tag">Design</a>
            <a href="#" class="tag">Tutorial</a>
            <a href="#" class="tag">Web Development</a>
        </div>
    </div>
</aside>`,
        cssCode: `.blog-sidebar {
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

.sidebar-widget {
    background: white;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.sidebar-widget h3 {
    color: #333;
    margin-bottom: 1rem;
    border-bottom: 2px solid #007bff;
    padding-bottom: 0.5rem;
}

.author-info {
    text-align: center;
}

.author-avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    margin-bottom: 1rem;
    object-fit: cover;
}

.author-info h4 {
    margin-bottom: 0.5rem;
    color: #333;
}

.author-info p {
    color: #666;
    margin-bottom: 1rem;
    line-height: 1.6;
}

.social-links {
    display: flex;
    justify-content: center;
    gap: 1rem;
}

.social-link {
    color: #007bff;
    text-decoration: none;
    padding: 0.3rem 0.8rem;
    border: 1px solid #007bff;
    border-radius: 15px;
    font-size: 0.9rem;
    transition: all 0.3s ease;
}

.social-link:hover {
    background: #007bff;
    color: white;
}

.categories-list {
    list-style: none;
    padding: 0;
}

.categories-list li {
    margin-bottom: 0.5rem;
}

.categories-list a {
    text-decoration: none;
    color: #333;
    display: flex;
    justify-content: space-between;
    padding: 0.5rem;
    border-radius: 4px;
    transition: background 0.3s ease;
}

.categories-list a:hover {
    background: #f8f9fa;
}

.count {
    color: #666;
    font-size: 0.9rem;
}

.popular-posts {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.popular-post {
    display: flex;
    gap: 1rem;
    align-items: center;
}

.popular-post img {
    width: 60px;
    height: 60px;
    border-radius: 4px;
    object-fit: cover;
}

.popular-post-info h4 {
    margin-bottom: 0.3rem;
    font-size: 0.9rem;
}

.popular-post-info h4 a {
    text-decoration: none;
    color: #333;
    transition: color 0.3s ease;
}

.popular-post-info h4 a:hover {
    color: #007bff;
}

.popular-post-date {
    color: #888;
    font-size: 0.8rem;
}

.newsletter-form {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.newsletter-form input {
    padding: 0.8rem;
    border: 1px solid #ddd;
    border-radius: 4px;
}

.newsletter-form button {
    background: #007bff;
    color: white;
    border: none;
    padding: 0.8rem;
    border-radius: 4px;
    cursor: pointer;
    transition: background 0.3s ease;
}

.newsletter-form button:hover {
    background: #0056b3;
}

.tags-cloud {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.tag {
    text-decoration: none;
    background: #f8f9fa;
    color: #666;
    padding: 0.3rem 0.8rem;
    border-radius: 15px;
    font-size: 0.8rem;
    transition: all 0.3s ease;
}

.tag:hover {
    background: #007bff;
    color: white;
}`,
        jsCode: `// Sidebar functionality
const newsletterForm = document.querySelector('.newsletter-form');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input').value;
    
    // Simulate newsletter signup
    alert(\`Thank you for subscribing with: \${email}\`);
    newsletterForm.reset();
});

// Category filtering from sidebar
const categoryLinks = document.querySelectorAll('.categories-list a');

categoryLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const category = link.dataset.category;
        
        // Trigger the main filter tabs
        const tabBtn = document.querySelector(\`[data-category="\${category}"]\`);
        if (tabBtn) {
            tabBtn.click();
        }
    });
});`,
        instructions: "Create a comprehensive sidebar with author info, categories, popular posts, newsletter signup, and tags. Add interactive functionality for filtering and subscriptions.",
        previewUpdate: { showSidebar: true }
      },
      {
        step: 5,
        title: "Adding Article Detail Page",
        description: "Create a detailed article page with content, comments, and social sharing.",
        concept: "Article Layout & Social Features",
        htmlCode: `<article class="article-detail">
    <header class="article-header">
        <div class="article-meta">
            <span class="article-category">Technology</span>
            <span class="article-date">December 15, 2024</span>
            <span class="article-read-time">5 min read</span>
        </div>
        <h1>The Future of Web Development: Trends to Watch in 2025</h1>
        <div class="article-author">
            <img src="author.jpg" alt="Author" class="author-avatar">
            <div class="author-details">
                <h4>John Doe</h4>
                <p>Full-stack web developer and tech enthusiast</p>
            </div>
        </div>
    </header>
    
    <div class="article-content">
        <p>In the rapidly evolving world of web development, staying ahead of the curve is crucial. As we look towards 2025, several key trends are shaping the future of how we build and interact with web applications.</p>
        
        <h2>1. Artificial Intelligence Integration</h2>
        <p>AI is no longer just a buzzword—it's becoming an integral part of web development. From intelligent code completion to automated testing, AI tools are streamlining the development process.</p>
        
        <blockquote>
            "The integration of AI in web development isn't about replacing developers, but augmenting their capabilities and allowing them to focus on creative problem-solving."
        </blockquote>
        
        <h2>2. Progressive Web Apps (PWAs)</h2>
        <p>PWAs continue to gain traction, offering native app-like experiences directly in the browser. With improved offline capabilities and push notifications, PWAs are bridging the gap between web and mobile applications.</p>
        
        <div class="article-image">
            <img src="pwa-example.jpg" alt="PWA Example">
            <figcaption>Example of a Progressive Web App interface</figcaption>
        </div>
        
        <h2>3. Serverless Architecture</h2>
        <p>Serverless computing is revolutionizing backend development. By abstracting server management, developers can focus on writing code while cloud providers handle scaling and infrastructure.</p>
        
        <h2>Conclusion</h2>
        <p>The future of web development is exciting and full of possibilities. By embracing these trends and continuously learning, developers can create more efficient, accessible, and engaging web experiences.</p>
    </div>
    
    <div class="article-footer">
        <div class="article-tags">
            <span class="tag">Web Development</span>
            <span class="tag">Technology</span>
            <span class="tag">Future Trends</span>
        </div>
        
        <div class="social-share">
            <h4>Share this article:</h4>
            <div class="share-buttons">
                <button class="share-btn twitter">Twitter</button>
                <button class="share-btn facebook">Facebook</button>
                <button class="share-btn linkedin">LinkedIn</button>
            </div>
        </div>
    </div>
</article>

<section class="comments-section">
    <h3>Comments (12)</h3>
    
    <div class="comment-form">
        <h4>Leave a Comment</h4>
        <form id="commentForm">
            <div class="form-group">
                <input type="text" placeholder="Your Name" required>
            </div>
            <div class="form-group">
                <input type="email" placeholder="Your Email" required>
            </div>
            <div class="form-group">
                <textarea placeholder="Your Comment" rows="5" required></textarea>
            </div>
            <button type="submit">Post Comment</button>
        </form>
    </div>
    
    <div class="comments-list">
        <div class="comment">
            <div class="comment-header">
                <img src="user1.jpg" alt="User" class="comment-avatar">
                <div class="comment-info">
                    <h5>Alice Johnson</h5>
                    <span class="comment-date">2 days ago</span>
                </div>
            </div>
            <div class="comment-content">
                <p>Great article! I especially liked the section on PWAs. Do you have any recommendations for learning serverless architecture?</p>
            </div>
            <div class="comment-actions">
                <button class="reply-btn">Reply</button>
                <button class="like-btn">Like (5)</button>
            </div>
        </div>
        
        <div class="comment reply">
            <div class="comment-header">
                <img src="author.jpg" alt="Author" class="comment-avatar">
                <div class="comment-info">
                    <h5>John Doe</h5>
                    <span class="comment-date">1 day ago</span>
                </div>
            </div>
            <div class="comment-content">
                <p>Thanks Alice! For serverless architecture, I recommend starting with AWS Lambda or Vercel Functions. They have great documentation and tutorials.</p>
            </div>
        </div>
    </div>
</section>`,
        cssCode: `.article-detail {
    max-width: 800px;
    margin: 0 auto;
}

.article-header {
    margin-bottom: 3rem;
    text-align: center;
}

.article-meta {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-bottom: 1rem;
}

.article-category {
    background: #007bff;
    color: white;
    padding: 0.3rem 0.8rem;
    border-radius: 15px;
    font-size: 0.8rem;
    font-weight: bold;
}

.article-date, .article-read-time {
    color: #666;
    font-size: 0.9rem;
}

.article-header h1 {
    font-size: 2.5rem;
    margin-bottom: 2rem;
    color: #333;
    line-height: 1.2;
}

.article-author {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    margin-top: 2rem;
}

.article-author .author-avatar {
    width: 60px;
    height: 60px;
    border-radius: 50%;
}

.author-details h4 {
    margin-bottom: 0.3rem;
    color: #333;
}

.author-details p {
    color: #666;
    font-size: 0.9rem;
}

.article-content {
    line-height: 1.8;
    margin-bottom: 3rem;
}

.article-content h2 {
    margin: 2rem 0 1rem 0;
    color: #333;
    font-size: 1.8rem;
}

.article-content p {
    margin-bottom: 1.5rem;
    color: #555;
}

.article-content blockquote {
    border-left: 4px solid #007bff;
    padding-left: 1rem;
    margin: 2rem 0;
    font-style: italic;
    color: #666;
    background: #f8f9fa;
    padding: 1rem;
    border-radius: 0 4px 4px 0;
}

.article-image {
    margin: 2rem 0;
    text-align: center;
}

.article-image img {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.article-image figcaption {
    margin-top: 0.5rem;
    color: #666;
    font-size: 0.9rem;
}

.article-footer {
    border-top: 1px solid #eee;
    padding-top: 2rem;
    margin-bottom: 3rem;
}

.article-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 2rem;
}

.article-tags .tag {
    background: #f8f9fa;
    color: #666;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.9rem;
}

.social-share h4 {
    margin-bottom: 1rem;
    color: #333;
}

.share-buttons {
    display: flex;
    gap: 0.5rem;
}

.share-btn {
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-weight: bold;
    transition: all 0.3s ease;
}

.share-btn.twitter {
    background: #1da1f2;
    color: white;
}

.share-btn.facebook {
    background: #1877f2;
    color: white;
}

.share-btn.linkedin {
    background: #0077b5;
    color: white;
}

.comments-section {
    margin-top: 3rem;
    padding-top: 2rem;
    border-top: 1px solid #eee;
}

.comments-section h3 {
    margin-bottom: 2rem;
    color: #333;
}

.comment-form {
    background: #f8f9fa;
    padding: 2rem;
    border-radius: 8px;
    margin-bottom: 2rem;
}

.comment-form h4 {
    margin-bottom: 1rem;
    color: #333;
}

.form-group {
    margin-bottom: 1rem;
}

.form-group input,
.form-group textarea {
    width: 100%;
    padding: 0.8rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-family: inherit;
}

.comment-form button {
    background: #007bff;
    color: white;
    border: none;
    padding: 0.8rem 2rem;
    border-radius: 4px;
    cursor: pointer;
    font-weight: bold;
    transition: background 0.3s ease;
}

.comment-form button:hover {
    background: #0056b3;
}

.comments-list {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.comment {
    border: 1px solid #eee;
    border-radius: 8px;
    padding: 1.5rem;
}

.comment.reply {
    margin-left: 3rem;
    border-left: 3px solid #007bff;
}

.comment-header {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1rem;
}

.comment-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    object-fit: cover;
}

.comment-info h5 {
    margin-bottom: 0.3rem;
    color: #333;
}

.comment-date {
    color: #666;
    font-size: 0.8rem;
}

.comment-content {
    margin-bottom: 1rem;
}

.comment-content p {
    color: #555;
    line-height: 1.6;
}

.comment-actions {
    display: flex;
    gap: 1rem;
}

.reply-btn, .like-btn {
    background: none;
    border: 1px solid #ddd;
    padding: 0.3rem 0.8rem;
    border-radius: 15px;
    cursor: pointer;
    font-size: 0.8rem;
    transition: all 0.3s ease;
}

.reply-btn:hover, .like-btn:hover {
    background: #f8f9fa;
}

@media (max-width: 768px) {
    .article-header h1 {
        font-size: 2rem;
    }
    
    .article-author {
        flex-direction: column;
        text-align: center;
    }
    
    .comment.reply {
        margin-left: 1rem;
    }
}`,
        jsCode: `// Article detail page functionality
const commentForm = document.getElementById('commentForm');
const shareButtons = document.querySelectorAll('.share-btn');

commentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate comment submission
    alert('Comment submitted successfully!');
    commentForm.reset();
});

// Social sharing functionality
shareButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const platform = btn.classList[1]; // twitter, facebook, linkedin
        const url = window.location.href;
        const title = document.querySelector('.article-header h1').textContent;
        
        let shareUrl = '';
        
        switch(platform) {
            case 'twitter':
                shareUrl = \`https://twitter.com/intent/tweet?url=\${encodeURIComponent(url)}&text=\${encodeURIComponent(title)}\`;
                break;
            case 'facebook':
                shareUrl = \`https://www.facebook.com/sharer/sharer.php?u=\${encodeURIComponent(url)}\`;
                break;
            case 'linkedin':
                shareUrl = \`https://www.linkedin.com/sharing/share-offsite/?url=\${encodeURIComponent(url)}\`;
                break;
        }
        
        window.open(shareUrl, '_blank', 'width=600,height=400');
    });
});

// Like functionality for comments
const likeButtons = document.querySelectorAll('.like-btn');

likeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const currentText = btn.textContent;
        const match = currentText.match(/Like \\((\\d+)\\)/);
        if (match) {
            const count = parseInt(match[1]) + 1;
            btn.textContent = \`Like (\${count})\`;
            btn.style.background = '#e8f5e8';
            btn.disabled = true;
        }
    });
});`,
        instructions: "Create a detailed article page with rich content formatting, social sharing buttons, and a comment system. Add JavaScript for social sharing and comment interactions.",
        previewUpdate: { showArticleDetail: true }
      },
      {
        step: 6,
        title: "Practice Task: Enhance Blog Features",
        description: "Add advanced features like dark mode, search filtering, and content management.",
        concept: "Advanced Blog Features",
        htmlCode: `<!-- Add advanced features -->
<!-- Dark mode toggle, advanced search, reading progress -->
<!-- Article bookmarking, reading list, related articles -->`,
        cssCode: `/* Add styles for advanced features */
/* Dark mode styles, search overlay, reading progress bar */`,
        jsCode: `// Implement advanced features:
// - Dark mode toggle with localStorage
// - Advanced search with filtering
// - Reading progress indicator
// - Article bookmarking system
// - Reading time calculation
// - Infinite scroll for posts
// - Keyboard navigation
// - Print-friendly styles`,
        instructions: "Enhance the blog with advanced features like dark mode, better search, reading progress, and content management. Experiment with user experience improvements.",
        previewUpdate: { showAdvancedBlog: true }
      }
    ]
  },
 {
      id: 4,
      title: 'Restaurant Website',
      description: 'Build a modern restaurant website with menu display, reservations, and online ordering.',
      difficulty: 'Intermediate',
      category: 'Frontend',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Interactive Elements'],
      icon: <Storage />,
      totalSteps: 6,
      steps: [
        {
          step: 1,
          title: "Restaurant Website Foundation",
          description: "Create the basic structure and layout for a restaurant website with header, navigation, and hero section.",
          concept: "Restaurant Layout & Hero Section",
          htmlCode: `<!DOCTYPE html>
  <html lang="en">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Gourmet Bistro - Fine Dining Experience</title>
      <link rel="stylesheet" href="styles.css">
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">
  </head>
  <body>
      <header class="header">
          <nav class="navbar">
              <div class="nav-container">
                  <div class="logo">
                      <h1>Gourmet Bistro</h1>
                  </div>
                  <ul class="nav-menu">
                      <li><a href="#home">Home</a></li>
                      <li><a href="#menu">Menu</a></li>
                      <li><a href="#about">About</a></li>
                      <li><a href="#reservations">Reservations</a></li>
                      <li><a href="#contact">Contact</a></li>
                  </ul>
                  <div class="nav-actions">
                      <button class="order-online-btn">Order Online</button>
                      <div class="cart-icon">
                          <span class="cart-count">0</span>
                      </div>
                  </div>
              </div>
          </nav>
      </header>
  
      <section id="home" class="hero">
          <div class="hero-content">
              <h1 class="hero-title">Experience Culinary Excellence</h1>
              <p class="hero-subtitle">Where passion meets flavor in every dish</p>
              <div class="hero-buttons">
                  <a href="#reservations" class="btn btn-primary">Make Reservation</a>
                  <a href="#menu" class="btn btn-secondary">View Menu</a>
              </div>
          </div>
          <div class="hero-image">
              <img src="restaurant-hero.jpg" alt="Restaurant Interior">
          </div>
      </section>
  </body>
  </html>`,
          cssCode: `:root {
      --primary-color: #e74c3c;
      --secondary-color: #2c3e50;
      --accent-color: #f39c12;
      --text-dark: #2c3e50;
      --text-light: #6c757d;
      --bg-light: #f8f9fa;
      --white: #ffffff;
  }
  
  /* Reset and base styles */
  * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
  }
  
  body {
      font-family: 'Poppins', sans-serif;
      line-height: 1.6;
      color: var(--text-dark);
      overflow-x: hidden;
  }
  
  /* Header Styles */
  .header {
      position: fixed;
      top: 0;
      width: 100%;
      background: var(--white);
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
      z-index: 1000;
      transition: all 0.3s ease;
  }
  
  .navbar {
      padding: 1rem 0;
  }
  
  .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
  }
  
  .logo h1 {
      font-family: 'Playfair Display', serif;
      font-size: 1.8rem;
      color: var(--primary-color);
  }
  
  .nav-menu {
      display: flex;
      list-style: none;
      gap: 2rem;
  }
  
  .nav-menu a {
      text-decoration: none;
      color: var(--text-dark);
      font-weight: 500;
      transition: color 0.3s ease;
      position: relative;
  }
  
  .nav-menu a:hover {
      color: var(--primary-color);
  }
  
  .nav-menu a::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 0;
      width: 0;
      height: 2px;
      background: var(--primary-color);
      transition: width 0.3s ease;
  }
  
  .nav-menu a:hover::after {
      width: 100%;
  }
  
  .nav-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
  }
  
  .order-online-btn {
      background: var(--primary-color);
      color: var(--white);
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.3s ease;
  }
  
  .order-online-btn:hover {
      background: #c0392b;
      transform: translateY(-2px);
  }
  
  .cart-icon {
      position: relative;
      cursor: pointer;
      font-size: 1.5rem;
  }
  
  .cart-count {
      position: absolute;
      top: -8px;
      right: -8px;
      background: var(--primary-color);
      color: var(--white);
      border-radius: 50%;
      padding: 2px 6px;
      font-size: 0.8rem;
      min-width: 18px;
      text-align: center;
  }
  
  /* Hero Section */
  .hero {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      padding: 100px 2rem 0;
      position: relative;
      overflow: hidden;
  }
  
  .hero::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.3);
  }
  
  .hero-content,
  .hero-image {
      flex: 1;
      z-index: 2;
  }
  
  .hero-content {
      color: var(--white);
      padding-right: 2rem;
  }
  
  .hero-title {
      font-family: 'Playfair Display', serif;
      font-size: 4rem;
      margin-bottom: 1rem;
      line-height: 1.1;
  }
  
  .hero-subtitle {
      font-size: 1.3rem;
      margin-bottom: 2rem;
      opacity: 0.9;
  }
  
  .hero-buttons {
      display: flex;
      gap: 1rem;
  }
  
  .btn {
      padding: 1rem 2rem;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s ease;
      display: inline-block;
      text-align: center;
  }
  
  .btn-primary {
      background: var(--primary-color);
      color: var(--white);
  }
  
  .btn-primary:hover {
      background: #c0392b;
      transform: translateY(-3px);
      box-shadow: 0 10px 20px rgba(231, 76, 60, 0.3);
  }
  
  .btn-secondary {
      background: transparent;
      color: var(--white);
      border: 2px solid var(--white);
  }
  
  .btn-secondary:hover {
      background: var(--white);
      color: var(--text-dark);
  }
  
  .hero-image img {
      width: 100%;
      height: 500px;
      object-fit: cover;
      border-radius: 10px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.3);
  }
  
  /* Responsive Design */
  @media (max-width: 768px) {
      .nav-container {
          flex-direction: column;
          gap: 1rem;
      }
      
      .nav-menu {
          gap: 1rem;
      }
      
      .hero {
          flex-direction: column;
          text-align: center;
          padding-top: 120px;
      }
      
      .hero-content {
          padding-right: 0;
          margin-bottom: 2rem;
      }
      
      .hero-title {
          font-size: 2.5rem;
      }
      
      .hero-buttons {
          justify-content: center;
      }
      
      .hero-image img {
          height: 300px;
      }
  }`,
          jsCode: `// Header scroll effect
  window.addEventListener('scroll', () => {
      const header = document.querySelector('.header');
      if (window.scrollY > 100) {
          header.style.background = 'rgba(255, 255, 255, 0.95)';
          header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
      } else {
          header.style.background = 'var(--white)';
          header.style.boxShadow = 'none';
      }
  });
  
  // Smooth scrolling for navigation
  document.querySelectorAll('.nav-menu a').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
          e.preventDefault();
          const targetId = this.getAttribute('href');
          const targetSection = document.querySelector(targetId);
          targetSection.scrollIntoView({ behavior: 'smooth' });
      });
  });
  
  // Order online button
  document.querySelector('.order-online-btn').addEventListener('click', () => {
      alert('Redirecting to online ordering system...');
  });`,
          instructions: "Create the restaurant website foundation with header navigation, hero section, and responsive design. Add smooth scrolling and header scroll effects.",
          previewUpdate: { showRestaurantFoundation: true }
        },
        {
          step: 2,
          title: "Menu Display Section",
          description: "Create an interactive menu display with categories, pricing, and add-to-cart functionality.",
          concept: "Menu Layout & Interactive Elements",
          htmlCode: `<section id="menu" class="menu-section">
      <div class="container">
          <h2 class="section-title">Our Menu</h2>
          <p class="section-subtitle">Discover our carefully crafted dishes made with the finest ingredients</p>
          
          <div class="menu-categories">
              <button class="category-btn active" data-category="all">All</button>
              <button class="category-btn" data-category="appetizers">Appetizers</button>
              <button class="category-btn" data-category="mains">Main Courses</button>
              <button class="category-btn" data-category="desserts">Desserts</button>
              <button class="category-btn" data-category="beverages">Beverages</button>
          </div>
          
          <div class="menu-grid" id="menuGrid">
              <!-- Appetizers -->
              <div class="menu-item" data-category="appetizers">
                  <div class="menu-item-image">
                      <img src="appetizer1.jpg" alt="Truffle Arancini">
                  </div>
                  <div class="menu-item-content">
                      <h3>Truffle Arancini</h3>
                      <p>Crispy risotto balls with black truffle and parmesan</p>
                      <div class="menu-item-footer">
                          <span class="price">$18</span>
                          <button class="add-to-cart-btn" data-item="Truffle Arancini" data-price="18">Add to Cart</button>
                      </div>
                  </div>
              </div>
              
              <div class="menu-item" data-category="appetizers">
                  <div class="menu-item-image">
                      <img src="appetizer2.jpg" alt="Seared Scallops">
                  </div>
                  <div class="menu-item-content">
                      <h3>Seared Scallops</h3>
                      <p>Diver scallops with cauliflower purée and caviar</p>
                      <div class="menu-item-footer">
                          <span class="price">$24</span>
                          <button class="add-to-cart-btn" data-item="Seared Scallops" data-price="24">Add to Cart</button>
                      </div>
                  </div>
              </div>
              
              <!-- Main Courses -->
              <div class="menu-item" data-category="mains">
                  <div class="menu-item-image">
                      <img src="main1.jpg" alt="Wagyu Beef Tenderloin">
                  </div>
                  <div class="menu-item-content">
                      <h3>Wagyu Beef Tenderloin</h3>
                      <p>Premium A5 wagyu with roasted vegetables and red wine jus</p>
                      <div class="menu-item-footer">
                          <span class="price">$85</span>
                          <button class="add-to-cart-btn" data-item="Wagyu Beef Tenderloin" data-price="85">Add to Cart</button>
                      </div>
                  </div>
              </div>
              
              <div class="menu-item" data-category="mains">
                  <div class="menu-item-image">
                      <img src="main2.jpg" alt="Pan-Seared Salmon">
                  </div>
                  <div class="menu-item-content">
                      <h3>Pan-Seared Salmon</h3>
                      <p>Atlantic salmon with herb crust and lemon butter sauce</p>
                      <div class="menu-item-footer">
                          <span class="price">$32</span>
                          <button class="add-to-cart-btn" data-item="Pan-Seared Salmon" data-price="32">Add to Cart</button>
                      </div>
                  </div>
              </div>
              
              <!-- Desserts -->
              <div class="menu-item" data-category="desserts">
                  <div class="menu-item-image">
                      <img src="dessert1.jpg" alt="Chocolate Soufflé">
                  </div>
                  <div class="menu-item-content">
                      <h3>Chocolate Soufflé</h3>
                      <p>Warm dark chocolate soufflé with vanilla ice cream</p>
                      <div class="menu-item-footer">
                          <span class="price">$14</span>
                          <button class="add-to-cart-btn" data-item="Chocolate Soufflé" data-price="14">Add to Cart</button>
                      </div>
                  </div>
              </div>
              
              <!-- Beverages -->
              <div class="menu-item" data-category="beverages">
                  <div class="menu-item-image">
                      <img src="beverage1.jpg" alt="Craft Cocktail">
                  </div>
                  <div class="menu-item-content">
                      <h3>Signature Cocktail</h3>
                      <p>House-made craft cocktail with premium spirits</p>
                      <div class="menu-item-footer">
                          <span class="price">$16</span>
                          <button class="add-to-cart-btn" data-item="Signature Cocktail" data-price="16">Add to Cart</button>
                      </div>
                  </div>
              </div>
          </div>
      </div>
  </section>`,
          cssCode: `.menu-section {
      padding: 100px 0;
      background: var(--bg-light);
  }
  
  .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
  }
  
  .section-title {
      font-family: 'Playfair Display', serif;
      font-size: 3rem;
      text-align: center;
      margin-bottom: 1rem;
      color: var(--text-dark);
  }
  
  .section-subtitle {
      text-align: center;
      font-size: 1.1rem;
      color: var(--text-light);
      margin-bottom: 3rem;
  }
  
  .menu-categories {
      display: flex;
      justify-content: center;
      gap: 1rem;
      margin-bottom: 3rem;
      flex-wrap: wrap;
  }
  
  .category-btn {
      background: var(--white);
      border: 2px solid #e9ecef;
      padding: 0.8rem 1.5rem;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.3s ease;
  }
  
  .category-btn:hover,
  .category-btn.active {
      background: var(--primary-color);
      color: var(--white);
      border-color: var(--primary-color);
  }
  
  .menu-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 2rem;
  }
  
  .menu-item {
      background: var(--white);
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  
  .menu-item:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 35px rgba(0,0,0,0.15);
  }
  
  .menu-item-image {
      height: 200px;
      overflow: hidden;
  }
  
  .menu-item-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
  }
  
  .menu-item:hover .menu-item-image img {
      transform: scale(1.1);
  }
  
  .menu-item-content {
      padding: 1.5rem;
  }
  
  .menu-item-content h3 {
      font-family: 'Playfair Display', serif;
      font-size: 1.3rem;
      margin-bottom: 0.5rem;
      color: var(--text-dark);
  }
  
  .menu-item-content p {
      color: var(--text-light);
      margin-bottom: 1rem;
      line-height: 1.5;
  }
  
  .menu-item-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
  }
  
  .price {
      font-size: 1.2rem;
      font-weight: 600;
      color: var(--primary-color);
  }
  
  .add-to-cart-btn {
      background: var(--primary-color);
      color: var(--white);
      border: none;
      padding: 0.6rem 1.2rem;
      border-radius: 20px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.3s ease;
  }
  
  .add-to-cart-btn:hover {
      background: #c0392b;
      transform: translateY(-2px);
  }
  
  @media (max-width: 768px) {
      .menu-categories {
          gap: 0.5rem;
      }
      
      .category-btn {
          padding: 0.6rem 1rem;
          font-size: 0.9rem;
      }
      
      .menu-grid {
          grid-template-columns: 1fr;
          gap: 1.5rem;
      }
      
      .section-title {
          font-size: 2.2rem;
      }
  }`,
          jsCode: `// Menu filtering functionality
  const categoryButtons = document.querySelectorAll('.category-btn');
  const menuItems = document.querySelectorAll('.menu-item');
  const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
  const cartCountElement = document.querySelector('.cart-count');
  
  let cartCount = 0;
  
  categoryButtons.forEach(btn => {
      btn.addEventListener('click', () => {
          // Remove active class from all buttons
          categoryButtons.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          
          const category = btn.dataset.category;
          
          menuItems.forEach(item => {
              if (category === 'all' || item.dataset.category === category) {
                  item.style.display = 'block';
                  setTimeout(() => {
                      item.style.opacity = '1';
                      item.style.transform = 'translateY(0)';
                  }, 100);
              } else {
                  item.style.opacity = '0';
                  item.style.transform = 'translateY(20px)';
                  setTimeout(() => {
                      item.style.display = 'none';
                  }, 300);
              }
          });
      });
  });
  
  // Add to cart functionality
  addToCartButtons.forEach(btn => {
      btn.addEventListener('click', () => {
          const itemName = btn.dataset.item;
          const itemPrice = btn.dataset.price;
          
          cartCount++;
          cartCountElement.textContent = cartCount;
          
          // Visual feedback
          btn.textContent = 'Added!';
          btn.style.background = '#28a745';
          
          setTimeout(() => {
              btn.textContent = 'Add to Cart';
              btn.style.background = 'var(--primary-color)';
          }, 1500);
          
          // You could store cart items in localStorage or send to server
          console.log(\`Added to cart: \${itemName} - $\${itemPrice}\`);
      });
  });
  
  // Initialize menu items with fade-in effect
  menuItems.forEach((item, index) => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(20px)';
      item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      
      setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateY(0)';
      }, index * 100);
  });`,
          instructions: "Create an interactive menu display with category filtering and add-to-cart functionality. Add smooth transitions and visual feedback for user interactions.",
          previewUpdate: { showMenuDisplay: true }
        },
        {
          step: 3,
          title: "About & Story Section",
          description: "Create an engaging about section with the restaurant's story, chef profiles, and ambiance showcase.",
          concept: "Storytelling & Chef Profiles",
          htmlCode: `<section id="about" class="about-section">
      <div class="container">
          <div class="about-grid">
              <div class="about-content">
                  <h2 class="section-title">Our Story</h2>
                  <p class="about-text">
                      Founded in 2015, Gourmet Bistro has been serving exceptional cuisine that celebrates 
                      the art of fine dining. Our passion for culinary excellence drives everything we do, 
                      from sourcing the finest ingredients to creating unforgettable dining experiences.
                  </p>
                  <p class="about-text">
                      Every dish tells a story of tradition, innovation, and uncompromising quality. 
                      Our chefs combine classical techniques with modern creativity to deliver meals 
                      that delight both the palate and the soul.
                  </p>
                  
                  <div class="about-stats">
                      <div class="stat">
                          <div class="stat-number">8</div>
                          <div class="stat-label">Years of Excellence</div>
                      </div>
                      <div class="stat">
                          <div class="stat-number">50+</div>
                          <div class="stat-label">Signature Dishes</div>
                      </div>
                      <div class="stat">
                          <div class="stat-number">15,000+</div>
                          <div class="stat-label">Happy Guests</div>
                      </div>
                  </div>
              </div>
              
              <div class="about-image">
                  <img src="restaurant-interior.jpg" alt="Restaurant Interior">
              </div>
          </div>
          
          <div class="chef-profiles">
              <h2 class="section-title text-center">Meet Our Chefs</h2>
              
              <div class="chefs-grid">
                  <div class="chef-card">
                      <div class="chef-image">
                          <img src="chef1.jpg" alt="Chef Marco">
                      </div>
                      <div class="chef-info">
                          <h3>Chef Marco Rossi</h3>
                          <p class="chef-title">Executive Chef</p>
                          <p class="chef-bio">
                              With over 20 years of experience in Italian and French cuisine, 
                              Chef Marco brings passion and expertise to every dish.
                          </p>
                          <div class="chef-social">
                              <a href="#" class="social-link">Instagram</a>
                              <a href="#" class="social-link">Twitter</a>
                          </div>
                      </div>
                  </div>
                  
                  <div class="chef-card">
                      <div class="chef-image">
                          <img src="chef2.jpg" alt="Chef Sarah">
                      </div>
                      <div class="chef-info">
                          <h3>Chef Sarah Chen</h3>
                          <p class="chef-title">Pastry Chef</p>
                          <p class="chef-bio">
                              Specializing in artisanal desserts and pastries, Chef Sarah creates 
                              sweet masterpieces that complement our savory dishes perfectly.
                          </p>
                          <div class="chef-social">
                              <a href="#" class="social-link">Instagram</a>
                              <a href="#" class="social-link">Facebook</a>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
          
          <div class="ambiance-showcase">
              <h2 class="section-title text-center">Experience Our Ambiance</h2>
              <div class="ambiance-gallery">
                  <div class="gallery-item">
                      <img src="ambiance1.jpg" alt="Dining Room">
                      <div class="gallery-overlay">
                          <h4>Main Dining Room</h4>
                          <p>Elegant and intimate setting for special occasions</p>
                      </div>
                  </div>
                  <div class="gallery-item">
                      <img src="ambiance2.jpg" alt="Bar Area">
                      <div class="gallery-overlay">
                          <h4>Craft Cocktail Bar</h4>
                          <p>Relax with our curated selection of premium beverages</p>
                      </div>
                  </div>
                  <div class="gallery-item">
                      <img src="ambiance3.jpg" alt="Private Dining">
                      <div class="gallery-overlay">
                          <h4>Private Dining</h4>
                          <p>Exclusive space for intimate gatherings and celebrations</p>
                      </div>
                  </div>
              </div>
          </div>
      </div>
  </section>`,
          cssCode: `.about-section {
      padding: 100px 0;
      background: var(--white);
  }
  
  .about-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      margin-bottom: 5rem;
      align-items: center;
  }
  
  .about-content h2 {
      margin-bottom: 2rem;
  }
  
  .about-text {
      font-size: 1.1rem;
      line-height: 1.8;
      color: var(--text-light);
      margin-bottom: 1.5rem;
  }
  
  .about-stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
      margin-top: 3rem;
  }
  
  .about-stats .stat {
      text-align: center;
      padding: 2rem;
      background: var(--bg-light);
      border-radius: 8px;
  }
  
  .about-stats .stat-number {
      font-size: 2.5rem;
      font-weight: 700;
      color: var(--primary-color);
      display: block;
      margin-bottom: 0.5rem;
  }
  
  .about-stats .stat-label {
      color: var(--text-light);
      font-size: 0.9rem;
      font-weight: 500;
  }
  
  .about-image img {
      width: 100%;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  }
  
  .chef-profiles {
      margin-bottom: 5rem;
  }
  
  .chefs-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-top: 3rem;
  }
  
  .chef-card {
      background: var(--white);
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      transition: transform 0.3s ease;
  }
  
  .chef-card:hover {
      transform: translateY(-5px);
  }
  
  .chef-image {
      height: 250px;
      overflow: hidden;
  }
  
  .chef-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
  }
  
  .chef-card:hover .chef-image img {
      transform: scale(1.05);
  }
  
  .chef-info {
      padding: 1.5rem;
  }
  
  .chef-info h3 {
      font-family: 'Playfair Display', serif;
      font-size: 1.4rem;
      margin-bottom: 0.5rem;
      color: var(--text-dark);
  }
  
  .chef-title {
      color: var(--primary-color);
      font-weight: 600;
      margin-bottom: 1rem;
  }
  
  .chef-bio {
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 1.5rem;
  }
  
  .chef-social {
      display: flex;
      gap: 1rem;
  }
  
  .social-link {
      color: var(--primary-color);
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s ease;
  }
  
  .social-link:hover {
      color: #c0392b;
  }
  
  .ambiance-showcase {
      margin-bottom: 3rem;
  }
  
  .text-center {
      text-align: center;
  }
  
  .ambiance-gallery {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-top: 3rem;
  }
  
  .gallery-item {
      position: relative;
      height: 250px;
      border-radius: 12px;
      overflow: hidden;
      cursor: pointer;
  }
  
  .gallery-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
  }
  
  .gallery-item:hover img {
      transform: scale(1.1);
  }
  
  .gallery-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
      padding: 2rem 1.5rem 1.5rem;
      color: var(--white);
  }
  
  .gallery-overlay h4 {
      font-family: 'Playfair Display', serif;
      font-size: 1.3rem;
      margin-bottom: 0.5rem;
  }
  
  .gallery-overlay p {
      opacity: 0.9;
      line-height: 1.5;
  }
  
  @media (max-width: 768px) {
      .about-grid {
          grid-template-columns: 1fr;
          gap: 2rem;
      }
      
      .about-stats {
          grid-template-columns: 1fr;
          gap: 1rem;
      }
      
      .chefs-grid,
      .ambiance-gallery {
          grid-template-columns: 1fr;
          gap: 1.5rem;
      }
  }`,
          jsCode: `// About section animations
  const observerOptions = {
      threshold: 0.3,
      rootMargin: '0px 0px -50px 0px'
  };
  
  const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.classList.add('animate-in');
          }
      });
  }, observerOptions);
  
  // Observe sections for animation
  document.querySelectorAll('.about-content, .chef-card, .gallery-item').forEach(el => {
      sectionObserver.observe(el);
  });
  
  // Stats counter animation
  function animateStats() {
      const stats = document.querySelectorAll('.about-stats .stat-number');
      
      stats.forEach(stat => {
          const target = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
          let current = 0;
          const increment = target / 50;
          const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                  current = target;
                  clearInterval(timer);
              }
              stat.textContent = Math.floor(current).toLocaleString();
          }, 50);
      });
  }
  
  // Trigger stats animation when about section is visible
  const aboutSection = document.querySelector('.about-section');
  const aboutObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              animateStats();
              aboutObserver.unobserve(entry.target);
          }
      });
  }, { threshold: 0.5 });
  
  aboutObserver.observe(aboutSection);
  
  // Gallery lightbox effect (simple)
  document.querySelectorAll('.gallery-item').forEach(item => {
      item.addEventListener('click', () => {
          const img = item.querySelector('img');
          const overlay = item.querySelector('.gallery-overlay h4').textContent;
          
          // Simple lightbox effect
          const lightbox = document.createElement('div');
          lightbox.style.cssText = \`
              position: fixed;
              top: 0;
              left: 0;
              width: 100%;
              height: 100%;
              background: rgba(0,0,0,0.8);
              display: flex;
              align-items: center;
              justify-content: center;
              z-index: 10000;
              cursor: pointer;
          \`;
          
          const lightboxImg = document.createElement('img');
          lightboxImg.src = img.src;
          lightboxImg.style.cssText = \`
              max-width: 90%;
              max-height: 90%;
              border-radius: 8px;
              box-shadow: 0 10px 40px rgba(0,0,0,0.5);
          \`;
          
          lightbox.appendChild(lightboxImg);
          document.body.appendChild(lightbox);
          
          lightbox.addEventListener('click', () => {
              document.body.removeChild(lightbox);
          });
      });
  });`,
          instructions: "Create an engaging about section with restaurant story, chef profiles, and ambiance gallery. Add scroll animations and interactive lightbox for gallery images.",
          previewUpdate: { showAboutSection: true }
        },
        {
          step: 4,
          title: "Reservation System",
          description: "Build an interactive reservation system with date/time selection and form validation.",
          concept: "Form Validation & Date/Time Selection",
          htmlCode: `<section id="reservations" class="reservations-section">
      <div class="container">
          <h2 class="section-title">Make a Reservation</h2>
          <p class="section-subtitle">Book your table for an unforgettable dining experience</p>
          
          <div class="reservation-container">
              <div class="reservation-form-container">
                  <form id="reservationForm" class="reservation-form">
                      <div class="form-row">
                          <div class="form-group">
                              <label for="name">Full Name</label>
                              <input type="text" id="name" name="name" required>
                          </div>
                          <div class="form-group">
                              <label for="email">Email</label>
                              <input type="email" id="email" name="email" required>
                          </div>
                      </div>
                      
                      <div class="form-row">
                          <div class="form-group">
                              <label for="phone">Phone Number</label>
                              <input type="tel" id="phone" name="phone" required>
                          </div>
                          <div class="form-group">
                              <label for="guests">Number of Guests</label>
                              <select id="guests" name="guests" required>
                                  <option value="">Select guests</option>
                                  <option value="1">1 Guest</option>
                                  <option value="2">2 Guests</option>
                                  <option value="3">3 Guests</option>
                                  <option value="4">4 Guests</option>
                                  <option value="5">5 Guests</option>
                                  <option value="6">6+ Guests</option>
                              </select>
                          </div>
                      </div>
                      
                      <div class="form-row">
                          <div class="form-group">
                              <label for="date">Preferred Date</label>
                              <input type="date" id="date" name="date" required>
                          </div>
                          <div class="form-group">
                              <label for="time">Preferred Time</label>
                              <select id="time" name="time" required>
                                  <option value="">Select time</option>
                                  <option value="17:00">5:00 PM</option>
                                  <option value="17:30">5:30 PM</option>
                                  <option value="18:00">6:00 PM</option>
                                  <option value="18:30">6:30 PM</option>
                                  <option value="19:00">7:00 PM</option>
                                  <option value="19:30">7:30 PM</option>
                                  <option value="20:00">8:00 PM</option>
                                  <option value="20:30">8:30 PM</option>
                                  <option value="21:00">9:00 PM</option>
                              </select>
                          </div>
                      </div>
                      
                      <div class="form-group">
                          <label for="specialRequests">Special Requests</label>
                          <textarea id="specialRequests" name="specialRequests" rows="4" placeholder="Dietary restrictions, special occasions, etc."></textarea>
                      </div>
                      
                      <button type="submit" class="reservation-btn">Make Reservation</button>
                  </form>
              </div>
              
              <div class="reservation-info">
                  <div class="info-card">
                      <h3>Reservation Information</h3>
                      <div class="info-item">
                          <div class="info-icon">🕒</div>
                          <div class="info-content">
                              <h4>Opening Hours</h4>
                              <p>Tuesday - Saturday: 5:00 PM - 11:00 PM</p>
                              <p>Sunday - Monday: Closed</p>
                          </div>
                      </div>
                      
                      <div class="info-item">
                          <div class="info-icon">📞</div>
                          <div class="info-content">
                              <h4>Contact Us</h4>
                              <p>Phone: (555) 123-4567</p>
                              <p>Email: reservations@gourmetbistro.com</p>
                          </div>
                      </div>
                      
                      <div class="info-item">
                          <div class="info-icon">🚫</div>
                          <div class="info-content">
                              <h4>Cancellation Policy</h4>
                              <p>Free cancellation up to 24 hours before reservation</p>
                          </div>
                      </div>
                  </div>
                  
                  <div class="popular-times">
                      <h3>Popular Reservation Times</h3>
                      <div class="time-slots">
                          <button class="time-slot" data-time="19:00">7:00 PM</button>
                          <button class="time-slot" data-time="19:30">7:30 PM</button>
                          <button class="time-slot" data-time="20:00">8:00 PM</button>
                          <button class="time-slot" data-time="20:30">8:30 PM</button>
                      </div>
                  </div>
              </div>
          </div>
      </div>
  </section>`,
          cssCode: `.reservations-section {
      padding: 100px 0;
      background: var(--bg-light);
  }
  
  .reservation-container {
      display: grid;
      grid-template-columns: 1fr 400px;
      gap: 3rem;
      margin-top: 3rem;
  }
  
  .reservation-form-container {
      background: var(--white);
      padding: 2.5rem;
      border-radius: 12px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  }
  
  .reservation-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
  }
  
  .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
  }
  
  .form-group {
      display: flex;
      flex-direction: column;
  }
  
  .form-group label {
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: var(--text-dark);
  }
  
  .form-group input,
  .form-group select,
  .form-group textarea {
      padding: 0.8rem;
      border: 2px solid #e9ecef;
      border-radius: 6px;
      font-family: inherit;
      font-size: 1rem;
      transition: border-color 0.3s ease;
  }
  
  .form-group input:focus,
  .form-group select:focus,
  .form-group textarea:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
  }
  
  .form-group textarea {
      resize: vertical;
      min-height: 100px;
  }
  
  .reservation-btn {
      background: var(--primary-color);
      color: var(--white);
      border: none;
      padding: 1rem 2rem;
      border-radius: 8px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      margin-top: 1rem;
  }
  
  .reservation-btn:hover {
      background: #c0392b;
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(231, 76, 60, 0.3);
  }
  
  .reservation-info {
      display: flex;
      flex-direction: column;
      gap: 2rem;
  }
  
  .info-card {
      background: var(--white);
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  }
  
  .info-card h3 {
      margin-bottom: 1.5rem;
      color: var(--text-dark);
  }
  
  .info-item {
      display: flex;
      gap: 1rem;
      margin-bottom: 1.5rem;
      align-items: flex-start;
  }
  
  .info-item:last-child {
      margin-bottom: 0;
  }
  
  .info-icon {
      font-size: 1.5rem;
      flex-shrink: 0;
  }
  
  .info-content h4 {
      font-size: 1rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: var(--text-dark);
  }
  
  .info-content p {
      color: var(--text-light);
      line-height: 1.5;
      margin: 0;
  }
  
  .popular-times {
      background: var(--white);
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  }
  
  .popular-times h3 {
      margin-bottom: 1.5rem;
      color: var(--text-dark);
  }
  
  .time-slots {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.5rem;
  }
  
  .time-slot {
      background: var(--bg-light);
      border: 2px solid #e9ecef;
      padding: 0.8rem;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.3s ease;
      text-align: center;
  }
  
  .time-slot:hover {
      background: var(--primary-color);
      color: var(--white);
      border-color: var(--primary-color);
  }
  
  .popular-times {
      margin-top: 2rem;
  }
  
  @media (max-width: 768px) {
      .reservation-container {
          grid-template-columns: 1fr;
          gap: 2rem;
      }
      
      .form-row {
          grid-template-columns: 1fr;
          gap: 1rem;
      }
      
      .time-slots {
          grid-template-columns: 1fr;
      }
  }`,
          jsCode: `// Reservation form functionality
  const reservationForm = document.getElementById('reservationForm');
  const timeSelect = document.getElementById('time');
  const dateInput = document.getElementById('date');
  const timeSlots = document.querySelectorAll('.time-slot');
  
  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
  
  // Handle popular time slot selection
  timeSlots.forEach(slot => {
      slot.addEventListener('click', () => {
          const selectedTime = slot.dataset.time;
          timeSelect.value = selectedTime;
          
          // Visual feedback
          timeSlots.forEach(s => s.classList.remove('selected'));
          slot.classList.add('selected');
      });
  });
  
  // Form validation and submission
  reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const formData = new FormData(reservationForm);
      const reservationData = Object.fromEntries(formData);
      
      // Basic validation
      if (!validateReservation(reservationData)) {
          return;
      }
      
      // Show success message
      showSuccessMessage(reservationData);
      
      // Reset form
      reservationForm.reset();
  });
  
  function validateReservation(data) {
      const errors = [];
      
      if (!data.name.trim()) errors.push('Name is required');
      if (!data.email.trim()) errors.push('Email is required');
      if (!data.phone.trim()) errors.push('Phone number is required');
      if (!data.guests) errors.push('Number of guests is required');
      if (!data.date) errors.push('Date is required');
      if (!data.time) errors.push('Time is required');
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (data.email && !emailRegex.test(data.email)) {
          errors.push('Please enter a valid email address');
      }
      
      // Phone validation
      const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
      if (data.phone && !phoneRegex.test(data.phone.replace(/[\s\-\(\)]/g, ''))) {
          errors.push('Please enter a valid phone number');
      }
      
      // Date validation (not in the past)
      if (data.date && new Date(data.date) < new Date()) {
          errors.push('Please select a future date');
      }
      
      if (errors.length > 0) {
          alert('Please fix the following errors:\\n' + errors.join('\\n'));
          return false;
      }
      
      return true;
  }
  
  function showSuccessMessage(data) {
      const successMessage = document.createElement('div');
      successMessage.style.cssText = \`
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: var(--white);
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          z-index: 10000;
          text-align: center;
          max-width: 400px;
      \`;
      
      successMessage.innerHTML = \`
          <h3 style="color: #28a745; margin-bottom: 1rem;">Reservation Confirmed!</h3>
          <p style="margin-bottom: 1rem;">Thank you \${data.name}!</p>
          <p>Your reservation for \${data.guests} guests on \${new Date(data.date).toLocaleDateString()} at \${data.time} has been confirmed.</p>
          <button onclick="this.parentElement.remove()" style="margin-top: 1rem; padding: 0.5rem 1rem; background: var(--primary-color); color: white; border: none; border-radius: 6px; cursor: pointer;">Close</button>
      \`;
      
      document.body.appendChild(successMessage);
  }
  
  // Disable past times for today
  dateInput.addEventListener('change', () => {
      const selectedDate = new Date(dateInput.value);
      const today = new Date();
      
      if (selectedDate.toDateString() === today.toDateString()) {
          const currentHour = today.getHours();
          const currentMinute = today.getMinutes();
          
          // Filter time options
          const timeOptions = timeSelect.querySelectorAll('option');
          timeOptions.forEach(option => {
              if (option.value) {
                  const [hours, minutes] = option.value.split(':').map(Number);
                  if (hours < currentHour || (hours === currentHour && minutes <= currentMinute)) {
                      option.disabled = true;
                  } else {
                      option.disabled = false;
                  }
              }
          });
      } else {
          // Enable all times for future dates
          const timeOptions = timeSelect.querySelectorAll('option');
          timeOptions.forEach(option => option.disabled = false);
      }
  });`,
          instructions: "Create an interactive reservation system with form validation, date/time selection, and popular time slot buttons. Add proper form validation and success feedback.",
          previewUpdate: { showReservationSystem: true }
        },
        {
          step: 5,
          title: "Contact & Location Section",
          description: "Add contact information, location details, and an interactive map.",
          concept: "Contact Forms & Location Display",
          htmlCode: `<section id="contact" class="contact-section">
      <div class="container">
          <h2 class="section-title">Visit Us</h2>
          <p class="section-subtitle">Get in touch and experience fine dining at its best</p>
          
          <div class="contact-container">
              <div class="contact-info">
                  <div class="info-section">
                      <h3>📍 Location</h3>
                      <address>
                          123 Culinary Street<br>
                          Gourmet District<br>
                          New York, NY 10001
                      </address>
                  </div>
                  
                  <div class="info-section">
                      <h3>🕒 Hours</h3>
                      <div class="hours-list">
                          <div class="hours-item">
                              <span class="day">Tuesday - Thursday</span>
                              <span class="time">5:00 PM - 10:00 PM</span>
                          </div>
                          <div class="hours-item">
                              <span class="day">Friday - Saturday</span>
                              <span class="time">5:00 PM - 11:00 PM</span>
                          </div>
                          <div class="hours-item">
                              <span class="day">Sunday - Monday</span>
                              <span class="time">Closed</span>
                          </div>
                      </div>
                  </div>
                  
                  <div class="info-section">
                      <h3>📞 Contact</h3>
                      <p><strong>Phone:</strong> (555) 123-4567</p>
                      <p><strong>Email:</strong> info@gourmetbistro.com</p>
                      <p><strong>Reservations:</strong> (555) 123-4568</p>
                  </div>
                  
                  <div class="info-section">
                      <h3>🚇 Getting Here</h3>
                      <p><strong>Subway:</strong> Culinary Station (Lines A, B, C)</p>
                      <p><strong>Bus:</strong> Routes 15, 22, 45</p>
                      <p><strong>Parking:</strong> Valet available</p>
                  </div>
              </div>
              
              <div class="contact-form-container">
                  <h3>Send us a Message</h3>
                  <form id="contactForm" class="contact-form">
                      <div class="form-row">
                          <div class="form-group">
                              <label for="contactName">Name</label>
                              <input type="text" id="contactName" name="name" required>
                          </div>
                          <div class="form-group">
                              <label for="contactEmail">Email</label>
                              <input type="email" id="contactEmail" name="email" required>
                          </div>
                      </div>
                      
                      <div class="form-group">
                          <label for="contactSubject">Subject</label>
                          <select id="contactSubject" name="subject" required>
                              <option value="">Select a subject</option>
                              <option value="reservation">Reservation Inquiry</option>
                              <option value="private-event">Private Events</option>
                              <option value="catering">Catering Services</option>
                              <option value="feedback">Feedback</option>
                              <option value="other">Other</option>
                          </select>
                      </div>
                      
                      <div class="form-group">
                          <label for="contactMessage">Message</label>
                          <textarea id="contactMessage" name="message" rows="5" required placeholder="Tell us how we can help you..."></textarea>
                      </div>
                      
                      <button type="submit" class="contact-btn">Send Message</button>
                  </form>
              </div>
          </div>
          
          <!-- Interactive Map Placeholder -->
          <div class="map-section">
              <h3>Find Us</h3>
              <div class="map-container">
                  <div class="map-placeholder">
                      <div class="map-marker">📍</div>
                      <p>Interactive Map</p>
                      <small>123 Culinary Street, New York, NY 10001</small>
                  </div>
              </div>
          </div>
      </div>
  </section>`,
          cssCode: `.contact-section {
      padding: 100px 0;
      background: var(--white);
  }
  
  .contact-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      margin-top: 3rem;
  }
  
  .contact-info {
      display: flex;
      flex-direction: column;
      gap: 2rem;
  }
  
  .info-section {
      background: var(--bg-light);
      padding: 1.5rem;
      border-radius: 8px;
      border-left: 4px solid var(--primary-color);
  }
  
  .info-section h3 {
      color: var(--primary-color);
      margin-bottom: 1rem;
      font-size: 1.1rem;
  }
  
  .info-section address {
      font-style: normal;
      line-height: 1.6;
      color: var(--text-light);
  }
  
  .hours-list {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
  }
  
  .hours-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
  }
  
  .day {
      font-weight: 600;
      color: var(--text-dark);
  }
  
  .time {
      color: var(--text-light);
  }
  
  .info-section p {
      margin: 0.3rem 0;
      color: var(--text-light);
      line-height: 1.5;
  }
  
  .contact-form-container {
      background: var(--bg-light);
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  }
  
  .contact-form-container h3 {
      color: var(--text-dark);
      margin-bottom: 1.5rem;
      text-align: center;
  }
  
  .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
  }
  
  .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
  }
  
  .form-group {
      display: flex;
      flex-direction: column;
  }
  
  .form-group label {
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: var(--text-dark);
  }
  
  .form-group input,
  .form-group select,
  .form-group textarea {
      padding: 0.8rem;
      border: 2px solid #e9ecef;
      border-radius: 6px;
      font-family: inherit;
      font-size: 1rem;
      transition: border-color 0.3s ease;
  }
  
  .form-group input:focus,
  .form-group select:focus,
  .form-group textarea:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
  }
  
  .form-group textarea {
      resize: vertical;
      min-height: 120px;
  }
  
  .contact-btn {
      background: var(--primary-color);
      color: var(--white);
      border: none;
      padding: 1rem 2rem;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      margin-top: 0.5rem;
  }
  
  .contact-btn:hover {
      background: #c0392b;
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(231, 76, 60, 0.3);
  }
  
  .map-section {
      margin-top: 4rem;
      text-align: center;
  }
  
  .map-section h3 {
      margin-bottom: 2rem;
      color: var(--text-dark);
  }
  
  .map-container {
      height: 400px;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  }
  
  .map-placeholder {
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: var(--text-light);
  }
  
  .map-marker {
      font-size: 3rem;
      margin-bottom: 1rem;
  }
  
  .map-placeholder p {
      font-size: 1.2rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
  }
  
  .map-placeholder small {
      opacity: 0.8;
  }
  
  @media (max-width: 768px) {
      .contact-container {
          grid-template-columns: 1fr;
          gap: 2rem;
      }
      
      .form-row {
          grid-template-columns: 1fr;
          gap: 1rem;
      }
  }`,
          jsCode: `// Contact form functionality
  const contactForm = document.getElementById('contactForm');
  
  contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const formData = new FormData(contactForm);
      const contactData = Object.fromEntries(formData);
      
      // Basic validation
      if (!validateContactForm(contactData)) {
          return;
      }
      
      // Show success message
      showContactSuccess(contactData);
      
      // Reset form
      contactForm.reset();
  });
  
  function validateContactForm(data) {
      const errors = [];
      
      if (!data.name.trim()) errors.push('Name is required');
      if (!data.email.trim()) errors.push('Email is required');
      if (!data.subject) errors.push('Please select a subject');
      if (!data.message.trim()) errors.push('Message is required');
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (data.email && !emailRegex.test(data.email)) {
          errors.push('Please enter a valid email address');
      }
      
      if (errors.length > 0) {
          alert('Please fix the following errors:\\n' + errors.join('\\n'));
          return false;
      }
      
      return true;
  }
  
  function showContactSuccess(data) {
      const successMessage = document.createElement('div');
      successMessage.style.cssText = \`
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: var(--white);
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          z-index: 10000;
          text-align: center;
          max-width: 400px;
      \`;
      
      successMessage.innerHTML = \`
          <h3 style="color: #28a745; margin-bottom: 1rem;">Message Sent!</h3>
          <p style="margin-bottom: 1rem;">Thank you for contacting us, \${data.name}!</p>
          <p>We'll get back to you within 24 hours regarding your \${data.subject} inquiry.</p>
          <button onclick="this.parentElement.remove()" style="margin-top: 1rem; padding: 0.5rem 1rem; background: var(--primary-color); color: white; border: none; border-radius: 6px; cursor: pointer;">Close</button>
      \`;
      
      document.body.appendChild(successMessage);
  }
  
  // Interactive map placeholder
  const mapPlaceholder = document.querySelector('.map-placeholder');
  
  mapPlaceholder.addEventListener('click', () => {
      alert('In a real implementation, this would open Google Maps or an interactive map showing the restaurant location.');
  });
  
  // Add smooth scrolling for contact links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
          const targetId = this.getAttribute('href');
          if (targetId !== '#') {
              e.preventDefault();
              const targetSection = document.querySelector(targetId);
              if (targetSection) {
                  targetSection.scrollIntoView({ behavior: 'smooth' });
              }
          }
      });
  });`,
          instructions: "Create a comprehensive contact section with location details, contact form, and interactive map placeholder. Add form validation and success feedback.",
          previewUpdate: { showContactSection: true }
        },
        {
          step: 6,
          title: "Practice Task: Enhance Restaurant Features",
          description: "Add advanced features like online ordering system, loyalty program, and customer reviews.",
          concept: "Advanced Restaurant Features",
          htmlCode: `<!-- Add advanced restaurant features -->
  <!-- Online ordering system, customer reviews -->
  <!-- Loyalty program, reservation management -->
  <!-- Social media integration, photo gallery -->`,
          cssCode: `/* Add styles for advanced features */
  /* Online ordering interface, review system */
  /* Loyalty program dashboard, social feeds */`,
          jsCode: `// Implement advanced restaurant features:
  // - Complete online ordering system
  // - Customer review and rating system
  // - Loyalty program with points tracking
  // - Social media feed integration
  // - Photo gallery with lightbox
  // - Reservation management system
  // - Waitlist functionality
  // - Gift card system
  // - Event booking system
  // - Newsletter subscription
  // - Mobile app integration hints`,
          instructions: "Enhance the restaurant website with advanced features like complete online ordering, customer reviews, loyalty programs, and social media integration. Focus on user experience and modern web technologies.",
          previewUpdate: { showAdvancedRestaurant: true }
        }
      ]
    },
    {
      id: 5,
      title: 'Landing Page Design',
      description: 'Create a modern marketing landing page with compelling design and conversion optimization.',
      difficulty: 'Intermediate',
      category: 'Frontend',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Conversion Optimization'],
      icon: <Devices />,
      totalSteps: 6,
      steps: [
        {
          step: 1,
          title: "Landing Page Hero Section",
          description: "Create a compelling hero section that captures attention and drives conversions.",
          concept: "Conversion-Focused Design",
          htmlCode: `<!DOCTYPE html>
  <html lang="en">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>ProductX - Revolutionize Your Workflow</title>
      <link rel="stylesheet" href="styles.css">
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  </head>
  <body>
      <header class="header">
          <nav class="navbar">
              <div class="logo">ProductX</div>
              <ul class="nav-links">
                  <li><a href="#features">Features</a></li>
                  <li><a href="#pricing">Pricing</a></li>
                  <li><a href="#about">About</a></li>
                  <li><a href="#contact">Contact</a></li>
              </ul>
              <div class="nav-buttons">
                  <a href="#signin" class="btn-link">Sign In</a>
                  <a href="#signup" class="btn-primary">Get Started</a>
              </div>
          </nav>
      </header>
  
      <section class="hero">
          <div class="hero-container">
              <div class="hero-content">
                  <div class="badge">🚀 New: AI-Powered Features</div>
                  <h1 class="hero-title">
                      Revolutionize Your <span class="highlight">Workflow</span> with AI
                  </h1>
                  <p class="hero-description">
                      Boost productivity by 300% with our intelligent automation platform. 
                      Join thousands of teams already streamlining their processes.
                  </p>
                  <div class="hero-stats">
                      <div class="stat">
                          <div class="stat-number">10K+</div>
                          <div class="stat-label">Active Users</div>
                      </div>
                      <div class="stat">
                          <div class="stat-number">99.9%</div>
                          <div class="stat-label">Uptime</div>
                      </div>
                      <div class="stat">
                          <div class="stat-number">24/7</div>
                          <div class="stat-label">Support</div>
                      </div>
                  </div>
                  <div class="hero-cta">
                      <a href="#signup" class="btn-primary-large">Start Free Trial</a>
                      <a href="#demo" class="btn-secondary-large">Watch Demo</a>
                  </div>
                  <div class="hero-trust">
                      <span>Trusted by:</span>
                      <div class="trust-logos">
                          <div class="trust-logo">Company A</div>
                          <div class="trust-logo">Company B</div>
                          <div class="trust-logo">Company C</div>
                      </div>
                  </div>
              </div>
              <div class="hero-visual">
                  <div class="hero-image">
                      <img src="hero-product.png" alt="Product Interface">
                  </div>
                  <div class="floating-elements">
                      <div class="floating-card card-1">
                          <div class="card-icon">📊</div>
                          <div class="card-content">
                              <h4>Analytics Dashboard</h4>
                              <p>Real-time insights</p>
                          </div>
                      </div>
                      <div class="floating-card card-2">
                          <div class="card-icon">🤖</div>
                          <div class="card-content">
                              <h4>AI Assistant</h4>
                              <p>Smart automation</p>
                          </div>
                      </div>
                      <div class="floating-card card-3">
                          <div class="card-icon">⚡</div>
                          <div class="card-content">
                              <h4>Lightning Fast</h4>
                              <p>Instant results</p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>
  </body>
  </html>`,
          cssCode: `:root {
      --primary-color: #6366f1;
      --secondary-color: #8b5cf6;
      --accent-color: #f59e0b;
      --text-dark: #111827;
      --text-light: #6b7280;
      --bg-light: #f9fafb;
      --white: #ffffff;
      --shadow: 0 10px 25px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
      --shadow-lg: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  }
  
  * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
  }
  
  body {
      font-family: 'Inter', sans-serif;
      line-height: 1.6;
      color: var(--text-dark);
      overflow-x: hidden;
  }
  
  .header {
      position: fixed;
      top: 0;
      width: 100%;
      background: var(--white);
      z-index: 1000;
      border-bottom: 1px solid #e5e7eb;
  }
  
  .navbar {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
  }
  
  .logo {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-color);
  }
  
  .nav-links {
      display: flex;
      list-style: none;
      gap: 2rem;
  }
  
  .nav-links a {
      text-decoration: none;
      color: var(--text-dark);
      font-weight: 500;
      transition: color 0.3s ease;
  }
  
  .nav-links a:hover {
      color: var(--primary-color);
  }
  
  .nav-buttons {
      display: flex;
      align-items: center;
      gap: 1rem;
  }
  
  .btn-link {
      text-decoration: none;
      color: var(--text-dark);
      font-weight: 500;
      padding: 0.5rem 1rem;
      transition: color 0.3s ease;
  }
  
  .btn-link:hover {
      color: var(--primary-color);
  }
  
  .btn-primary {
      background: var(--primary-color);
      color: var(--white);
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      font-weight: 500;
      transition: all 0.3s ease;
  }
  
  .btn-primary:hover {
      background: #5855eb;
      transform: translateY(-1px);
      box-shadow: var(--shadow);
  }
  
  /* Hero Section */
  .hero {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 120px 2rem 0;
      position: relative;
      overflow: hidden;
  }
  
  .hero::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: url('hero-bg-pattern.svg') repeat;
      opacity: 0.1;
  }
  
  .hero-container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
      position: relative;
      z-index: 2;
  }
  
  .hero-content {
      color: var(--white);
  }
  
  .badge {
      background: rgba(245, 158, 11, 0.2);
      color: var(--accent-color);
      padding: 0.5rem 1rem;
      border-radius: 50px;
      font-size: 0.9rem;
      font-weight: 600;
      display: inline-block;
      margin-bottom: 1.5rem;
      border: 1px solid rgba(245, 158, 11, 0.3);
  }
  
  .hero-title {
      font-size: 3.5rem;
      font-weight: 700;
      margin-bottom: 1.5rem;
      line-height: 1.1;
  }
  
  .highlight {
      color: var(--accent-color);
  }
  
  .hero-description {
      font-size: 1.2rem;
      margin-bottom: 2rem;
      opacity: 0.9;
      line-height: 1.7;
  }
  
  .hero-stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
      margin-bottom: 2.5rem;
  }
  
  .stat {
      text-align: center;
  }
  
  .stat-number {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
  }
  
  .stat-label {
      font-size: 0.9rem;
      opacity: 0.8;
      font-weight: 500;
  }
  
  .hero-cta {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
  }
  
  .btn-primary-large {
      background: var(--accent-color);
      color: var(--text-dark);
      text-decoration: none;
      padding: 1rem 2rem;
      border-radius: 8px;
      font-weight: 600;
      font-size: 1.1rem;
      transition: all 0.3s ease;
      display: inline-block;
  }
  
  .btn-primary-large:hover {
      background: #f59e0b;
      transform: translateY(-2px);
      box-shadow: var(--shadow-lg);
  }
  
  .btn-secondary-large {
      background: transparent;
      color: var(--white);
      text-decoration: none;
      padding: 1rem 2rem;
      border-radius: 8px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      font-weight: 600;
      font-size: 1.1rem;
      transition: all 0.3s ease;
      display: inline-block;
  }
  
  .btn-secondary-large:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: var(--white);
  }
  
  .hero-trust {
      display: flex;
      align-items: center;
      gap: 1rem;
      opacity: 0.8;
  }
  
  .trust-logos {
      display: flex;
      gap: 2rem;
      margin-left: 1rem;
  }
  
  .trust-logo {
      opacity: 0.7;
      font-weight: 600;
  }
  
  .hero-visual {
      position: relative;
  }
  
  .hero-image img {
      width: 100%;
      height: auto;
      border-radius: 12px;
      box-shadow: var(--shadow-lg);
  }
  
  .floating-elements {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
  }
  
  .floating-card {
      position: absolute;
      background: var(--white);
      padding: 1rem;
      border-radius: 8px;
      box-shadow: var(--shadow);
      display: flex;
      align-items: center;
      gap: 0.5rem;
      animation: float 6s ease-in-out infinite;
  }
  
  .card-1 {
      top: 10%;
      right: -20%;
      animation-delay: 0s;
  }
  
  .card-2 {
      top: 50%;
      left: -25%;
      animation-delay: 2s;
  }
  
  .card-3 {
      bottom: 10%;
      right: -15%;
      animation-delay: 4s;
  }
  
  .card-icon {
      font-size: 1.5rem;
  }
  
  .card-content h4 {
      font-size: 0.9rem;
      font-weight: 600;
      margin-bottom: 0.2rem;
  }
  
  .card-content p {
      font-size: 0.8rem;
      color: var(--text-light);
  }
  
  @keyframes float {
      0%, 100% {
          transform: translateY(0px);
      }
      50% {
          transform: translateY(-20px);
      }
  }
  
  /* Responsive Design */
  @media (max-width: 768px) {
      .navbar {
          flex-direction: column;
          gap: 1rem;
          padding: 1rem;
      }
      
      .nav-links {
          gap: 1rem;
      }
      
      .hero-container {
          grid-template-columns: 1fr;
          gap: 3rem;
          text-align: center;
      }
      
      .hero-title {
          font-size: 2.5rem;
      }
      
      .hero-stats {
          grid-template-columns: 1fr;
          gap: 1rem;
      }
      
      .hero-cta {
          flex-direction: column;
      }
      
      .trust-logos {
          flex-direction: column;
          gap: 0.5rem;
      }
      
      .floating-elements {
          display: none;
      }
  }`,
          jsCode: `// Hero section interactions
  document.addEventListener('DOMContentLoaded', () => {
      // Smooth scrolling for navigation
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
          anchor.addEventListener('click', function (e) {
              e.preventDefault();
              const target = document.querySelector(this.getAttribute('href'));
              if (target) {
                  target.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                  });
              }
          });
      });
  
      // Add scroll effect to header
      window.addEventListener('scroll', () => {
          const header = document.querySelector('.header');
          if (window.scrollY > 50) {
              header.style.background = 'rgba(255, 255, 255, 0.95)';
              header.style.backdropFilter = 'blur(10px)';
          } else {
              header.style.background = 'white';
          }
      });
  
      // CTA button animations
      const ctaButtons = document.querySelectorAll('.btn-primary-large, .btn-secondary-large');
      ctaButtons.forEach(btn => {
          btn.addEventListener('mouseenter', () => {
              btn.style.transform = 'translateY(-2px) scale(1.05)';
          });
          
          btn.addEventListener('mouseleave', () => {
              btn.style.transform = 'translateY(0) scale(1)';
          });
      });
  
      // Stats counter animation
      const stats = document.querySelectorAll('.stat-number');
      const observerOptions = {
          threshold: 0.5,
          rootMargin: '0px 0px -50px 0px'
      };
  
      const statsObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
              if (entry.isIntersecting) {
                  animateStats();
                  statsObserver.unobserve(entry.target);
              }
          });
      }, observerOptions);
  
      stats.forEach(stat => {
          statsObserver.observe(stat.parentElement);
      });
  
      function animateStats() {
          stats.forEach(stat => {
              const target = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
              let current = 0;
              const increment = target / 50;
              const timer = setInterval(() => {
                  current += increment;
                  if (current >= target) {
                      current = target;
                      clearInterval(timer);
                  }
                  stat.textContent = Math.floor(current).toLocaleString() + (stat.textContent.includes('%') ? '%' : '+');
              }, 50);
          });
      }
  });`,
          instructions: "Create a compelling hero section with conversion-focused design elements including stats, trust indicators, and animated floating cards. Add smooth scrolling and interactive elements.",
          previewUpdate: { showLandingHero: true }
        },
        {
          step: 2,
          title: "Features Section",
          description: "Build a features section showcasing product capabilities with icons and descriptions.",
          concept: "Feature Presentation & Benefits",
          htmlCode: `<section id="features" class="features-section">
      <div class="container">
          <div class="section-header">
              <h2>Powerful Features for Modern Teams</h2>
              <p>Everything you need to streamline your workflow and boost productivity</p>
          </div>
  
          <div class="features-grid">
              <div class="feature-card">
                  <div class="feature-icon">🤖</div>
                  <h3>AI-Powered Automation</h3>
                  <p>Intelligent automation that learns from your patterns and streamlines repetitive tasks.</p>
                  <ul class="feature-list">
                      <li>Smart task prioritization</li>
                      <li>Automated data entry</li>
                      <li>Intelligent scheduling</li>
                  </ul>
              </div>
  
              <div class="feature-card">
                  <div class="feature-icon">📊</div>
                  <h3>Advanced Analytics</h3>
                  <p>Get deep insights into your team's performance with comprehensive analytics and reporting.</p>
                  <ul class="feature-list">
                      <li>Real-time dashboards</li>
                      <li>Custom report builder</li>
                      <li>Performance metrics</li>
                  </ul>
              </div>
  
              <div class="feature-card">
                  <div class="feature-icon">🔒</div>
                  <h3>Enterprise Security</h3>
                  <p>Bank-level security ensures your data is protected with end-to-end encryption.</p>
                  <ul class="feature-list">
                      <li>256-bit encryption</li>
                      <li>SSO integration</li>
                      <li>Compliance ready</li>
                  </ul>
              </div>
  
              <div class="feature-card">
                  <div class="feature-icon">🚀</div>
                  <h3>Lightning Fast</h3>
                  <p>Optimized performance ensures your team can work without interruptions or delays.</p>
                  <ul class="feature-list">
                      <li>99.9% uptime SLA</li>
                      <li>Global CDN</li>
                      <li>Mobile optimization</li>
                  </ul>
              </div>
  
              <div class="feature-card">
                  <div class="feature-icon">👥</div>
                  <h3>Team Collaboration</h3>
                  <p>Seamless collaboration tools that keep your team connected and productive.</p>
                  <ul class="feature-list">
                      <li>Real-time editing</li>
                      <li>Comment system</li>
                      <li>File sharing</li>
                  </ul>
              </div>
  
              <div class="feature-card">
                  <div class="feature-icon">📱</div>
                  <h3>Mobile First</h3>
                  <p>Full mobile experience ensures your team can work from anywhere, on any device.</p>
                  <ul class="feature-list">
                      <li>Native mobile apps</li>
                      <li>Offline support</li>
                      <li>Touch optimized</li>
                  </ul>
              </div>
          </div>
  
          <div class="features-showcase">
              <div class="showcase-content">
                  <h3>See It In Action</h3>
                  <p>Watch how our platform transforms the way teams work together.</p>
                  <button class="btn-primary-large">Watch Demo</button>
              </div>
              <div class="showcase-visual">
                  <div class="demo-screenshot">
                      <img src="dashboard-demo.png" alt="Dashboard Demo">
                  </div>
              </div>
          </div>
      </div>
  </section>`,
          cssCode: `.features-section {
      padding: 100px 0;
      background: var(--bg-light);
  }
  
  .section-header {
      text-align: center;
      max-width: 600px;
      margin: 0 auto 4rem;
  }
  
  .section-header h2 {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
      color: var(--text-dark);
  }
  
  .section-header p {
      font-size: 1.1rem;
      color: var(--text-light);
      line-height: 1.6;
  }
  
  .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 2rem;
      margin-bottom: 4rem;
  }
  
  .feature-card {
      background: var(--white);
      padding: 2rem;
      border-radius: 12px;
      box-shadow: var(--shadow);
      transition: all 0.3s ease;
      border: 1px solid #e5e7eb;
  }
  
  .feature-card:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-lg);
      border-color: var(--primary-color);
  }
  
  .feature-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
      text-align: center;
  }
  
  .feature-card h3 {
      font-size: 1.3rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: var(--text-dark);
      text-align: center;
  }
  
  .feature-card p {
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 1.5rem;
      text-align: center;
  }
  
  .feature-list {
      list-style: none;
      padding: 0;
  }
  
  .feature-list li {
      padding: 0.5rem 0;
      color: var(--text-light);
      position: relative;
      padding-left: 1.5rem;
  }
  
  .feature-list li::before {
      content: '✓';
      color: var(--primary-color);
      font-weight: bold;
      position: absolute;
      left: 0;
  }
  
  .features-showcase {
      background: var(--white);
      border-radius: 16px;
      padding: 3rem;
      box-shadow: var(--shadow);
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      align-items: center;
  }
  
  .showcase-content h3 {
      font-size: 2rem;
      font-weight: 700;
      margin-bottom: 1rem;
      color: var(--text-dark);
  }
  
  .showcase-content p {
      font-size: 1.1rem;
      color: var(--text-light);
      margin-bottom: 2rem;
      line-height: 1.6;
  }
  
  .demo-screenshot {
      border-radius: 12px;
      overflow: hidden;
      box-shadow: var(--shadow);
  }
  
  .demo-screenshot img {
      width: 100%;
      height: auto;
      display: block;
  }
  
  @media (max-width: 768px) {
      .features-grid {
          grid-template-columns: 1fr;
          gap: 1.5rem;
      }
      
      .feature-card {
          padding: 1.5rem;
      }
      
      .features-showcase {
          grid-template-columns: 1fr;
          gap: 2rem;
          text-align: center;
          padding: 2rem;
      }
      
      .section-header h2 {
          font-size: 2rem;
      }
  }`,
          jsCode: `// Features section interactions
  document.addEventListener('DOMContentLoaded', () => {
      // Animate feature cards on scroll
      const featureCards = document.querySelectorAll('.feature-card');
      
      const observerOptions = {
          threshold: 0.1,
          rootMargin: '0px 0px -50px 0px'
      };
      
      const featureObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry, index) => {
              if (entry.isIntersecting) {
                  setTimeout(() => {
                      entry.target.style.opacity = '1';
                      entry.target.style.transform = 'translateY(0)';
                  }, index * 100);
              }
          });
      }, observerOptions);
      
      // Initialize feature cards with fade-in animation
      featureCards.forEach(card => {
          card.style.opacity = '0';
          card.style.transform = 'translateY(30px)';
          card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
          featureObserver.observe(card);
      });
      
      // Watch demo button interaction
      const watchDemoBtn = document.querySelector('.features-showcase .btn-primary-large');
      
      if (watchDemoBtn) {
          watchDemoBtn.addEventListener('click', () => {
              // Create modal for demo video
              const modal = document.createElement('div');
              modal.style.cssText = \`
                  position: fixed;
                  top: 0;
                  left: 0;
                  width: 100%;
                  height: 100%;
                  background: rgba(0,0,0,0.8);
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  z-index: 10000;
                  cursor: pointer;
              \`;
              
              modal.innerHTML = \`
                  <div style="background: white; padding: 2rem; border-radius: 12px; max-width: 600px; text-align: center;">
                      <h3 style="margin-bottom: 1rem; color: #111827;">Demo Video</h3>
                      <div style="width: 100%; height: 300px; background: #f3f4f6; border-radius: 8px; display: flex; align-items: center; justify-content: center; margin-bottom: 1rem;">
                          <div style="font-size: 4rem;">🎥</div>
                      </div>
                      <p style="color: #6b7280; margin-bottom: 1.5rem;">Demo video would play here in a real implementation.</p>
                      <button onclick="this.parentElement.parentElement.remove()" style="padding: 0.5rem 1rem; background: #6366f1; color: white; border: none; border-radius: 6px; cursor: pointer;">Close</button>
                  </div>
              \`;
              
              document.body.appendChild(modal);
              
              modal.addEventListener('click', (e) => {
                  if (e.target === modal) {
                      document.body.removeChild(modal);
                  }
              });
          });
      }
  });`,
          instructions: "Create a features section with interactive cards, benefit lists, and a demo showcase area. Add scroll animations and modal functionality for the demo button.",
          previewUpdate: { showFeaturesSection: true }
        },
        {
          step: 3,
          title: "Testimonials & Social Proof",
          description: "Add customer testimonials, case studies, and trust indicators to build credibility.",
          concept: "Social Proof & Credibility",
          htmlCode: `<section class="testimonials-section">
      <div class="container">
          <div class="section-header">
              <h2>Loved by Teams Worldwide</h2>
              <p>See what our customers say about transforming their workflow</p>
          </div>
  
          <div class="testimonials-grid">
              <div class="testimonial-card featured">
                  <div class="testimonial-content">
                      <div class="testimonial-rating">
                          ★★★★★
                      </div>
                      <blockquote>
                          "This platform has revolutionized how our team works. We've increased productivity by 300% 
                          and reduced manual tasks by 80%. The AI features are incredible."
                      </blockquote>
                  </div>
                  <div class="testimonial-author">
                      <img src="sarah-avatar.jpg" alt="Sarah Johnson" class="author-avatar">
                      <div class="author-info">
                          <h4>Sarah Johnson</h4>
                          <p>CTO, TechCorp</p>
                          <div class="author-company">
                              <img src="techcorp-logo.png" alt="TechCorp" class="company-logo">
                          </div>
                      </div>
                  </div>
              </div>
  
              <div class="testimonial-card">
                  <div class="testimonial-content">
                      <div class="testimonial-rating">
                          ★★★★★
                      </div>
                      <blockquote>
                          "The analytics dashboard gives us insights we never had before. 
                          Decision making is now data-driven and much faster."
                      </blockquote>
                  </div>
                  <div class="testimonial-author">
                      <img src="mike-avatar.jpg" alt="Mike Chen" class="author-avatar">
                      <div class="author-info">
                          <h4>Mike Chen</h4>
                          <p>Operations Manager, InnovateLab</p>
                      </div>
                  </div>
              </div>
  
              <div class="testimonial-card">
                  <div class="testimonial-content">
                      <div class="testimonial-rating">
                          ★★★★★
                      </div>
                      <blockquote>
                          "Security was our biggest concern, but this platform exceeds all our requirements. 
                          Enterprise-grade security we can trust."
                      </blockquote>
                  </div>
                  <div class="testimonial-author">
                      <img src="emily-avatar.jpg" alt="Emily Rodriguez" class="author-avatar">
                      <div class="author-info">
                          <h4>Emily Rodriguez</h4>
                          <p>CISO, SecureBank</p>
                      </div>
                  </div>
              </div>
          </div>
  
          <div class="case-studies">
              <h3>Success Stories</h3>
              <div class="case-study-grid">
                  <div class="case-study-card">
                      <div class="case-study-image">
                          <img src="casestudy1.jpg" alt="TechCorp Case Study">
                      </div>
                      <div class="case-study-content">
                          <h4>TechCorp Increases Efficiency by 300%</h4>
                          <p>Learn how TechCorp transformed their operations with our AI-powered platform.</p>
                          <a href="#" class="case-study-link">Read Case Study →</a>
                      </div>
                  </div>
  
                  <div class="case-study-card">
                      <div class="case-study-image">
                          <img src="casestudy2.jpg" alt="GlobalTech Case Study">
                      </div>
                      <div class="case-study-content">
                          <h4>GlobalTech Scales to 500+ Users</h4>
                          <p>Discover how GlobalTech successfully scaled their team while maintaining productivity.</p>
                          <a href="#" class="case-study-link">Read Case Study →</a>
                      </div>
                  </div>
              </div>
          </div>
  
          <div class="trust-indicators">
              <div class="logos-section">
                  <h4>As Featured In</h4>
                  <div class="press-logos">
                      <div class="press-logo">TechCrunch</div>
                      <div class="press-logo">Forbes</div>
                      <div class="press-logo">Wired</div>
                      <div class="press-logo">Fast Company</div>
                      <div class="press-logo">VentureBeat</div>
                  </div>
              </div>
  
              <div class="certifications">
                  <h4>Certifications & Compliance</h4>
                  <div class="cert-badges">
                      <div class="cert-badge">SOC 2</div>
                      <div class="cert-badge">GDPR</div>
                      <div class="cert-badge">ISO 27001</div>
                      <div class="cert-badge">HIPAA</div>
                  </div>
              </div>
          </div>
      </div>
  </section>`,
          cssCode: `.testimonials-section {
      padding: 100px 0;
      background: var(--white);
  }
  
  .testimonials-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr;
      gap: 2rem;
      margin-bottom: 4rem;
  }
  
  .testimonial-card {
      background: var(--white);
      border-radius: 12px;
      padding: 2rem;
      box-shadow: var(--shadow);
      border: 1px solid #e5e7eb;
      transition: all 0.3s ease;
  }
  
  .testimonial-card:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-lg);
  }
  
  .testimonial-card.featured {
      border-color: var(--primary-color);
      position: relative;
  }
  
  .testimonial-card.featured::before {
      content: '⭐ Featured';
      position: absolute;
      top: -10px;
      left: 2rem;
      background: var(--accent-color);
      color: var(--text-dark);
      padding: 0.3rem 0.8rem;
      border-radius: 12px;
      font-size: 0.8rem;
      font-weight: 600;
  }
  
  .testimonial-rating {
      color: #fbbf24;
      font-size: 1.2rem;
      margin-bottom: 1rem;
  }
  
  .testimonial-content blockquote {
      font-size: 1.1rem;
      line-height: 1.6;
      color: var(--text-dark);
      margin-bottom: 1.5rem;
      font-style: italic;
  }
  
  .testimonial-author {
      display: flex;
      align-items: center;
      gap: 1rem;
  }
  
  .author-avatar {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      object-fit: cover;
  }
  
  .author-info h4 {
      font-size: 1rem;
      font-weight: 600;
      margin-bottom: 0.2rem;
      color: var(--text-dark);
  }
  
  .author-info p {
      font-size: 0.9rem;
      color: var(--text-light);
  }
  
  .author-company {
      margin-top: 0.5rem;
  }
  
  .company-logo {
      height: 20px;
      opacity: 0.7;
  }
  
  .case-studies {
      margin-bottom: 4rem;
  }
  
  .case-studies h3 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 2rem;
      color: var(--text-dark);
  }
  
  .case-study-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 2rem;
  }
  
  .case-study-card {
      display: grid;
      grid-template-columns: 1fr 2fr;
      background: var(--white);
      border-radius: 12px;
      overflow: hidden;
      box-shadow: var(--shadow);
      transition: transform 0.3s ease;
  }
  
  .case-study-card:hover {
      transform: translateY(-3px);
  }
  
  .case-study-image {
      height: 150px;
      overflow: hidden;
  }
  
  .case-study-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
  }
  
  .case-study-content {
      padding: 1.5rem;
  }
  
  .case-study-content h4 {
      font-size: 1.2rem;
      margin-bottom: 0.5rem;
      color: var(--text-dark);
  }
  
  .case-study-content p {
      color: var(--text-light);
      margin-bottom: 1rem;
      line-height: 1.5;
  }
  
  .case-study-link {
      color: var(--primary-color);
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s ease;
  }
  
  .case-study-link:hover {
      color: #5855eb;
  }
  
  .trust-indicators {
      background: var(--bg-light);
      border-radius: 12px;
      padding: 3rem;
      text-align: center;
  }
  
  .logos-section h4,
  .certifications h4 {
      font-size: 1.2rem;
      margin-bottom: 1.5rem;
      color: var(--text-dark);
  }
  
  .press-logos {
      display: flex;
      justify-content: center;
      gap: 2rem;
      margin-bottom: 3rem;
      flex-wrap: wrap;
  }
  
  .press-logo {
      padding: 0.5rem 1rem;
      background: var(--white);
      border-radius: 6px;
      box-shadow: var(--shadow);
      font-weight: 600;
      color: var(--text-light);
  }
  
  .cert-badges {
      display: flex;
      justify-content: center;
      gap: 1rem;
      flex-wrap: wrap;
  }
  
  .cert-badge {
      padding: 0.5rem 1rem;
      background: var(--primary-color);
      color: var(--white);
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: 500;
  }
  
  @media (max-width: 768px) {
      .testimonials-grid {
          grid-template-columns: 1fr;
          gap: 1.5rem;
      }
      
      .testimonial-card.featured {
          order: -1;
      }
      
      .case-study-grid {
          grid-template-columns: 1fr;
      }
      
      .case-study-card {
          grid-template-columns: 1fr;
      }
      
      .press-logos {
          gap: 1rem;
      }
      
      .cert-badges {
          gap: 0.5rem;
      }
  }`,
          jsCode: `// Testimonials section interactions
  document.addEventListener('DOMContentLoaded', () => {
      // Auto-rotate testimonials
      const testimonialCards = document.querySelectorAll('.testimonial-card:not(.featured)');
      let currentTestimonial = 0;
      
      function rotateTestimonials() {
          testimonialCards.forEach((card, index) => {
              card.style.opacity = index === currentTestimonial ? '1' : '0.5';
              card.style.transform = index === currentTestimonial ? 'scale(1.02)' : 'scale(1)';
          });
          
          currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
      }
      
      // Rotate every 4 seconds
      setInterval(rotateTestimonials, 4000);
      
      // Initialize
      rotateTestimonials();
      
      // Case study hover effects
      const caseStudyCards = document.querySelectorAll('.case-study-card');
      
      caseStudyCards.forEach(card => {
          card.addEventListener('mouseenter', () => {
              const image = card.querySelector('.case-study-image img');
              if (image) {
                  image.style.transform = 'scale(1.1)';
              }
          });
          
          card.addEventListener('mouseleave', () => {
              const image = card.querySelector('.case-study-image img');
              if (image) {
                  image.style.transform = 'scale(1)';
              }
          });
      });
      
      // Trust indicators animation
      const observerOptions = {
          threshold: 0.5,
          rootMargin: '0px 0px -100px 0px'
      };
      
      const trustObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
              if (entry.isIntersecting) {
                  const badges = entry.target.querySelectorAll('.cert-badge');
                  badges.forEach((badge, index) => {
                      setTimeout(() => {
                          badge.style.opacity = '1';
                          badge.style.transform = 'translateY(0)';
                      }, index * 100);
                  });
                  trustObserver.unobserve(entry.target);
              }
          });
      }, observerOptions);
      
      const certSection = document.querySelector('.certifications');
      if (certSection) {
          const badges = certSection.querySelectorAll('.cert-badge');
          badges.forEach(badge => {
              badge.style.opacity = '0';
              badge.style.transform = 'translateY(20px)';
              badge.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          });
          
          trustObserver.observe(certSection);
      }
  });`,
          instructions: "Create a testimonials section with customer reviews, case studies, and trust indicators. Add auto-rotating testimonials and interactive hover effects.",
          previewUpdate: { showTestimonialsSection: true }
        },
        {
          step: 4,
          title: "Pricing Section",
          description: "Build a pricing section with different plans, features comparison, and call-to-action buttons.",
          concept: "Pricing Strategy & Conversion",
          htmlCode: `<section id="pricing" class="pricing-section">
      <div class="container">
          <div class="section-header">
              <h2>Choose Your Plan</h2>
              <p>Start free and scale as you grow. All plans include our core features.</p>
              
              <div class="billing-toggle">
                  <span class="billing-label">Monthly</span>
                  <label class="toggle-switch">
                      <input type="checkbox" id="billingToggle">
                      <span class="toggle-slider"></span>
                  </label>
                  <span class="billing-label">Yearly</span>
                  <span class="savings-badge">Save 20%</span>
              </div>
          </div>
  
          <div class="pricing-grid">
              <div class="pricing-card">
                  <div class="pricing-header">
                      <h3>Free</h3>
                      <div class="price">
                          <span class="amount">$0</span>
                          <span class="period">/month</span>
                      </div>
                      <p>Perfect for getting started</p>
                  </div>
                  <div class="pricing-features">
                      <ul>
                          <li>✓ Up to 3 team members</li>
                          <li>✓ 1GB storage</li>
                          <li>✓ Basic analytics</li>
                          <li>✓ Email support</li>
                          <li>✗ Advanced AI features</li>
                          <li>✗ Priority support</li>
                      </ul>
                  </div>
                  <button class="pricing-btn secondary">Get Started</button>
              </div>
  
              <div class="pricing-card popular">
                  <div class="pricing-header">
                      <div class="popular-badge">Most Popular</div>
                      <h3>Professional</h3>
                      <div class="price">
                          <span class="amount">$29</span>
                          <span class="period">/month</span>
                          <span class="yearly-price">$24/month</span>
                      </div>
                      <p>Best for growing teams</p>
                  </div>
                  <div class="pricing-features">
                      <ul>
                          <li>✓ Up to 25 team members</li>
                          <li>✓ 100GB storage</li>
                          <li>✓ Advanced analytics</li>
                          <li>✓ AI-powered automation</li>
                          <li>✓ Priority email support</li>
                          <li>✓ API access</li>
                      </ul>
                  </div>
                  <button class="pricing-btn primary">Start Free Trial</button>
              </div>
  
              <div class="pricing-card">
                  <div class="pricing-header">
                      <h3>Enterprise</h3>
                      <div class="price">
                          <span class="amount">Custom</span>
                          <span class="period">pricing</span>
                      </div>
                      <p>For large organizations</p>
                  </div>
                  <div class="pricing-features">
                      <ul>
                          <li>✓ Unlimited team members</li>
                          <li>✓ Unlimited storage</li>
                          <li>✓ Advanced security</li>
                          <li>✓ Custom integrations</li>
                          <li>✓ 24/7 phone support</li>
                          <li>✓ Dedicated account manager</li>
                      </ul>
                  </div>
                  <button class="pricing-btn secondary">Contact Sales</button>
              </div>
          </div>
  
          <div class="pricing-comparison">
              <h3>Compare Plans</h3>
              <div class="comparison-table">
                  <table>
                      <thead>
                          <tr>
                              <th>Features</th>
                              <th>Free</th>
                              <th>Professional</th>
                              <th>Enterprise</th>
                          </tr>
                      </thead>
                      <tbody>
                          <tr>
                              <td>Team Members</td>
                              <td>3</td>
                              <td>25</td>
                              <td>Unlimited</td>
                          </tr>
                          <tr>
                              <td>Storage</td>
                              <td>1GB</td>
                              <td>100GB</td>
                              <td>Unlimited</td>
                          </tr>
                          <tr>
                              <td>AI Features</td>
                              <td>Basic</td>
                              <td>✓ Advanced</td>
                              <td>✓ Custom</td>
                          </tr>
                          <tr>
                              <td>Support</td>
                              <td>Email</td>
                              <td>Priority Email</td>
                              <td>24/7 Phone</td>
                          </tr>
                          <tr>
                              <td>API Access</td>
                              <td>✗</td>
                              <td>✓</td>
                              <td>✓</td>
                          </tr>
                      </tbody>
                  </table>
              </div>
          </div>
  
          <div class="pricing-faq">
              <h3>Frequently Asked Questions</h3>
              <div class="faq-grid">
                  <div class="faq-item">
                      <h4>Can I change my plan anytime?</h4>
                      <p>Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
                  </div>
                  <div class="faq-item">
                      <h4>Is there a free trial?</h4>
                      <p>Yes, all paid plans come with a 14-day free trial. No credit card required to start.</p>
                  </div>
                  <div class="faq-item">
                      <h4>What payment methods do you accept?</h4>
                      <p>We accept all major credit cards, PayPal, and wire transfers for enterprise customers.</p>
                  </div>
                  <div class="faq-item">
                      <h4>Do you offer refunds?</h4>
                      <p>Yes, we offer a 30-day money-back guarantee for all annual plans.</p>
                  </div>
              </div>
          </div>
      </div>
  </section>`,
          cssCode: `.pricing-section {
      padding: 100px 0;
      background: var(--bg-light);
  }
  
  .billing-toggle {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      margin-top: 2rem;
  }
  
  .billing-label {
      font-weight: 500;
      color: var(--text-dark);
  }
  
  .toggle-switch {
      position: relative;
      display: inline-block;
      width: 50px;
      height: 24px;
  }
  
  .toggle-switch input {
      opacity: 0;
      width: 0;
      height: 0;
  }
  
  .toggle-slider {
      position: absolute;
      cursor: pointer;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: #ccc;
      transition: 0.4s;
      border-radius: 24px;
  }
  
  .toggle-slider:before {
      position: absolute;
      content: "";
      height: 18px;
      width: 18px;
      left: 3px;
      bottom: 3px;
      background-color: white;
      transition: 0.4s;
      border-radius: 50%;
  }
  
  input:checked + .toggle-slider {
      background-color: var(--primary-color);
  }
  
  input:checked + .toggle-slider:before {
      transform: translateX(26px);
  }
  
  .savings-badge {
      background: #10b981;
      color: white;
      padding: 0.2rem 0.5rem;
      border-radius: 10px;
      font-size: 0.8rem;
      font-weight: 600;
  }
  
  .pricing-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin: 4rem 0;
  }
  
  .pricing-card {
      background: var(--white);
      border-radius: 12px;
      padding: 2rem;
      box-shadow: var(--shadow);
      border: 2px solid #e5e7eb;
      transition: all 0.3s ease;
      position: relative;
  }
  
  .pricing-card:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-lg);
  }
  
  .pricing-card.popular {
      border-color: var(--primary-color);
      transform: scale(1.05);
  }
  
  .pricing-card.popular::before {
      content: '';
      position: absolute;
      top: -2px;
      left: -2px;
      right: -2px;
      bottom: -2px;
      background: linear-gradient(45deg, var(--primary-color), var(--accent-color));
      border-radius: 12px;
      z-index: -1;
  }
  
  .popular-badge {
      background: var(--primary-color);
      color: var(--white);
      padding: 0.3rem 0.8rem;
      border-radius: 12px;
      font-size: 0.8rem;
      font-weight: 600;
      position: absolute;
      top: -10px;
      left: 50%;
      transform: translateX(-50%);
  }
  
  .pricing-header {
      text-align: center;
      margin-bottom: 2rem;
  }
  
  .pricing-header h3 {
      font-size: 1.5rem;
      margin-bottom: 1rem;
      color: var(--text-dark);
  }
  
  .price {
      margin-bottom: 0.5rem;
  }
  
  .amount {
      font-size: 3rem;
      font-weight: 700;
      color: var(--primary-color);
  }
  
  .period {
      font-size: 1rem;
      color: var(--text-light);
  }
  
  .yearly-price {
      display: block;
      font-size: 0.9rem;
      color: #10b981;
      font-weight: 600;
      margin-top: 0.3rem;
  }
  
  .pricing-header p {
      color: var(--text-light);
  }
  
  .pricing-features ul {
      list-style: none;
      padding: 0;
      margin-bottom: 2rem;
  }
  
  .pricing-features li {
      padding: 0.5rem 0;
      color: var(--text-light);
      border-bottom: 1px solid #f3f4f6;
  }
  
  .pricing-btn {
      width: 100%;
      padding: 1rem;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
  }
  
  .pricing-btn.primary {
      background: var(--primary-color);
      color: var(--white);
  }
  
  .pricing-btn.primary:hover {
      background: #5855eb;
      transform: translateY(-2px);
  }
  
  .pricing-btn.secondary {
      background: var(--white);
      color: var(--primary-color);
      border: 2px solid var(--primary-color);
  }
  
  .pricing-btn.secondary:hover {
      background: var(--primary-color);
      color: var(--white);
  }
  
  .pricing-comparison {
      margin-bottom: 4rem;
  }
  
  .pricing-comparison h3 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 2rem;
      color: var(--text-dark);
  }
  
  .comparison-table {
      overflow-x: auto;
      background: var(--white);
      border-radius: 8px;
      box-shadow: var(--shadow);
  }
  
  .comparison-table table {
      width: 100%;
      border-collapse: collapse;
  }
  
  .comparison-table th,
  .comparison-table td {
      padding: 1rem;
      text-align: left;
      border-bottom: 1px solid #e5e7eb;
  }
  
  .comparison-table th {
      background: var(--bg-light);
      font-weight: 600;
      color: var(--text-dark);
  }
  
  .pricing-faq {
      margin-top: 4rem;
  }
  
  .pricing-faq h3 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 2rem;
      color: var(--text-dark);
  }
  
  .faq-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
  }
  
  .faq-item {
      background: var(--white);
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: var(--shadow);
  }
  
  .faq-item h4 {
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
      color: var(--text-dark);
  }
  
  .faq-item p {
      color: var(--text-light);
      line-height: 1.5;
  }
  
  @media (max-width: 768px) {
      .pricing-grid {
          grid-template-columns: 1fr;
      }
      
      .pricing-card.popular {
          transform: none;
          order: -1;
      }
      
      .faq-grid {
          grid-template-columns: 1fr;
      }
  }`,
          jsCode: `// Pricing section interactions
  document.addEventListener('DOMContentLoaded', () => {
      const billingToggle = document.getElementById('billingToggle');
      const prices = document.querySelectorAll('.amount');
      const yearlyPrices = document.querySelectorAll('.yearly-price');
      
      // Billing toggle functionality
      billingToggle.addEventListener('change', () => {
          const isYearly = billingToggle.checked;
          
          prices.forEach(price => {
              const monthlyPrice = price.dataset.monthly || price.textContent;
              const yearlyPrice = price.dataset.yearly || Math.round(parseInt(monthlyPrice.replace('$', '')) * 0.8);
              
              if (isYearly && monthlyPrice !== 'Custom') {
                  price.textContent = '$' + yearlyPrice;
                  price.dataset.monthly = monthlyPrice;
                  price.dataset.yearly = yearlyPrice;
              } else if (!isYearly && price.dataset.monthly) {
                  price.textContent = price.dataset.monthly;
              }
          });
          
          yearlyPrices.forEach(yearly => {
              yearly.style.display = isYearly ? 'block' : 'none';
          });
      });
      
      // Pricing button interactions
      const pricingButtons = document.querySelectorAll('.pricing-btn');
      
      pricingButtons.forEach(btn => {
          btn.addEventListener('click', () => {
              const plan = btn.closest('.pricing-card').querySelector('h3').textContent;
              const action = btn.textContent;
              
              if (action.includes('Trial') || action.includes('Started')) {
                  // Simulate signup process
                  btn.textContent = 'Processing...';
                  btn.disabled = true;
                  
                  setTimeout(() => {
                      alert(\`Redirecting to signup for \${plan} plan...\`);
                      btn.textContent = action;
                      btn.disabled = false;
                  }, 1500);
              } else if (action.includes('Contact')) {
                  alert('Opening contact form for enterprise pricing...');
              }
          });
      });
      
      // FAQ accordion functionality
      const faqItems = document.querySelectorAll('.faq-item');
      
      faqItems.forEach(item => {
          const question = item.querySelector('h4');
          const answer = item.querySelector('p');
          
          // Initially hide answers
          answer.style.display = 'none';
          
          question.style.cursor = 'pointer';
          question.addEventListener('click', () => {
              const isVisible = answer.style.display === 'block';
              
              // Hide all answers
              faqItems.forEach(otherItem => {
                  otherItem.querySelector('p').style.display = 'none';
              });
              
              // Show clicked answer if it was hidden
              if (!isVisible) {
                  answer.style.display = 'block';
              }
          });
      });
  });`,
          instructions: "Create a pricing section with billing toggle, plan comparison, and FAQ section. Add interactive pricing toggle and form submissions.",
          previewUpdate: { showPricingSection: true }
        },
        {
          step: 5,
          title: "Final Call-to-Action & Footer",
          description: "Create a final conversion section and comprehensive footer with links and information.",
          concept: "Final Conversion & Site Navigation",
          htmlCode: `<section class="final-cta-section">
      <div class="container">
          <div class="final-cta">
              <div class="cta-content">
                  <h2>Ready to Transform Your Workflow?</h2>
                  <p>Join thousands of teams already using our platform to increase productivity and streamline operations.</p>
                  <div class="cta-features">
                      <div class="cta-feature">
                          <div class="feature-icon">⚡</div>
                          <span>14-day free trial</span>
                      </div>
                      <div class="cta-feature">
                          <div class="feature-icon">🔒</div>
                          <span>No credit card required</span>
                      </div>
                      <div class="cta-feature">
                          <div class="feature-icon">🚀</div>
                          <span>Setup in minutes</span>
                      </div>
                  </div>
                  <div class="cta-buttons">
                      <a href="#signup" class="btn-primary-large">Start Free Trial</a>
                      <a href="#demo" class="btn-secondary-large">Schedule Demo</a>
                  </div>
                  <div class="cta-trust">
                      <span>✓ Cancel anytime • ✓ No setup fees • ✓ Full access to all features</span>
                  </div>
              </div>
              <div class="cta-visual">
                  <div class="success-stats">
                      <div class="stat-item">
                          <div class="stat-number">98%</div>
                          <div class="stat-label">Customer Satisfaction</div>
                      </div>
                      <div class="stat-item">
                          <div class="stat-number">4.9/5</div>
                          <div class="stat-label">Average Rating</div>
                      </div>
                      <div class="stat-item">
                          <div class="stat-number">24/7</div>
                          <div class="stat-label">Customer Support</div>
                      </div>
                  </div>
              </div>
          </div>
      </div>
  </section>
  
  <footer class="footer">
      <div class="container">
          <div class="footer-content">
              <div class="footer-section">
                  <div class="footer-logo">
                      <h3>ProductX</h3>
                      <p>Revolutionizing workflow automation with AI-powered solutions.</p>
                  </div>
                  <div class="social-links">
                      <a href="#" class="social-link">Twitter</a>
                      <a href="#" class="social-link">LinkedIn</a>
                      <a href="#" class="social-link">GitHub</a>
                      <a href="#" class="social-link">YouTube</a>
                  </div>
              </div>
  
              <div class="footer-section">
                  <h4>Product</h4>
                  <ul>
                      <li><a href="#features">Features</a></li>
                      <li><a href="#pricing">Pricing</a></li>
                      <li><a href="#security">Security</a></li>
                      <li><a href="#integrations">Integrations</a></li>
                      <li><a href="#api">API</a></li>
                  </ul>
              </div>
  
              <div class="footer-section">
                  <h4>Company</h4>
                  <ul>
                      <li><a href="#about">About</a></li>
                      <li><a href="#careers">Careers</a></li>
                      <li><a href="#press">Press</a></li>
                      <li><a href="#blog">Blog</a></li>
                      <li><a href="#contact">Contact</a></li>
                  </ul>
              </div>
  
              <div class="footer-section">
                  <h4>Resources</h4>
                  <ul>
                      <li><a href="#docs">Documentation</a></li>
                      <li><a href="#help">Help Center</a></li>
                      <li><a href="#community">Community</a></li>
                      <li><a href="#webinars">Webinars</a></li>
                      <li><a href="#status">System Status</a></li>
                  </ul>
              </div>
  
              <div class="footer-section">
                  <h4>Legal</h4>
                  <ul>
                      <li><a href="#privacy">Privacy Policy</a></li>
                      <li><a href="#terms">Terms of Service</a></li>
                      <li><a href="#cookies">Cookie Policy</a></li>
                      <li><a href="#gdpr">GDPR</a></li>
                      <li><a href="#security">Security</a></li>
                  </ul>
              </div>
          </div>
  
          <div class="footer-bottom">
              <div class="newsletter-signup">
                  <h4>Stay Updated</h4>
                  <p>Get the latest updates and product news delivered to your inbox.</p>
                  <div class="newsletter-form">
                      <input type="email" placeholder="Enter your email" id="newsletterEmail">
                      <button id="newsletterBtn">Subscribe</button>
                  </div>
              </div>
  
              <div class="footer-legal">
                  <p>&copy; 2024 ProductX. All rights reserved.</p>
                  <div class="legal-links">
                      <a href="#privacy">Privacy</a>
                      <a href="#terms">Terms</a>
                      <a href="#cookies">Cookies</a>
                  </div>
              </div>
          </div>
  
          <div class="footer-awards">
              <div class="award">
                  <div class="award-icon">🏆</div>
                  <div class="award-text">
                      <div class="award-title">Best SaaS Product 2024</div>
                      <div class="award-source">TechCrunch</div>
                  </div>
              </div>
              <div class="award">
                  <div class="award-icon">⭐</div>
                  <div class="award-text">
                      <div class="award-title">Highest Rated Workflow Tool</div>
                      <div class="award-source">G2 Crowd</div>
                  </div>
              </div>
              <div class="award">
                  <div class="award-icon">🔒</div>
                  <div class="award-text">
                      <div class="award-title">Most Secure Platform</div>
                      <div class="award-source">Security Weekly</div>
                  </div>
              </div>
          </div>
      </div>
  </footer>`,
          cssCode: `.final-cta-section {
      padding: 100px 0;
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
      color: var(--white);
  }
  
  .final-cta {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 4rem;
      align-items: center;
  }
  
  .cta-content h2 {
      font-size: 3rem;
      margin-bottom: 1rem;
      line-height: 1.2;
  }
  
  .cta-content p {
      font-size: 1.2rem;
      margin-bottom: 2rem;
      opacity: 0.9;
  }
  
  .cta-features {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
      margin-bottom: 2.5rem;
  }
  
  .cta-feature {
      display: flex;
      align-items: center;
      gap: 0.8rem;
  }
  
  .cta-feature .feature-icon {
      font-size: 1.5rem;
  }
  
  .cta-buttons {
      display: flex;
      gap: 1rem;
      margin-bottom: 1.5rem;
  }
  
  .cta-trust {
      font-size: 0.9rem;
      opacity: 0.8;
  }
  
  .cta-visual {
      text-align: center;
  }
  
  .success-stats {
      background: rgba(255, 255, 255, 0.1);
      padding: 2rem;
      border-radius: 12px;
      backdrop-filter: blur(10px);
  }
  
  .stat-item {
      margin-bottom: 1.5rem;
  }
  
  .stat-item:last-child {
      margin-bottom: 0;
  }
  
  .stat-number {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
  }
  
  .stat-label {
      font-size: 0.9rem;
      opacity: 0.9;
  }
  
  .footer {
      background: #1f2937;
      color: #9ca3af;
      padding: 4rem 0 2rem;
  }
  
  .footer-content {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
      gap: 3rem;
      margin-bottom: 3rem;
  }
  
  .footer-section h4 {
      color: var(--white);
      margin-bottom: 1rem;
      font-size: 1.1rem;
  }
  
  .footer-section ul {
      list-style: none;
      padding: 0;
  }
  
  .footer-section ul li {
      margin-bottom: 0.5rem;
  }
  
  .footer-section ul li a {
      color: #9ca3af;
      text-decoration: none;
      transition: color 0.3s ease;
  }
  
  .footer-section ul li a:hover {
      color: var(--primary-color);
  }
  
  .footer-logo h3 {
      color: var(--white);
      margin-bottom: 0.5rem;
  }
  
  .footer-logo p {
      margin-bottom: 1rem;
      line-height: 1.5;
  }
  
  .social-links {
      display: flex;
      gap: 1rem;
  }
  
  .social-link {
      color: #9ca3af;
      text-decoration: none;
      padding: 0.5rem;
      border-radius: 4px;
      transition: all 0.3s ease;
  }
  
  .social-link:hover {
      color: var(--white);
      background: var(--primary-color);
  }
  
  .footer-bottom {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 3rem;
      padding-top: 2rem;
      border-top: 1px solid #374151;
      align-items: start;
  }
  
  .newsletter-signup h4 {
      color: var(--white);
      margin-bottom: 0.5rem;
  }
  
  .newsletter-signup p {
      margin-bottom: 1rem;
      line-height: 1.5;
  }
  
  .newsletter-form {
      display: flex;
      gap: 0.5rem;
  }
  
  .newsletter-form input {
      flex: 1;
      padding: 0.8rem;
      border: none;
      border-radius: 4px;
      background: #374151;
      color: var(--white);
  }
  
  .newsletter-form input::placeholder {
      color: #9ca3af;
  }
  
  .newsletter-form button {
      padding: 0.8rem 1.5rem;
      background: var(--primary-color);
      color: var(--white);
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: background 0.3s ease;
  }
  
  .newsletter-form button:hover {
      background: #5855eb;
  }
  
  .footer-legal {
      text-align: right;
  }
  
  .footer-legal p {
      margin-bottom: 0.5rem;
  }
  
  .legal-links {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
  }
  
  .legal-links a {
      color: #9ca3af;
      text-decoration: none;
      font-size: 0.9rem;
      transition: color 0.3s ease;
  }
  
  .legal-links a:hover {
      color: var(--primary-color);
  }
  
  .footer-awards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-top: 3rem;
      padding-top: 2rem;
      border-top: 1px solid #374151;
  }
  
  .award {
      display: flex;
      align-items: center;
      gap: 1rem;
  }
  
  .award-icon {
      font-size: 2rem;
  }
  
  .award-title {
      font-weight: 600;
      color: var(--white);
      margin-bottom: 0.2rem;
  }
  
  .award-source {
      font-size: 0.9rem;
      color: #9ca3af;
  }
  
  @media (max-width: 768px) {
      .final-cta {
          grid-template-columns: 1fr;
          text-align: center;
          gap: 2rem;
      }
      
      .cta-features {
          grid-template-columns: 1fr;
          gap: 1rem;
      }
      
      .footer-content {
          grid-template-columns: 1fr;
          gap: 2rem;
      }
      
      .footer-bottom {
          grid-template-columns: 1fr;
          gap: 2rem;
          text-align: center;
      }
      
      .legal-links {
          justify-content: center;
      }
      
      .footer-awards {
          grid-template-columns: 1fr;
          text-align: center;
      }
  }`,
          jsCode: `// Final CTA and footer interactions
  document.addEventListener('DOMContentLoaded', () => {
      // Newsletter signup
      const newsletterBtn = document.getElementById('newsletterBtn');
      const newsletterEmail = document.getElementById('newsletterEmail');
      
      newsletterBtn.addEventListener('click', () => {
          const email = newsletterEmail.value;
          
          if (!email) {
              alert('Please enter your email address');
              return;
          }
          
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
              alert('Please enter a valid email address');
              return;
          }
          
          // Simulate signup
          newsletterBtn.textContent = 'Subscribing...';
          newsletterBtn.disabled = true;
          
          setTimeout(() => {
              alert('Thank you for subscribing! Check your email for confirmation.');
              newsletterEmail.value = '';
              newsletterBtn.textContent = 'Subscribe';
              newsletterBtn.disabled = false;
          }, 1500);
      });
      
      // CTA button animations
      const ctaButtons = document.querySelectorAll('.btn-primary-large, .btn-secondary-large');
      
      ctaButtons.forEach(btn => {
          btn.addEventListener('mouseenter', () => {
              btn.style.transform = 'translateY(-3px) scale(1.05)';
          });
          
          btn.addEventListener('mouseleave', () => {
              btn.style.transform = 'translateY(0) scale(1)';
          });
          
          btn.addEventListener('click', () => {
              const action = btn.textContent;
              
              if (action.includes('Trial')) {
                  // Simulate signup redirect
                  btn.textContent = 'Redirecting...';
                  setTimeout(() => {
                      alert('Redirecting to signup page...');
                      btn.textContent = action;
                  }, 1000);
              } else if (action.includes('Demo')) {
                  alert('Opening demo booking calendar...');
              }
          });
      });
      
      // Animate success stats on scroll
      const successStats = document.querySelector('.success-stats');
      
      if (successStats) {
          const observer = new IntersectionObserver((entries) => {
              entries.forEach(entry => {
                  if (entry.isIntersecting) {
                      const stats = entry.target.querySelectorAll('.stat-number');
                      
                      stats.forEach((stat, index) => {
                          setTimeout(() => {
                              stat.style.opacity = '1';
                              stat.style.transform = 'scale(1)';
                          }, index * 200);
                      });
                      
                      observer.unobserve(entry.target);
                  }
              });
          }, { threshold: 0.5 });
          
          const statItems = successStats.querySelectorAll('.stat-item');
          statItems.forEach(item => {
              const statNumber = item.querySelector('.stat-number');
              statNumber.style.opacity = '0';
              statNumber.style.transform = 'scale(0.5)';
              statNumber.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          });
          
          observer.observe(successStats);
      }
      
      // Footer link smooth scrolling
      document.querySelectorAll('footer a[href^="#"]').forEach(anchor => {
          anchor.addEventListener('click', function (e) {
              const targetId = this.getAttribute('href');
              if (targetId !== '#') {
                  e.preventDefault();
                  const targetSection = document.querySelector(targetId);
                  if (targetSection) {
                      targetSection.scrollIntoView({
                          behavior: 'smooth',
                          block: 'start'
                      });
                  }
              }
          });
      });
  });`,
          instructions: "Create a final call-to-action section and comprehensive footer with newsletter signup, social links, and legal information. Add smooth scrolling and interactive elements.",
          previewUpdate: { showFinalCTASection: true }
        },
        {
          step: 6,
          title: "Practice Task: Optimize Landing Page",
          description: "Apply conversion optimization techniques, A/B testing principles, and performance improvements.",
          concept: "Conversion Optimization & Performance",
          htmlCode: `<!-- Landing page optimization techniques -->
  <!-- A/B testing variations, conversion tracking -->
  <!-- Performance optimizations, accessibility improvements -->`,
          cssCode: `/* Optimized styles for better conversion */
  /* Improved loading performance, mobile optimization */
  /* Accessibility enhancements, user experience improvements */`,
          jsCode: `// Implement landing page optimizations:
  // - Conversion tracking and analytics
  // - A/B testing framework
  // - Performance monitoring
  // - Accessibility improvements
  // - Progressive loading techniques
  // - User behavior tracking
  // - Heatmap integration
  // - Form optimization
  // - Call-to-action testing
  // - Landing page speed optimization
  // - Mobile-first responsive design
  // - Cross-browser compatibility
  // - SEO optimization techniques`,
          instructions: "Optimize the landing page for maximum conversions. Implement A/B testing, performance monitoring, accessibility improvements, and advanced optimization techniques.",
          previewUpdate: { showLandingOptimization: true }
        }
      ]
    }
  ];

const WebDevTasks: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  const [selectedTask, setSelectedTask] = useState<WebDevTask | null>(null);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<number>(0);
  const [previewHtml, setPreviewHtml] = useState<string>('');
  const [previewCss, setPreviewCss] = useState<string>('');
  const [previewJs, setPreviewJs] = useState<string>('');
  const safeCurrentStep = Math.min(currentStep, (selectedTask?.steps?.length || 1) - 1);
  const currentStepData = selectedTask?.steps?.[safeCurrentStep];

  const handleTaskSelect = (task: WebDevTask) => {
    setSelectedTask(task);
    setCurrentStep(0);
    setActiveTab(0);
  };

  const handleNext = () => {
    if (selectedTask && safeCurrentStep < selectedTask.totalSteps - 1 && selectedTask.steps[safeCurrentStep + 1]) {
      setCurrentStep(currentStep + 1);
      setActiveTab(0);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setActiveTab(0);
    }
  };

  const updatePreview = (step: WebDevStep) => {
    setPreviewHtml(step.htmlCode);
    setPreviewCss(step.cssCode);
    setPreviewJs(step.jsCode);
  };

  // Call updatePreview when step changes
  React.useEffect(() => {
    if (selectedTask && selectedTask.steps[currentStep]) {
      updatePreview(selectedTask.steps[currentStep]);
    }
  }, [selectedTask, currentStep]);

  // Function to create preview iframe content
  const getPreviewContent = () => {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Preview</title>
        <style>
          body { margin: 0; padding: 10px; }
          ${previewCss}
        </style>
      </head>
      <body>
        ${previewHtml}
        <script>
          try {
            ${previewJs}
          } catch (error) {
            console.error('JavaScript Error:', error);
          }
        </script>
      </body>
      </html>
    `;
  };

  return (
    <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
      <Typography variant="h4" gutterBottom sx={{ fontSize: { xs: '1.5rem', sm: '2rem', md: '2.125rem' } }}>
        Web Development Tasks
      </Typography>

      {!selectedTask ? (
        <Grid container spacing={{ xs: 2, sm: 3 }}>
          {webDevTasks.map((task) => (
            <Grid item xs={12} sm={6} md={6} lg={4} key={task.id}>
              <Card 
                sx={{ 
                  cursor: 'pointer',
                  transition: 'transform 0.2s',
                  '&:hover': { transform: 'translateY(-4px)' }
                }}
                onClick={() => handleTaskSelect(task)}
              >
                <CardContent>
                  <Box display="flex" alignItems="center" mb={2} flexWrap="wrap">
                    {task.icon}
                    <Typography variant="h6" sx={{ ml: 1, fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                      {task.title}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" mb={2}>
                    {task.description}
                  </Typography>
                  <Box display="flex" gap={1} mb={2}>
                    <Chip 
                      label={task.difficulty} 
                      color={
                        task.difficulty === 'Beginner' ? 'success' :
                        task.difficulty === 'Intermediate' ? 'warning' : 'error'
                      }
                      size="small"
                    />
                    <Chip label={task.category} size="small" />
                  </Box>
                  <Box display="flex" flexWrap="wrap" gap={1}>
                    {task.technologies.map((tech) => (
                      <Chip key={tech} label={tech} size="small" variant="outlined" />
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box>
          <Box display="flex" alignItems="center" mb={3} flexDirection={{ xs: 'column', sm: 'row' }} gap={{ xs: 1, sm: 2 }}>
            <Button 
              startIcon={<NavigateBefore />}
              onClick={() => setSelectedTask(null)}
              size={isMobile ? 'small' : 'medium'}
              fullWidth={isMobile}
            >
              Back to Tasks
            </Button>
            <Typography variant="h5" sx={{ ml: { xs: 0, sm: 2 }, fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem' }, textAlign: { xs: 'center', sm: 'left' }, width: { xs: '100%', sm: 'auto' } }}>
              {selectedTask.title}
            </Typography>
          </Box>

          <Box sx={{ 
            mb: { xs: 2, sm: 4 },
            overflowX: { xs: 'auto', sm: 'visible' },
            width: '100%',
            '&::-webkit-scrollbar': {
              height: '6px'
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: 'rgba(0,0,0,0.2)',
              borderRadius: '3px'
            }
          }}>
            <Stepper 
              activeStep={currentStep} 
              sx={{ 
                pb: 2,
                width: { xs: 'max-content', sm: '100%' },
                minWidth: { xs: '100%', sm: 'auto' },
                '& .MuiStep-root': {
                  minWidth: { xs: '80px', sm: 'auto' },
                  flex: { xs: '0 0 auto', sm: '1' }
                },
                '& .MuiStepLabel-root': {
                  '& .MuiStepLabel-label': {
                    fontSize: { xs: '0.65rem', sm: '0.875rem', md: '1rem' },
                    lineHeight: { xs: 1.2, sm: 1.5 },
                    '&.Mui-active': {
                      fontSize: { xs: '0.7rem', sm: '0.9rem', md: '1rem' },
                      fontWeight: { xs: 600, sm: 500 }
                    },
                    '&.Mui-completed': {
                      fontSize: { xs: '0.65rem', sm: '0.875rem', md: '1rem' }
                    }
                  }
                },
                '& .MuiStepLabel-iconContainer': {
                  padding: { xs: '4px', sm: '8px' },
                  '& .MuiSvgIcon-root': {
                    fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem' }
                  }
                },
                '& .MuiStepConnector-root': {
                  display: { xs: 'block', sm: 'block' },
                  '& .MuiStepConnector-line': {
                    borderTopWidth: { xs: '2px', sm: '1px' },
                    minWidth: { xs: '20px', sm: 'auto' }
                  }
                }
              }}
              orientation={isMobile ? 'vertical' : 'horizontal'}
            >
              {Array.from({ length: selectedTask.totalSteps }, (_, index) => (
                <Step key={index}>
                  <StepLabel
                    sx={{
                      '& .MuiStepLabel-labelContainer': {
                        maxWidth: { xs: 'none', sm: '150px', md: '200px' }
                      }
                    }}
                  >
                    {isMobile ? (
                      <Box
                        sx={{
                          fontSize: '0.7rem',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          maxWidth: { xs: '120px', sm: 'none' },
                          textAlign: { xs: 'left', sm: 'center' }
                        }}
                      >
                        {selectedTask.steps[index]?.title || `Step ${index + 1}`}
                      </Box>
                    ) : (
                      <Box
                        sx={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          maxWidth: { sm: '150px', md: '200px' }
                        }}
                      >
                        {selectedTask.steps[index]?.title || `Step ${index + 1}`}
                      </Box>
                    )}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>

          <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ flexDirection: { xs: 'column', md: 'row' } }}>
            <Grid item xs={12} md={6} sx={{ order: { xs: 1, md: 1 } }}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                    {currentStepData?.concept || 'Step Not Available'}
                  </Typography>
                  <Typography variant="body1" paragraph sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}>
                    {currentStepData?.description || 'This step content is coming soon. Please check back later.'}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
                    {currentStepData?.instructions || 'Step instructions will be available once content is added.'}
                  </Typography>
                </CardContent>
              </Card>

              <Box mt={2}>
                <Tabs 
                  value={activeTab} 
                  onChange={(_, newValue) => setActiveTab(newValue)}
                  variant={isMobile ? 'scrollable' : 'standard'}
                  scrollButtons={isMobile ? 'auto' : false}
                  sx={{ 
                    '& .MuiTab-root': { 
                      fontSize: { xs: '0.75rem', sm: '0.875rem' },
                      minWidth: { xs: 60, sm: 72 },
                      padding: { xs: '8px 12px', sm: '12px 16px' }
                    } 
                  }}
                >
                  <Tab label="HTML" />
                  <Tab label="CSS" />
                  <Tab label="JavaScript" />
                </Tabs>
                <Paper sx={{ mt: 1, p: { xs: 1, sm: 2 }, maxHeight: { xs: 300, sm: 400 }, overflow: 'auto' }}>
                  <Typography component="pre" sx={{ fontSize: { xs: '0.7rem', sm: '0.8rem' }, fontFamily: 'monospace', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                    {currentStepData ? (
                      <>
                        {activeTab === 0 && currentStepData.htmlCode}
                        {activeTab === 1 && currentStepData.cssCode}
                        {activeTab === 2 && currentStepData.jsCode}
                      </>
                    ) : (
                      'Code content will be available once this step is implemented.'
                    )}
                  </Typography>
                </Paper>
              </Box>
            </Grid>

            <Grid item xs={12} md={6} sx={{ order: { xs: 2, md: 2 } }}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                    Live Preview
                  </Typography>
                  <Box 
                    sx={{ 
                      height: { xs: 300, sm: 400 }, 
                      border: '1px solid', 
                      borderColor: 'grey.300',
                      borderRadius: 1,
                      overflow: 'hidden',
                      width: '100%'
                    }}
                  >
                    {currentStepData && (currentStepData.htmlCode || currentStepData.cssCode || currentStepData.jsCode) ? (
                      <iframe
                        srcDoc={getPreviewContent()}
                        style={{
                          width: '100%',
                          height: '100%',
                          border: 'none',
                          backgroundColor: 'white'
                        }}
                        title="Live Preview"
                        sandbox="allow-scripts"
                      />
                    ) : (
                      <Box 
                        sx={{ 
                          height: '100%',
                          bgcolor: 'grey.100', 
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          p: 2
                        }}
                      >
                        <Typography variant="body2" color="text.secondary" align="center">
                          {currentStepData ? 'Preview will show the current step\'s implementation' : 'Step content is coming soon'}
                        </Typography>
                      </Box>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Box 
            display="flex" 
            justifyContent="space-between" 
            mt={3}
            flexDirection={{ xs: 'column', sm: 'row' }}
            gap={{ xs: 2, sm: 0 }}
          >
            <Button
              variant="outlined"
              startIcon={<NavigateBefore />}
              onClick={handlePrevious}
              disabled={currentStep === 0}
              fullWidth={isMobile}
              size={isMobile ? 'medium' : 'large'}
            >
              Previous
            </Button>
            <Button
              variant="contained"
              endIcon={<NavigateNext />}
              onClick={handleNext}
              disabled={!currentStepData || currentStep >= selectedTask.totalSteps - 1 || !selectedTask.steps[currentStep + 1]}
              fullWidth={isMobile}
              size={isMobile ? 'medium' : 'large'}
            >
              Next Step
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default WebDevTasks;