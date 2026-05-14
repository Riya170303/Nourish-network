import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Users, Utensils } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-soft">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="container relative py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            >
              <Heart className="h-4 w-4" />
              <span>Fighting Food Waste Together</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Share Food,{' '}
              <span className="text-gradient">Share Hope</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              Connect surplus food from restaurants, events, and stores with communities in need. 
              Reduce waste, feed families, make an impact.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/register">
                <Button variant="hero" size="xl">
                  Get Started
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="xl">
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap justify-center lg:justify-start gap-8 mt-12"
            >
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-primary">125K+</div>
                <div className="text-sm text-muted-foreground">Meals Saved</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-primary">234</div>
                <div className="text-sm text-muted-foreground">Active Donors</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-primary">89</div>
                <div className="text-sm text-muted-foreground">Partner NGOs</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Central Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 bg-gradient-hero rounded-full flex items-center justify-center shadow-glow animate-pulse-slow">
                  <Utensils className="h-20 w-20 text-primary-foreground" />
                </div>
              </div>

              {/* Orbiting Elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-16 h-16 bg-card rounded-xl shadow-lg flex items-center justify-center">
                    <Heart className="h-8 w-8 text-accent" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-8"
              >
                <div className="absolute bottom-0 right-0">
                  <div className="w-14 h-14 bg-card rounded-xl shadow-lg flex items-center justify-center">
                    <Users className="h-7 w-7 text-primary" />
                  </div>
                </div>
              </motion.div>

              {/* Decorative Rings */}
              <div className="absolute inset-4 border-2 border-dashed border-primary/20 rounded-full" />
              <div className="absolute inset-12 border-2 border-dashed border-accent/20 rounded-full" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
