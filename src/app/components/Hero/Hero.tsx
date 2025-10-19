import React from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight } from 'lucide-react';
import styles from './Hero.module.css';

const Hero: React.FC = () => {
  return (
    <section id="home" className={styles.hero}>
      <div className="container">
        <div className={styles.heroContent}>
          <motion.div
            className={styles.heroText}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.studioBadge}>
              <span>STUDIO QUALITY</span>
            </div>
            
            <h1 className={styles.heroTitle}>
              Beyond Creativity
            </h1>
            
            <p className={styles.heroSubtitle}>
              Elevate your brand with stunning video production that tells your story with impact.
              Transform your vision into motion.
            </p>
            
            <div className={styles.heroButtons}>
              <motion.a
                href="#contact"
                className="btn btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get a Free Quote <ArrowRight size={16} />
              </motion.a>
              
              <motion.a
                href="#portfolio"
                className="btn btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Play size={16} />
                View Our Work
              </motion.a>
            </div>
          </motion.div>
          
          <motion.div
            className={styles.heroStats}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className={styles.statItem}>
              <motion.h3
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
              >
                500+
              </motion.h3>
              <p>PROJECTS</p>
            </div>
            
            <div className={styles.statItem}>
              <motion.h3
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7, type: "spring" }}
              >
                98%
              </motion.h3>
              <p>CLIENT SATISFACTION</p>
            </div>
            
            <div className={styles.statItem}>
              <motion.h3
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.9, type: "spring" }}
              >
                13+
              </motion.h3>
              <p>YEARS EXPERIENCE</p>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Background Elements - UPDATED */}
      <div className={styles.heroBackground}>
        <div className={styles.gradientOverlay}></div>
      </div>
    </section>
  );
};

export default Hero;
