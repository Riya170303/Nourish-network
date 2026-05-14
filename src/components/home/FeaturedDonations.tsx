import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, MapPin, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockFoodDonations } from '@/lib/mock-data';
import { formatDistanceToNow } from 'date-fns';

const categoryColors: Record<string, string> = {
  cooked: 'bg-accent/10 text-accent-foreground border-accent/20',
  packaged: 'bg-primary/10 text-primary border-primary/20',
  produce: 'bg-success/10 text-success border-success/20',
  bakery: 'bg-warning/10 text-warning-foreground border-warning/20',
  dairy: 'bg-info/10 text-info border-info/20',
  other: 'bg-muted text-muted-foreground',
};

export function FeaturedDonations() {
  const availableDonations = mockFoodDonations.filter(d => d.status === 'available').slice(0, 3);

  return (
    <section className="py-16 md:py-24 bg-gradient-soft">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Available Donations
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Fresh surplus food available for pickup. NGOs can claim these donations
              and arrange collection.
            </p>
          </div>
          <Link to="/donations">
            <Button variant="outline">
              View All Donations
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableDonations.map((donation, index) => (
            <motion.div
              key={donation.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card variant="interactive" className="h-full">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <Badge className={categoryColors[donation.category]}>
                      {donation.category}
                    </Badge>
                    <Badge variant="success">Available</Badge>
                  </div>
                  <CardTitle className="text-lg mt-3">{donation.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{donation.donorName}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {donation.description}
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{donation.pickupCity}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{donation.pickupWindow}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <div className="text-sm">
                      <span className="font-semibold text-primary">{donation.quantity}</span>
                      <span className="text-muted-foreground ml-1">{donation.unit}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      Posted {formatDistanceToNow(donation.createdAt, { addSuffix: true })}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
