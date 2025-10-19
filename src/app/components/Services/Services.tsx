import React from 'react';
import { motion } from 'framer-motion';
import { Video, Camera, Users, Film, Edit3, Share2 } from 'lucide-react';
import styles from './Services.module.css';

const Services: React.FC = () => {
  const services = [
    {
      icon: Video,
      title: 'Corporate Videos',
      description: 'Professional videos tailored for corporate branding and communication. Perfect for company profiles, training materials, and internal communications.',
      features: ['Brand Storytelling', 'Training Videos', 'Company Profiles', 'Internal Communications']
    },
    {
      icon: Camera,
      title: 'Event Coverage',
      description: 'Capturing your events with high-quality video production. From corporate events to private celebrations, we preserve your special moments.',
      features: ['Corporate Events', 'Private Functions', 'Live Streaming', 'Multi-camera Setup']
    },
    {
      icon: Film,
      title: 'Documentaries',
      description: 'Compelling documentary storytelling that captures authentic narratives. Perfect for brand stories, social issues, and personal journeys.',
      features: ['Brand Documentaries', 'Social Issues', 'Personal Stories', 'Historical Pieces']
    },
    {
      icon: Users,
      title: 'Commercial Campaigns',
      description: 'Engaging commercials that drive results. Creative storytelling to bring your brand story to life and connect with your audience.',
      features: ['TV Commercials', 'Social Media Ads', 'Product Launches', 'Brand Campaigns']
    },
    {
      icon: Edit3,
      title: 'Post-Production',
      description: 'Expert editing, color grading, and sound mixing. We transform raw footage into polished, professional content that stands out.',
      features: ['Video Editing', 'Color Grading', 'Sound Design', 'Motion Graphics']
    },
    {
      icon: Share2,
      title: 'Social Media Content',
      description: 'Optimized video content for social media platforms. Engaging formats designed to capture attention and drive engagement.',
      features: ['Short-form Videos', 'Platform Optimization', 'Viral Content', 'Social Campaigns']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="services" className={`section ${styles.services}`}>
      <div className="container">
        <motion.div
          className={styles.servicesHeader}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Our Services</h2>
          <p className={styles.servicesSubtitle}>
            Comprehensive video production services to bring your vision to life. 
            From concept to delivery, we handle every aspect of your project.
          </p>
        </motion.div>

        <motion.div
          className={styles.servicesGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className={styles.serviceCard}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              <div className={styles.serviceIcon}>
                <service.icon size={32} />
              </div>
              
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              
              <p className={styles.serviceDescription}>
                {service.description}
              </p>
              
              <div className={styles.serviceFeatures}>
                {service.features.map((feature, featureIndex) => (
                  <span key={featureIndex} className={styles.featureTag}>
                    {feature}
                  </span>
                ))}
              </div>
              
              <motion.a
                href="#contact"
                className={styles.learnMoreBtn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More →
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        {/* Service Highlights */}
        <motion.div
          className={styles.serviceHighlights}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className={styles.highlightContent}>
            <div className={styles.highlightText}>
              <h3>Ready to Start Your Project?</h3>
              <p>
                Let's collaborate to create stunning video content that elevates your brand 
                and connects with your audience. Get a free quote for your next project.
              </p>
              <motion.a
                href="#contact"
                className="btn btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Free Quote
              </motion.a>
            </div>
            <div className={styles.highlightStats}>
              <div className={styles.highlightStat}>
                <span className={styles.statNumber}>500+</span>
                <span className={styles.statLabel}>Projects Completed</span>
              </div>
              <div className={styles.highlightStat}>
                <span className={styles.statNumber}>98%</span>
                <span className={styles.statLabel}>Client Satisfaction</span>
              </div>
              <div className={styles.highlightStat}>
                <span className={styles.statNumber}>50+</span>
                <span className={styles.statLabel}>Industry Awards</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
