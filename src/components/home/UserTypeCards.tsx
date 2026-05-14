import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Building2, Store, HandHeart, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const userTypes = [
  {
    icon: Building2,
    title: 'For NGOs',
    description: 'Register your organization to receive food donations. Manage distributions, track impact, and connect with donors.',
    benefits: ['Access food donations', 'Track distributions', 'Manage recipients', 'Generate reports'],
    href: '/register?role=ngo',
    color: 'from-primary to-primary-glow',
  },
  {
    icon: Store,
    title: 'For Donors',
    description: 'Restaurants, grocery stores, and event organizers can list surplus food and contribute to reducing waste.',
    benefits: ['Easy listing process', 'Pickup scheduling', 'Impact tracking', 'Tax receipts'],
    href: '/register?role=donor',
    color: 'from-accent to-warning',
  },
  {
    icon: HandHeart,
    title: 'For Volunteers',
    description: 'Join our mission as a volunteer. Help with food collection, distribution, and community outreach.',
    benefits: ['Flexible schedules', 'Skill matching', 'Hour tracking', 'Recognition'],
    href: '/register?role=volunteer',
    color: 'from-info to-success',
  },
];

export function UserTypeCards() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join Our Community
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Whether you're an NGO looking for food support, a business with surplus food,
            or an individual wanting to volunteer, there's a place for you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {userTypes.map((type, index) => (
            <motion.div
              key={type.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <Card variant="elevated" className="h-full flex flex-col">
                <CardHeader>
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${type.color} flex items-center justify-center mb-4 shadow-md`}>
                    <type.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <CardTitle>{type.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {type.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <ul className="space-y-2 mb-6 flex-1">
                    {type.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <Link to={type.href}>
                    <Button variant="outline" className="w-full group">
                      Get Started
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
