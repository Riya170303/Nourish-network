import { motion } from 'framer-motion';
import { UserPlus, Package, Truck, Heart } from 'lucide-react';

const steps = [
  {
    icon: UserPlus,
    title: 'Register',
    description: 'Sign up as a donor, NGO, or volunteer. Complete your profile with relevant details.',
    color: 'bg-primary',
  },
  {
    icon: Package,
    title: 'List Surplus Food',
    description: 'Donors list available surplus food with details like quantity, type, and pickup time.',
    color: 'bg-accent',
  },
  {
    icon: Truck,
    title: 'Coordinate Pickup',
    description: 'NGOs browse listings and request pickups. Volunteers help with logistics.',
    color: 'bg-info',
  },
  {
    icon: Heart,
    title: 'Distribute & Impact',
    description: 'Food reaches communities in need. Track your impact and celebrate together.',
    color: 'bg-success',
  },
];

export function HowItWorks() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our platform makes it easy to connect surplus food with those who need it most.
            Join us in four simple steps.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line (Desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-border" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative text-center"
              >
                {/* Step Number */}
                <div className="relative z-10 mx-auto mb-6">
                  <div className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center mx-auto shadow-lg`}>
                    <step.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-card border-2 border-border flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
