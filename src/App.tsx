import { motion } from 'framer-motion';
import { Instagram, MapPin, Phone, Star, Check, ArrowRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const services = [
    { 
      title: 'Design Personalizado', 
      description: 'Mapeamento facial para encontrar o arco perfeito para o seu rosto.', 
      price: 'R$ 50,00',
      image: '/assets/serviços/Design Personalizado.webp'
    },
    { 
      title: 'Micropigmentação', 
      description: 'Técnica fio a fio para preenchimento natural e duradouro.', 
      price: 'R$ 450,00',
      image: '/assets/serviços/Micropigmentação.png'
    },
    { 
      title: 'Brow Lamination', 
      description: 'Alinhamento e volume para um olhar moderno e expressivo.', 
      price: 'R$ 120,00',
      image: '/assets/serviços/Brow Lamination.jpg'
    },
    { 
      title: 'Henna Premium', 
      description: 'Pigmentação de alta qualidade para realçar o design.', 
      price: 'R$ 70,00',
      image: '/assets/serviços/Henna Premium.webp'
    },
  ];

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo gold-text">MARCUS GAMA</div>
          
          <div className="mobile-menu-icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </div>

          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#home" onClick={() => setIsMenuOpen(false)}>Início</a></li>
            <li><a href="#about" onClick={() => setIsMenuOpen(false)}>Sobre</a></li>
            <li><a href="#services" onClick={() => setIsMenuOpen(false)}>Serviços</a></li>
            <li><a href="#gallery" onClick={() => setIsMenuOpen(false)}>Trabalhos</a></li>
            <li><a href="#contact" className="gold-button" onClick={() => setIsMenuOpen(false)}>Agendar</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-centered">
        <div className="hero-bg-accent"></div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="hero-content"
        >
          <motion.h4 
            initial={{ opacity: 0, letterSpacing: "2px" }}
            animate={{ opacity: 1, letterSpacing: "5px" }}
            transition={{ duration: 1, delay: 0.5 }}
            className="gold-text uppercase"
          >
            EXPERIÊNCIA DE LUXO
          </motion.h4>
          <h1>MARCUS GAMA</h1>
          <h2 className="hero-subtitle">Realce a sua beleza com <span className="gold-text shimmer">perfeição</span></h2>
          <p>Especialista com mais de 10 anos transformando olhares através do design personalizado e micropigmentação de alta precisão em Brasília.</p>
          <div className="hero-btns">
            <a href="#contact" className="gold-button main-cta">Agendar Consultoria</a>
            <a href="#services" className="outline-button secondary-cta">Explorar Serviços</a>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="about bg-dark">
        <div className="section-grid">
          <div className="about-image">
            <img src="/assets/perfil1-2/perfil 2.png" alt="Marcus Gama" className="profile-img" />
          </div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="about-text"
          >
            <h2 className="gold-text">Sobre Marcus Gama</h2>
            <p>Com mais de 10 anos de experiência e mais de 1000 micropigmentações realizadas, minha missão é elevar a autoestima de cada cliente através de um design personalizado e técnicas de última geração.</p>
            <ul className="perks">
              <li><Check className="gold-text" size={20} /> Atendimento Personalizado</li>
              <li><Check className="gold-text" size={20} /> Materiais de Alta Qualidade</li>
              <li><Check className="gold-text" size={20} /> Especialista Certificado</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="section-header">
          <h2 className="gold-text">Nossos Serviços</h2>
          <p>Técnicas exclusivas para o seu olhar</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="service-card gold-border"
            >
              <div className="service-image">
                <img src={service.image} alt={service.title} />
              </div>
              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="price gold-text">{service.price}</div>
              </div>
              <ArrowRight className="card-arrow gold-text" size={24} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="gallery bg-dark">
        <div className="section-header">
          <h2 className="gold-text">Trabalhos Realizados</h2>
          <p>Resultados que encantam</p>
        </div>
        <div className="gallery-grid">
          {[
            'WhatsApp Image 2026-03-31 at 17.46.49.jpeg',
            'WhatsApp Image 2026-03-31 at 17.47.24.jpeg',
            'WhatsApp Image 2026-03-31 at 17.48.39.jpeg',
            'WhatsApp Image 2026-03-31 at 17.49.18.jpeg',
            'WhatsApp Image 2026-03-31 at 17.50.07.jpeg',
            'WhatsApp Image 2026-03-31 at 17.50.53.jpeg'
          ].sort(() => Math.random() - 0.5).map((imgName, i) => (
            <div key={i} className="gallery-item">
              <img src={`/assets/trabalhos-realizados/${imgName}`} alt={`Trabalho ${i + 1}`} className="gallery-img" />
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="section-header">
          <h2 className="gold-text">Depoimentos</h2>
          <p>O que nossas clientes dizem sobre a experiência Marcus Gama</p>
        </div>
        <div className="testimonials-grid">
          {[
            { name: "Mariana Silva", text: "O trabalho do Marcus é impecável! Minhas sobrancelhas ficaram perfeitas e muito naturais. O melhor profissional da região." },
            { name: "Ana Beatriz", text: "Fiz a micropigmentação e o resultado superou todas as minhas expectativas. O atendimento é de puro luxo e muita técnica." },
            { name: "Juliana Costa", text: "O Marcus tem um olhar clínico fantástico. Ele conseguiu harmonizar meu rosto de uma forma que eu nunca imaginei ser possível." },
            { name: "Camila Oliveira", text: "Ambiente maravilhoso e profissional extremamente capacitado. Senti muita segurança desde a primeira conversa no WhatsApp." },
            { name: "Letícia Mendes", text: "Brow Lamination nota mil! Meus fios ficaram alinhados e com um volume incrível. Não troco por nada!" },
            { name: "Fernanda Rocha", text: "A precisão do Marcus no design personalizado é algo surreal. Cada detalhe é pensado para valorizar nosso olhar." },
            { name: "Beatriz Santos", text: "Excelente profissional! Pontual, higiênico e muito detalhista. Vale cada centavo pelo resultado e confiança." }
          ].map((testimonial, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="testimonial-card gold-border"
            >
              <div className="stars">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={14} fill="#D4AF37" className="gold-text" />)}
              </div>
              <p>"{testimonial.text}"</p>
              <span className="client-name">- {testimonial.name}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact bg-dark">
        <div className="contact-container">
          <div className="contact-info">
            <h2 className="gold-text">Agende sua transformação</h2>
            <p>Entre em contato pelo WhatsApp e garanta seu horário.</p>
            <div className="info-item">
              <Phone className="gold-text" />
              <span>(61) 98427-2717</span>
            </div>
            <div className="info-item">
              <MapPin className="gold-text" />
              <span>Brasília, DF</span>
            </div>
            <div className="social-icons">
              <a href="https://www.instagram.com/marcusgamamicro/" target="_blank" rel="noopener noreferrer" className="gold-border"><Instagram /></a>
            </div>
          </div>
          <div className="booking-cta">
            <a href="https://wa.me/5561984272717?text=Olá%20Marcus,%20vi%20seu%20site%20e%20gostaria%20de%20agendar%20um%20horário%20para%20realçar%20minhas%20sobrancelhas!" target="_blank" rel="noopener noreferrer" className="whatsapp-button">
              Falar pelo WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="logo gold-text">MARCUS GAMA</div>
          <p>&copy; 2024 Marcus Gama Design de Sobrancelhas. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
