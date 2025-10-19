import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Testimonials.module.css';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
  rating: number;
  text: string;
  project: string;
}

const Testimonials: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Ace Magic',
      role: 'Card Trick Master',
      company: 'Magic & Entertainment',
      image: '/clients/ace-magic.jpg',
      rating: 5,
      text: 'Beyond Creativity captured the artistry of my card tricks like no one else. Their creative approach to filming made my performances look absolutely magical. The videos have significantly increased my bookings and online presence.',
      project: 'Magic Performance Videos'
    },
    {
      id: 2,
      name: 'Lucas Home',
      role: 'Director & Artist',
      company: 'Lucas Home Series',
      image: '/clients/lucas-home.jpg',
      rating: 5,
      text: 'Working with Director Nosh and his team was an absolute pleasure. Their attention to detail and creative approach brought my series to life in ways I never imagined. Professional, punctual, and incredibly talented.',
      project: 'Series Production'
    },
    {
      id: 3,
      name: 'Rafiq Mailos',
      role: 'Beat Maker',
      company: 'The 3 Waves',
      image: '/clients/rafiq-mailos.jpg',
      rating: 5,
      text: 'The video production for our beat-making sessions was outstanding. Beyond Creativity captured the essence of our creative process and delivered content that truly represents our brand. Highly recommended for any artistic project.',
      project: 'Creative Session Coverage'
    },
    {
      id: 4,
      name: 'Smith Juma',
      role: 'Actor',
      company: 'Film Industry',
      image: '/clients/smith-juma.jpg',
      rating: 5,
      text: 'The showreel Beyond Creativity produced for me has been instrumental in landing new acting roles. They understood my brand and created a compelling narrative that showcases my range as an actor. Exceptional work!',
      project: 'Actor Showreel'
    },
    {
      id: 5,
      name: 'Sakwe',
      role: 'Actor & Musician',
      company: 'Entertainment Industry',
      image: '/clients/sakwe.jpg',
      rating: 5,
      text: 'As both an actor and musician, I needed videos that could showcase both my talents. Beyond Creativity delivered beyond expectations, creating content that perfectly represents my diverse artistic abilities.',
      project: 'Music Video & Showreel'
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => 
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const goToTestimonial = (index: number) => {
    setCurrentTestimonial(index);
  };

  return (
    <section id="testimonials" className={`section ${styles.testimonials}`}>
      <div className="container">
        <motion.div
          className={styles.testimonialsHeader}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Client Testimonials</h2>
          <p className={styles.testimonialsSubtitle}>
            Don't just take our word for it. Here's what our clients have to say about their experience working with us.
          </p>
        </motion.div>

        {/* Stats Banner */}
        <motion.div
          className={styles.statsBanner}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className={styles.statItem}>
            <div className={styles.rating}>
              <span className={styles.ratingNumber}>4.9</span>
              <div className={styles.stars}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>
              <span className={styles.ratingText}>out of 5</span>
            </div>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>100+</span>
            <span className={styles.statLabel}>Projects Completed</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>98%</span>
            <span className={styles.statLabel}>Would Recommend</span>
          </div>
        </motion.div>

        {/* Testimonial Carousel */}
        <div 
          className={styles.carouselContainer}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial}
              className={styles.testimonialCard}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
            >
              <Quote className={styles.quoteIcon} size={32} />
              
              <div className={styles.testimonialContent}>
                <p className={styles.testimonialText}>
                  "{testimonials[currentTestimonial].text}"
                </p>
                
                <div className={styles.clientInfo}>
                  <div className={styles.clientImage}>
                    <img 
                      src={testimonials[currentTestimonial].image} 
                      alt={testimonials[currentTestimonial].name}
                      className={styles.clientPhoto}
                    />
                  </div>
                  <div className={styles.clientDetails}>
                    <h4 className={styles.clientName}>
                      {testimonials[currentTestimonial].name}
                    </h4>
                    <p className={styles.clientRole}>
                      {testimonials[currentTestimonial].role}
                    </p>
                    <p className={styles.clientCompany}>
                      {testimonials[currentTestimonial].company}
                    </p>
                    <p className={styles.clientProject}>
                      Project: {testimonials[currentTestimonial].project}
                    </p>
                  </div>
                </div>

                <div className={styles.ratingStars}>
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className={styles.carouselControls}>
            <button
              className={styles.controlButton}
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            
            <div className={styles.carouselDots}>
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.dot} ${
                    index === currentTestimonial ? styles.active : ''
                  }`}
                  onClick={() => goToTestimonial(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <button
              className={styles.controlButton}
              onClick={nextTestimonial}
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          className={styles.ctaSection}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className={styles.ctaContent}>
            <h3>Ready to Create Something Amazing?</h3>
            <p>
              Join our growing list of satisfied clients and let us bring your vision to life 
              with professional video production that makes an impact.
            </p>
            <motion.a
              href="#contact"
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Project
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
