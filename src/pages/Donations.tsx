import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Clock, MapPin, Package } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockFoodDonations } from '@/lib/mock-data';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';

const categories = ['all', 'cooked', 'packaged', 'produce', 'bakery', 'dairy', 'other'];

const categoryColors: Record<string, string> = {
  cooked: 'bg-accent/10 text-accent-foreground border-accent/20',
  packaged: 'bg-primary/10 text-primary border-primary/20',
  produce: 'bg-success/10 text-success border-success/20',
  bakery: 'bg-warning/10 text-warning-foreground border-warning/20',
  dairy: 'bg-info/10 text-info border-info/20',
  other: 'bg-muted text-muted-foreground',
};

const statusColors: Record<string, string> = {
  available: 'bg-success/10 text-success border-success/20',
  claimed: 'bg-info/10 text-info border-info/20',
  picked_up: 'bg-warning/10 text-warning-foreground border-warning/20',
  delivered: 'bg-primary/10 text-primary border-primary/20',
  expired: 'bg-destructive/10 text-destructive border-destructive/20',
};

export default function Donations() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredDonations = mockFoodDonations.filter((donation) => {
    const matchesSearch = donation.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      donation.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      donation.donorName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || donation.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gradient-soft">
        {/* Hero Section */}
        <section className="bg-card border-b border-border py-8 md:py-12">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl"
            >
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Browse Food Donations
              </h1>
              <p className="text-muted-foreground">
                Find available food donations in your area. Filter by category, location, 
                or search for specific items.
              </p>
            </motion.div>

            {/* Search & Filter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-6 flex flex-col sm:flex-row gap-4"
            >
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search donations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </motion.div>

            {/* Category Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium capitalize transition-all",
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-background border border-border hover:bg-muted"
                  )}
                >
                  {category}
                </button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Donations Grid */}
        <section className="py-8 md:py-12">
          <div className="container">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{filteredDonations.length}</span> donations
              </p>
            </div>

            {filteredDonations.length === 0 ? (
              <Card className="py-12 text-center">
                <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No donations found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search or filters
                </p>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDonations.map((donation, index) => (
                  <motion.div
                    key={donation.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card variant="interactive" className="h-full">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-2">
                          <Badge className={categoryColors[donation.category]}>
                            {donation.category}
                          </Badge>
                          <Badge className={statusColors[donation.status]}>
                            {donation.status.replace('_', ' ')}
                          </Badge>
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
                            <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                            <span className="text-muted-foreground truncate">
                              {donation.pickupAddress}, {donation.pickupCity}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                            <span className="text-muted-foreground">{donation.pickupWindow}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-border">
                          <div className="text-sm">
                            <span className="font-semibold text-primary">{donation.quantity}</span>
                            <span className="text-muted-foreground ml-1">{donation.unit}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {formatDistanceToNow(donation.createdAt, { addSuffix: true })}
                          </span>
                        </div>

                        {donation.status === 'available' && (
                          <Button className="w-full" variant="hero">
                            Request Pickup
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
