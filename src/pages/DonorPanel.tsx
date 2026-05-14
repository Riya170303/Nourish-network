import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Package, Clock, CheckCircle2, Plus, MapPin, Calendar,
  TrendingUp, Heart, Truck, Bell, FileText, Settings
} from "lucide-react";
import { mockFoodDonations, mockPickupRequests } from "@/lib/mock-data";

const DonorPanel = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const stats = [
    { label: "Total Donations", value: "24", icon: Package, color: "text-primary" },
    { label: "Meals Provided", value: "1,250", icon: Heart, color: "text-accent" },
    { label: "Pending Pickups", value: "3", icon: Clock, color: "text-warning" },
    { label: "Completed", value: "21", icon: CheckCircle2, color: "text-success" },
  ];

  const tabs = [
    { id: "overview", label: "Overview", icon: TrendingUp },
    { id: "donations", label: "My Donations", icon: Package },
    { id: "new", label: "New Donation", icon: Plus },
    { id: "pickups", label: "Pickups", icon: Truck },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-16">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Donor Dashboard</h1>
                <p className="text-muted-foreground mt-1">Manage your food donations and track impact</p>
              </div>
              <Button className="gap-2"><Plus className="w-4 h-4" />New Donation</Button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <Card key={index} variant="elevated" className="text-center">
                <CardContent className="p-6">
                  <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>

          <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
            {tabs.map((tab) => (
              <Button key={tab.id} variant={activeTab === tab.id ? "default" : "outline"} size="sm" onClick={() => setActiveTab(tab.id)} className="gap-2 whitespace-nowrap">
                <tab.icon className="w-4 h-4" />{tab.label}
              </Button>
            ))}
          </div>

          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            {activeTab === "overview" && (
              <div className="grid md:grid-cols-2 gap-6">
                <Card variant="elevated">
                  <CardHeader><CardTitle className="flex items-center gap-2"><Package className="w-5 h-5 text-primary" />Recent Donations</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    {mockFoodDonations.slice(0, 3).map((donation) => (
                      <div key={donation.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-medium text-foreground">{donation.title}</p>
                          <p className="text-sm text-muted-foreground">{donation.quantity} {donation.unit}</p>
                        </div>
                        <Badge variant={donation.status === "available" ? "success" : "warning"}>{donation.status}</Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <Card variant="elevated">
                  <CardHeader><CardTitle className="flex items-center gap-2"><Truck className="w-5 h-5 text-accent" />Upcoming Pickups</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    {mockPickupRequests.slice(0, 3).map((pickup) => (
                      <div key={pickup.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"><Calendar className="w-5 h-5 text-primary" /></div>
                          <div>
                            <p className="font-medium text-foreground">{pickup.scheduledPickup ? new Date(pickup.scheduledPickup).toLocaleDateString() : "TBD"}</p>
                            <p className="text-sm text-muted-foreground">{pickup.ngoName}</p>
                          </div>
                        </div>
                        <Badge variant={pickup.status === "pending" ? "warning" : "success"}>{pickup.status}</Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "donations" && (
              <Card variant="elevated">
                <CardHeader><CardTitle>My Donations</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {mockFoodDonations.map((donation) => (
                    <div key={donation.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center"><Package className="w-6 h-6 text-primary" /></div>
                        <div>
                          <p className="font-medium text-foreground">{donation.title}</p>
                          <p className="text-sm text-muted-foreground">{donation.quantity} {donation.unit} • Expires: {new Date(donation.expirationDate).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={donation.status === "available" ? "success" : "warning"}>{donation.status}</Badge>
                        <Button variant="outline" size="sm">View</Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {activeTab === "new" && (
              <Card variant="elevated" className="max-w-2xl">
                <CardHeader><CardTitle>List New Food Donation</CardTitle></CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2"><label className="text-sm font-medium text-foreground">Food Type</label><Input placeholder="e.g., Cooked meals, Fresh produce" /></div>
                    <div className="space-y-2"><label className="text-sm font-medium text-foreground">Category</label><Input placeholder="e.g., Vegetables, Dairy, Grains" /></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2"><label className="text-sm font-medium text-foreground">Quantity</label><Input placeholder="e.g., 50 meals, 20 kg" /></div>
                    <div className="space-y-2"><label className="text-sm font-medium text-foreground">Expiry Date</label><Input type="date" /></div>
                  </div>
                  <div className="space-y-2"><label className="text-sm font-medium text-foreground">Pickup Location</label><Input placeholder="Enter pickup address" /></div>
                  <div className="space-y-2"><label className="text-sm font-medium text-foreground">Description</label><Textarea placeholder="Describe the food items" rows={4} /></div>
                  <div className="flex gap-3"><Button className="flex-1">List Donation</Button><Button variant="outline">Save as Draft</Button></div>
                </CardContent>
              </Card>
            )}

            {activeTab === "pickups" && (
              <Card variant="elevated">
                <CardHeader><CardTitle>Pickup Schedule</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {mockPickupRequests.map((pickup) => (
                    <div key={pickup.id} className="p-4 border border-border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center"><Truck className="w-5 h-5 text-accent" /></div>
                          <div><p className="font-medium text-foreground">Pickup #{pickup.id.slice(-4)}</p><p className="text-sm text-muted-foreground">NGO: {pickup.ngoName}</p></div>
                        </div>
                        <Badge variant={pickup.status === "pending" ? "warning" : "success"}>{pickup.status}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{pickup.scheduledPickup ? new Date(pickup.scheduledPickup).toLocaleDateString() : "TBD"}</span>
                        <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{pickup.scheduledPickup ? new Date(pickup.scheduledPickup).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "TBD"}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {activeTab === "settings" && (
              <Card variant="elevated" className="max-w-2xl">
                <CardHeader><CardTitle>Donor Settings</CardTitle></CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2"><label className="text-sm font-medium text-foreground">Organization Name</label><Input defaultValue="Fresh Foods Restaurant" /></div>
                  <div className="space-y-2"><label className="text-sm font-medium text-foreground">Contact Email</label><Input type="email" defaultValue="contact@freshfoods.com" /></div>
                  <div className="space-y-2"><label className="text-sm font-medium text-foreground">Phone Number</label><Input defaultValue="+1 (555) 123-4567" /></div>
                  <Button>Save Changes</Button>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DonorPanel;