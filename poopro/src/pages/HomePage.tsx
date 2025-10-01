/**
 * PooPro - Homepage
 * Apple-inspired hero section and product showcase
 */

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Calendar, Sparkles } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export const HomePage = () => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-amber-100 dark:from-gray-900 dark:via-black dark:to-gray-900" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center max-w-5xl mx-auto"
        >
          <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-amber-600 via-amber-700 to-amber-900 bg-clip-text text-transparent">
            PooPro
          </h1>
          
          <p className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
            Track your legacy.
          </p>
          
          <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
            The world's most advanced poop tracking system. Designed for Matthew, Ozzie, and everyone who takes their digestive health seriously.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/log">
              <Button size="lg" icon={<Sparkles size={20} />}>
                Start Tracking
              </Button>
            </Link>
            <Link to="/lineup">
              <Button size="lg" variant="secondary" icon={<ArrowRight size={20} />}>
                Explore Models
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Why PooPro?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Every detail matters. Every flush tells a story.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Card className="h-full">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
                    <BarChart3 size={32} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Advanced Analytics</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Comprehensive insights with Bristol Scale tracking, color analysis, and health indicators.
                  </p>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="h-full">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 dark:bg-amber-900 rounded-full mb-4">
                    <Calendar size={32} className="text-amber-600 dark:text-amber-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Complete History</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Never forget a moment. Calendar view, timeline, and searchable history.
                  </p>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Card className="h-full">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full mb-4">
                    <Sparkles size={32} className="text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Smart Comparisons</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Compare Matthew vs Ozzie, track trends, and discover patterns over time.
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Choose Your Model
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Professional tracking for every species.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card variant="glass" className="overflow-hidden">
              <div className="text-center p-8">
                <div className="text-6xl mb-4">👨</div>
                <h3 className="text-3xl font-bold mb-2">PooPro</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">For Matthew</p>
                <p className="text-lg mb-6">
                  Premium human tracking with advanced health insights and comprehensive analytics.
                </p>
                <Link to="/lineup">
                  <Button variant="primary">Learn More</Button>
                </Link>
              </div>
            </Card>

            <Card variant="glass" className="overflow-hidden">
              <div className="text-center p-8">
                <div className="text-6xl mb-4">🐕</div>
                <h3 className="text-3xl font-bold mb-2">PooPro Mini</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">For Ozzie</p>
                <p className="text-lg mb-6">
                  Canine-optimized tracking with breed-specific insights and outdoor logging.
                </p>
                <Link to="/lineup">
                  <Button variant="primary">Learn More</Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-r from-amber-600 to-amber-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to start your journey?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join the PooPro revolution. Track, analyze, and optimize your digestive health today.
          </p>
          <Link to="/log">
            <Button size="lg" variant="secondary">
              Log Your First Poop
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};
