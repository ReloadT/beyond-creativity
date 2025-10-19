import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Instagram, 
  Youtube,
  Send,
  ArrowUp,
  Facebook
} from 'lucide-react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      // Simulate API call
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    'Corporate Videos',
    'Event Coverage',
    'Documentaries',
    'Commercials',
    'Social Media Content',
    'Post-Production'
  ];

  const socialLinks = [
    { 
      icon: Instagram, 
      href: 'https://www.instagram.com/noshlarnah?igsh=ZWdlYzZhOHE5bWI=', 
      label: 'Instagram' 
    },
    { 
      icon: Facebook, 
      href: 'https://www.facebook.com/raenoshlar', 
      label: 'Facebook' 
    },
    { 
      icon: Youtube, 
      href: '#', 
      label: 'YouTube' 
    }
  ];

  return (
    <footer id="contact" style={{
      background: '#000000',
      color: '#ffffff',
      paddingTop: '4rem',
      marginTop: '4rem'
    }}>
      <div className="container">
        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1.5fr',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              marginBottom: '1rem'
            }}>Beyond Creativity</h3>
            <p style={{
              lineHeight: '1.6',
              opacity: '0.8',
              marginBottom: '1.5rem',
              maxWidth: '300px'
            }}>
              Transforming visions into compelling visual stories that captivate audiences 
              and elevate brands to new heights.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', opacity: '0.8' }}>
                <Mail size={18} />
                <span>noshlar18@gmail.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', opacity: '0.8' }}>
                <Phone size={18} />
                <span>+265 983 37 82 23</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', opacity: '0.8' }}>
                <MapPin size={18} />
                <span>Kanjedza, Blantyre, Malawi</span>
              </div>
            </div>

            {/* Social Links */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease'
                  }}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#ff3366';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              marginBottom: '1.5rem'
            }}>Quick Links</h4>
            <ul style={{
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}>
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    style={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      fontSize: '0.875rem'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#ff3366';
                      e.currentTarget.style.paddingLeft = '0.5rem';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)';
                      e.currentTarget.style.paddingLeft = '0';
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              marginBottom: '1.5rem'
            }}>Our Services</h4>
            <ul style={{
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}>
              {services.map((service) => (
                <li key={service}>
                  <a 
                    href="#services"
                    style={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      fontSize: '0.875rem'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#ff3366';
                      e.currentTarget.style.paddingLeft = '0.5rem';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)';
                      e.currentTarget.style.paddingLeft = '0';
                    }}
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              marginBottom: '1.5rem'
            }}>Stay Updated</h4>
            <p style={{
              opacity: '0.8',
              marginBottom: '1.5rem',
              lineHeight: '1.6',
              fontSize: '0.875rem'
            }}>
              Subscribe to our newsletter for the latest projects and insights.
            </p>
            
            <form onSubmit={handleSubscribe} style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <div style={{
                position: 'relative',
                display: 'flex',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                overflow: 'hidden'
              }}>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    flex: '1',
                    background: 'transparent',
                    border: 'none',
                    padding: '0.75rem 1rem',
                    color: '#ffffff',
                    fontSize: '0.875rem'
                  }}
                  required
                />
                <motion.button
                  type="submit"
                  style={{
                    background: '#ff3366',
                    border: 'none',
                    padding: '0.75rem',
                    color: '#ffffff',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={isSubscribed}
                  onMouseEnter={(e) => {
                    if (!isSubscribed) {
                      e.currentTarget.style.background = '#ff1a5e';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSubscribed) {
                      e.currentTarget.style.background = '#ff3366';
                    }
                  }}
                >
                  <Send size={18} />
                </motion.button>
              </div>
              
              <AnimatePresence>
                {isSubscribed && (
                  <motion.p
                    style={{
                      color: '#ff3366',
                      fontSize: '0.875rem',
                      fontWeight: '600'
                    }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    Thank you for subscribing!
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>

        {/* Footer Bottom */}
        <motion.div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '2rem 0'
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2rem',
              fontSize: '0.875rem',
              opacity: '0.8'
            }}>
              <span>© 2025 Beyond Creativity. All rights reserved.</span>
              <div style={{ display: 'flex', gap: '1.5rem' }}>
                <a href="#" style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'all 0.3s ease'
                }}>Privacy Policy</a>
                <a href="#" style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'all 0.3s ease'
                }}>Terms of Service</a>
              </div>
            </div>
            
            <motion.button
              onClick={scrollToTop}
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: '#ff3366',
                border: 'none',
                color: '#ffffff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease'
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Scroll to top"
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#ff1a5e';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#ff3366';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <ArrowUp size={20} />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 1024px) {
          .container > div:first-child {
            grid-template-columns: 1fr 1fr !important;
            gap: 2rem !important;
          }
        }
        
        @media (max-width: 768px) {
          .container > div:first-child {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          
          .container > div:last-child > div {
            flex-direction: column !important;
            gap: 1.5rem !important;
            text-align: center !important;
          }
          
          .container > div:last-child > div > div:first-child {
            flex-direction: column !important;
            gap: 1rem !important;
          }
        }
        
        @media (max-width: 480px) {
          .container > div:first-child {
            gap: 1.5rem !important;
          }
          
          .container > div:first-child > div:first-child {
            text-align: center !important;
            align-items: center !important;
          }
          
          .container > div:first-child > div:first-child > div:last-child {
            justify-content: center !important;
          }
          
          .container > div:first-child > div {
            text-align: center !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
