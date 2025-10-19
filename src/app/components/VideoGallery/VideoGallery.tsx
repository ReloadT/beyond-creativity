import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, ExternalLink } from 'lucide-react';
import styles from './VideoGallery.module.css';

interface VideoItem {
  id: number;
  title: string;
  category: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  type: 'commercial' | 'documentary' | 'event' | 'corporate';
}

const VideoGallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  const videoItems: VideoItem[] = [
    {
      id: 1,
      title: 'Creative Commercial',
      category: 'Commercials',
      description: 'A sleek commercial showcasing our video production skills and creative storytelling approach.',
      thumbnail: '/thumbnails/commercial-preview.jpg',
      videoUrl: '/videos/commercial-full.mp4',
      type: 'commercial'
    },
    {
      id: 2,
      title: 'Documentary Teaser',
      category: 'Documentaries',
      description: 'A teaser for an upcoming documentary project exploring local cultural heritage.',
      thumbnail: '/thumbnails/documentary-teaser.jpg',
      videoUrl: '/videos/documentary-teaser.mp4',
      type: 'documentary'
    },
    {
      id: 3,
      title: 'Event Highlights',
      category: 'Events',
      description: 'Highlights from a recent corporate event showcasing our multi-camera coverage expertise.',
      thumbnail: '/thumbnails/event-highlights.jpg',
      videoUrl: '/videos/event-highlights.mp4',
      type: 'event'
    },
    {
      id: 4,
      title: 'Corporate Profile',
      category: 'Corporate Videos',
      description: 'Professional corporate video highlighting company values and team culture.',
      thumbnail: '/thumbnails/corporate-profile.jpg',
      videoUrl: '/videos/corporate-profile.mp4',
      type: 'corporate'
    },
    {
      id: 5,
      title: 'Product Launch',
      category: 'Commercials',
      description: 'Dynamic product launch video with creative visual effects and engaging narrative.',
      thumbnail: '/thumbnails/product-launch.jpg',
      videoUrl: '/videos/product-launch.mp4',
      type: 'commercial'
    },
    {
      id: 6,
      title: 'Social Media Campaign',
      category: 'Social Media',
      description: 'Short-form video content optimized for social media engagement and virality.',
      thumbnail: '/thumbnails/social-media.jpg',
      videoUrl: '/videos/social-media.mp4',
      type: 'commercial'
    }
  ];

  const categories = [
    { key: 'all', label: 'All' },
    { key: 'commercial', label: 'Commercials' },
    { key: 'documentary', label: 'Documentaries' },
    { key: 'event', label: 'Events' },
    { key: 'corporate', label: 'Corporate Videos' }
  ];

  const filteredVideos = activeFilter === 'all' 
    ? videoItems 
    : videoItems.filter(video => video.type === activeFilter);

  const openVideoModal = (video: VideoItem) => {
    setSelectedVideo(video);
  };

  const closeVideoModal = () => {
    setSelectedVideo(null);
  };

  return (
    <section id="portfolio" className={`section ${styles.videoGallery}`}>
      <div className="container">
        <motion.div
          className={styles.galleryHeader}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Browse Our Work</h2>
          <p className={styles.gallerySubtitle}>
            Explore our portfolio of creative video projects across different categories and industries.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className={styles.filterButtons}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <button
              key={category.key}
              className={`${styles.filterButton} ${
                activeFilter === category.key ? styles.active : ''
              }`}
              onClick={() => setActiveFilter(category.key)}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Video Grid */}
        <motion.div
          className={styles.videoGrid}
          layout
        >
          <AnimatePresence>
            {filteredVideos.map((video, index) => (
              <motion.div
                key={video.id}
                className={styles.videoCard}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className={styles.videoThumbnail}>
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className={styles.thumbnailImage}
                  />
                  <div className={styles.videoOverlay}>
                    <motion.button
                      className={styles.playButton}
                      onClick={() => openVideoModal(video)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Play size={24} fill="currentColor" />
                      Watch Preview
                    </motion.button>
                  </div>
                  <div className={styles.videoBadge}>
                    {video.category}
                  </div>
                </div>

                <div className={styles.videoInfo}>
                  <h3 className={styles.videoTitle}>{video.title}</h3>
                  <p className={styles.videoDescription}>{video.description}</p>
                  <div className={styles.videoActions}>
                    <motion.button
                      className={styles.watchButton}
                      onClick={() => openVideoModal(video)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Play size={16} />
                      Watch Full Video
                    </motion.button>
                    <motion.a
                      href="#contact"
                      className={styles.learnMoreButton}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Learn More
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Video Modal */}
        <AnimatePresence>
          {selectedVideo && (
            <motion.div
              className={styles.videoModal}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeVideoModal}
            >
              <motion.div
                className={styles.modalContent}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className={styles.closeButton}
                  onClick={closeVideoModal}
                >
                  <X size={24} />
                </button>

                <div className={styles.modalVideo}>
                  <div className={styles.videoPlayer}>
                    <video 
                      controls 
                      poster={selectedVideo.thumbnail}
                      className={styles.videoElement}
                    >
                      <source src={selectedVideo.videoUrl} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>

                <div className={styles.modalInfo}>
                  <h3>{selectedVideo.title}</h3>
                  <p>{selectedVideo.description}</p>
                  <div className={styles.modalActions}>
                    <motion.a
                      href="#contact"
                      className="btn btn-primary"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Start Similar Project
                    </motion.a>
                    <motion.a
                      href={selectedVideo.videoUrl}
                      className="btn btn-secondary"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      download
                    >
                      <ExternalLink size={16} />
                      Download Video
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default VideoGallery;
