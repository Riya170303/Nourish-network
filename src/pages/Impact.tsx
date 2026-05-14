import { motion } from 'framer-motion';
import { TrendingUp, Users, Utensils, Leaf, Building2, Calendar } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockImpactStats } from '@/lib/mock-data';

const impactMetrics = [
  {
    icon: Utensils,
    label: 'Total Meals Saved',
    value: mockImpactStats.totalMealsSaved.toLocaleString(),
    change: '+12%',
    changeLabel: 'vs last month',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  {
    icon: Leaf,
    label: 'Food Waste Diverted',
    value: `${(mockImpactStats.foodWasteDiverted / 1000).toFixed(1)}K kg`,
    change: '+8%',
    changeLabel: 'vs last month',
    color: 'text-success',
    bgColor: 'bg-success/10',
  },
  {
    icon: Building2,
    label: 'Partner NGOs',
    value: mockImpactStats.activeNGOs.toString(),
    change: '+5',
    changeLabel: 'new this month',
    color: 'text-accent',
    bgColor: 'bg-accent/10',
  },
  {
    icon: Users,
    label: 'Active Donors',
    value: mockImpactStats.activeDonors.toString(),
    change: '+18',
    changeLabel: 'new this month',
    color: 'text-info',
    bgColor: 'bg-info/10',
  },
];

const monthlyData = [
  { month: 'Jan', meals: 8500 },
  { month: 'Feb', meals: 9200 },
  { month: 'Mar', meals: 11000 },
  { month: 'Apr', meals: 10500 },
  { month: 'May', meals: 12800 },
  { month: 'Jun', meals: 14200 },
];

export default function Impact() {
  const maxMeals = Math.max(...monthlyData.map(d => d.meals));

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-hero text-primary-foreground py-16 md:py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/20 text-sm font-medium mb-6">
                <TrendingUp className="h-4 w-4" />
                <span>Impact Dashboard</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Measuring Our Collective Impact
              </h1>
              <p className="text-lg text-primary-foreground/80">
                Every donation, every volunteer hour, every meal distributed - it all adds up. 
                Here's the difference we're making together.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Key Metrics */}
        <section className="py-12 md:py-16">
          <div className="container">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {impactMetrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card variant="elevated" className="h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`p-3 rounded-xl ${metric.bgColor}`}>
                          <metric.icon className={`h-5 w-5 ${metric.color}`} />
                        </div>
                        <span className="text-xs font-medium text-success bg-success/10 px-2 py-1 rounded-full">
                          {metric.change}
                        </span>
                      </div>
                      <div className={`text-3xl font-bold ${metric.color} mb-1`}>
                        {metric.value}
                      </div>
                      <div className="text-sm text-muted-foreground">{metric.label}</div>
                      <div className="text-xs text-muted-foreground mt-1">{metric.changeLabel}</div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Monthly Trend */}
        <section className="py-12 md:py-16 bg-card">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card variant="elevated">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl mb-1">Meals Saved Over Time</CardTitle>
                      <p className="text-sm text-muted-foreground">Monthly breakdown of meals distributed</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>Last 6 months</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-end justify-between gap-2 md:gap-4">
                    {monthlyData.map((data, index) => (
                      <motion.div
                        key={data.month}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${(data.meals / maxMeals) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="flex-1 flex flex-col items-center gap-2"
                      >
                        <div className="text-xs font-medium text-muted-foreground">
                          {(data.meals / 1000).toFixed(1)}K
                        </div>
                        <div 
                          className="w-full bg-gradient-hero rounded-t-lg transition-all hover:opacity-80"
                          style={{ height: '100%' }}
                        />
                        <div className="text-xs font-medium text-muted-foreground">
                          {data.month}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Environmental Impact */}
        <section className="py-12 md:py-16">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Environmental Impact</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                By diverting food from landfills, we're also helping the environment.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Card variant="interactive" className="text-center p-8">
                  <div className="text-4xl font-bold text-success mb-2">2,450</div>
                  <div className="text-sm text-muted-foreground mb-4">Tons of CO₂ Prevented</div>
                  <p className="text-xs text-muted-foreground">
                    Equivalent to taking 530 cars off the road for a year
                  </p>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <Card variant="interactive" className="text-center p-8">
                  <div className="text-4xl font-bold text-info mb-2">12.5M</div>
                  <div className="text-sm text-muted-foreground mb-4">Liters of Water Saved</div>
                  <p className="text-xs text-muted-foreground">
                    Water used in food production that would have been wasted
                  </p>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <Card variant="interactive" className="text-center p-8">
                  <div className="text-4xl font-bold text-primary mb-2">8,900</div>
                  <div className="text-sm text-muted-foreground mb-4">Square Meters Preserved</div>
                  <p className="text-xs text-muted-foreground">
                    Landfill space saved through food waste diversion
                  </p>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
