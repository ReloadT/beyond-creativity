import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Clock, Globe } from 'lucide-react';
import styles from './About.module.css';

const About: React.FC = () => {
  const stats = [
    { icon: Award, number: '500+', label: 'Projects Delivered' },
    { icon: Users, number: '98%', label: 'Client Satisfaction' },
    { icon: Clock, number: '13+', label: 'Years Experience' },
    { icon: Globe, number: '100+', label: 'Global Clients' }
  ];

  const values = [
    {
      title: 'Creative Vision',
      description: 'Innovative storytelling that captures attention and drives engagement'
    },
    {
      title: 'Technical Excellence',
      description: 'State-of-the-art equipment and cutting-edge production techniques'
    },
    {
      title: 'Client Partnership',
      description: 'Collaborative approach ensuring your vision becomes reality'
    }
  ];

  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <motion.div
          className={styles.aboutHeader}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">OUR STORY</h2>
          <h3 className={styles.aboutTitle}>Crafting Visual Excellence</h3>
          <p className={styles.aboutDescription}>
            Since 2010, Beyond Creativity has been at the forefront of video production, 
            transforming visions into compelling visual narratives that resonate with audiences 
            and elevate brands to new heights. Our team of award-winning filmmakers, creative 
            directors, and technical experts collaborates closely with clients to deliver 
            exceptional results across corporate branding, commercial campaigns, documentaries, 
            and live event coverage.
          </p>
        </motion.div>

        {/* Stats Section */}
        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className={styles.statCard}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <stat.icon className={styles.statIcon} size={32} />
              <h4>{stat.number}</h4>
              <p>{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Values Section */}
        <div className={styles.valuesSection}>
          <h3 className={styles.valuesTitle}>Our Core Values</h3>
          <div className={styles.valuesGrid}>
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className={styles.valueCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Director Section - UPDATED */}
        <motion.div
          className={styles.directorSection}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className={styles.directorContent}>
            <div className={styles.directorText}>
              <h3>Meet Director Nosh</h3>
              <p>
                With over 13 years of experience in the video production industry, 
                Director Nosh brings creative vision and technical expertise to every project. 
                Based in Kanjedza, Malawi, he has worked with numerous artists and brands 
                including Ace Magic (card trick master), Lucas Home, The 3 Waves beat makers, 
                Smith Juma, and Sakwe, delivering exceptional visual content that tells compelling stories.
              </p>
              <p>
                His passion for storytelling and attention to detail ensures that every 
                project exceeds client expectations and resonates with target audiences.
                Contact him directly at noshlar18@gmail.com or +265 983 37 82 23.
              </p>
            </div>
            <div className={styles.directorImage}>
              <img 
                src="/clients/director-nosh.jpg" 
                alt="Director Nosh"
                className={styles.directorPhoto}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
