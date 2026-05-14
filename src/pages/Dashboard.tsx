import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, Package, Clock, CheckCircle, Bell, 
  Plus, TrendingUp, Users, Calendar, ArrowUpRight 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { MobileNav } from '@/components/layout/MobileNav';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockFoodDonations, mockPickupRequests } from '@/lib/mock-data';

const stats = [
  { label: 'Active Donations', value: '12', icon: Package, color: 'text-primary', bgColor: 'bg-primary/10' },
  { label: 'Pending Pickups', value: '5', icon: Clock, color: 'text-warning', bgColor: 'bg-warning/10' },
  { label: 'Completed', value: '48', icon: CheckCircle, color: 'text-success', bgColor: 'bg-success/10' },
  { label: 'Impact Score', value: '850', icon: TrendingUp, color: 'text-info', bgColor: 'bg-info/10' },
];

const recentActivity = [
  { id: 1, type: 'donation', message: 'New donation claimed by Feed the Hungry', time: '5 min ago' },
  { id: 2, type: 'pickup', message: 'Pickup completed at Baker\'s Delight', time: '1 hour ago' },
  { id: 3, type: 'notification', message: 'New volunteer joined your team', time: '2 hours ago' },
  { id: 4, type: 'donation', message: 'Donation expired - Fresh Bites', time: '3 hours ago' },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen flex flex-col bg-background pb-16 md:pb-0">
      <Header />
      
      <main className="flex-1">
        {/* Dashboard Header */}
        <section className="bg-card border-b border-border py-6 md:py-8">
          <div className="container">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold mb-1">Dashboard</h1>
                <p className="text-muted-foreground">Welcome back! Here's your activity overview.</p>
              </div>
              <div className="flex gap-3">
                <Link to="/notifications">
                  <Button variant="outline" size="icon" className="relative">
                    <Bell className="h-4 w-4" />
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                      3
                    </span>
                  </Button>
                </Link>
                <Link to="/donate">
                  <Button variant="hero">
                    <Plus className="h-4 w-4 mr-2" />
                    New Donation
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="py-6 md:py-8">
          <div className="container">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card variant="interactive">
                    <CardContent className="p-4 md:p-6">
                      <div className="flex items-start justify-between">
                        <div className={`p-2 md:p-3 rounded-xl ${stat.bgColor}`}>
                          <stat.icon className={`h-4 w-4 md:h-5 md:w-5 ${stat.color}`} />
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className={`text-2xl md:text-3xl font-bold ${stat.color} mt-3`}>
                        {stat.value}
                      </div>
                      <div className="text-xs md:text-sm text-muted-foreground mt-1">
                        {stat.label}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-2 md:py-4">
          <div className="container">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Recent Donations */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="lg:col-span-2"
              >
                <Card variant="elevated">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Recent Donations</CardTitle>
                      <CardDescription>Your latest food donation listings</CardDescription>
                    </div>
                    <Link to="/donations">
                      <Button variant="ghost" size="sm">View All</Button>
                    </Link>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {mockFoodDonations.slice(0, 3).map((donation) => (
                      <div
                        key={donation.id}
                        className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                      >
                        <div className="w-12 h-12 rounded-xl bg-gradient-hero flex items-center justify-center flex-shrink-0">
                          <Package className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-medium truncate">{donation.title}</h4>
                              <p className="text-sm text-muted-foreground">{donation.donorName}</p>
                            </div>
                            <Badge variant={donation.status === 'available' ? 'success' : 'secondary'}>
                              {donation.status}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span>{donation.quantity} {donation.unit}</span>
                            <span>•</span>
                            <span>{donation.pickupWindow}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Activity Feed */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card variant="elevated" className="h-full">
                  <CardHeader>
                    <CardTitle>Activity Feed</CardTitle>
                    <CardDescription>Recent updates and notifications</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivity.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <div>
                            <p className="text-sm">{activity.message}</p>
                            <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Pending Requests */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6"
            >
              <Card variant="elevated">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Pending Pickup Requests</CardTitle>
                    <CardDescription>Requests waiting for your approval</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  {mockPickupRequests.filter(r => r.status === 'pending').length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No pending requests at the moment</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {mockPickupRequests
                        .filter(r => r.status === 'pending')
                        .map((request) => (
                          <div
                            key={request.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-border bg-card"
                          >
                            <div className="flex items-start gap-4">
                              <div className="w-10 h-10 rounded-xl bg-info/10 flex items-center justify-center flex-shrink-0">
                                <Users className="h-5 w-5 text-info" />
                              </div>
                              <div>
                                <h4 className="font-medium">{request.ngoName}</h4>
                                <p className="text-sm text-muted-foreground">
                                  Requested pickup for donation #{request.donationId}
                                </p>
                              </div>
                            </div>
                            <div className="flex gap-2 ml-14 sm:ml-0">
                              <Button variant="outline" size="sm">Decline</Button>
                              <Button variant="hero" size="sm">Accept</Button>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>

      <MobileNav />
    </div>
  );
}
