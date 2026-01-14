"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeIn, fadeInUp, calmTransition, gentleTransition } from "@/lib/animations";

// Icon Components for Feature Cards
const BookIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-12 h-12"
    aria-hidden="true"
  >
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const MeditationIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-12 h-12"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2v4" />
    <path d="M12 18v4" />
    <path d="M4.93 4.93l2.83 2.83" />
    <path d="M16.24 16.24l2.83 2.83" />
    <path d="M2 12h4" />
    <path d="M18 12h4" />
    <path d="M4.93 19.07l2.83-2.83" />
    <path d="M16.24 7.76l2.83-2.83" />
  </svg>
);

const PeopleIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-12 h-12"
    aria-hidden="true"
  >
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen">
      {/* Full-Screen Hero Section */}
      <motion.section
        initial="initial"
        animate="animate"
        variants={fadeIn}
        transition={gentleTransition}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url("/images/buddha-lotus.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
          aria-hidden="true"
        />

        {/* Dark Overlay for Text Contrast */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"
          aria-hidden="true"
        >
          {/* Subtle Animated gradient overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer"
            style={{
              animation: "shimmer 8s ease-in-out infinite",
            }}
          />
        </motion.div>

        {/* Hero Content - Optimized for LCP */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          transition={{ ...calmTransition, delay: 0.3 }}
          className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
        >
          {/* H1 is the LCP element - ensure it renders quickly */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white mb-6 leading-tight drop-shadow-lg" style={{ contentVisibility: 'auto' }}>
            Welcome to Peace
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-white/95 mb-8 font-light leading-relaxed drop-shadow-md">
            A sanctuary for wisdom, compassion, and inner transformation
          </p>

          {/* Inspirational Quote */}
          <motion.blockquote
            initial="initial"
            animate="animate"
            variants={fadeInUp}
            transition={{ ...calmTransition, delay: 0.5 }}
            className="max-w-2xl mx-auto mb-8 bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border-l-4 border-accent"
          >
            <p className="font-quote text-quote-lg sm:text-quote-xl italic leading-relaxed" style={{ color: '#823C3C' }}>
              &ldquo;The mind is everything. What you think you become.&rdquo;
            </p>
            <footer className="mt-4 text-base sm:text-lg not-italic" style={{ color: '#823C3C' }}>
              — Buddha
            </footer>
          </motion.blockquote>

          {/* CTA Button */}
          <motion.div
            initial="initial"
            animate="animate"
            variants={fadeInUp}
            transition={{ ...calmTransition, delay: 0.7 }}
          >
            <Link
              href="/learn-buddhism"
              className="inline-block px-8 py-4 bg-white rounded-xl font-medium text-lg shadow-soft-gold hover:shadow-lg hover:scale-105 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              style={{ color: '#823C3C' }}
            >
              Begin Your Journey
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
          aria-hidden="true"
        >
          <div className="animate-bounce">
            <svg
              className="w-6 h-6 text-white/80"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </motion.div>
      </motion.section>

      {/* Feature Cards Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            transition={calmTransition}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-primary-dark mb-4">
              Explore Our Path
            </h2>
            <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto">
              Discover teachings, practices, and community that guide you toward
              inner peace and wisdom
            </p>
          </motion.div>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 max-w-6xl mx-auto" role="list">
            {/* Learn Buddhism Card */}
            <motion.article
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ ...calmTransition, delay: 0.2 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-2xl p-8 shadow-gentle hover:shadow-lg border border-neutral-100 hover:border-primary/20"
              role="listitem"
            >
              <div className="text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                <BookIcon />
              </div>
              <h3 className="text-2xl font-semibold text-primary-dark mb-4">
                Learn Buddhism
              </h3>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                Explore the profound teachings of the Buddha, understand the
                Four Noble Truths, and discover the path to enlightenment.
              </p>
              <Link
                href="/learn-buddhism"
                className="inline-flex items-center text-primary hover:text-primary-dark font-medium group-hover:gap-3 gap-2 transition-all duration-300"
              >
                Learn More
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.article>

            {/* Practice Meditation Card */}
            <motion.article
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ ...calmTransition, delay: 0.4 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-2xl p-8 shadow-gentle hover:shadow-lg border border-neutral-100 hover:border-primary/20"
              role="listitem"
            >
              <div className="text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                <MeditationIcon />
              </div>
              <h3 className="text-2xl font-semibold text-primary-dark mb-4">
                Practice Meditation
              </h3>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                Cultivate mindfulness and inner peace through guided meditation
                sessions and mindfulness practices for daily life.
              </p>
              <Link
                href="/practices/meditation"
                className="inline-flex items-center text-primary hover:text-primary-dark font-medium group-hover:gap-3 gap-2 transition-all duration-300"
              >
                Learn More
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.article>

            {/* Meet the Venerables Card */}
            <motion.article
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ ...calmTransition, delay: 0.6 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-2xl p-8 shadow-gentle hover:shadow-lg border border-neutral-100 hover:border-primary/20"
              role="listitem"
            >
              <div className="text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                <PeopleIcon />
              </div>
              <h3 className="text-2xl font-semibold text-primary-dark mb-4">
                Meet the Venerables
              </h3>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                Connect with our respected teachers and learn from their wisdom,
                experience, and compassionate guidance.
              </p>
              <Link
                href="/venerable-introduction"
                className="inline-flex items-center text-primary hover:text-primary-dark font-medium group-hover:gap-3 gap-2 transition-all duration-300"
              >
                Learn More
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.article>
          </div>
        </div>
      </section>
    </main>
  );
}
