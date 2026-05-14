import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Building2, Users, Package, Truck, TrendingUp, Calendar, Clock, CheckCircle2, AlertCircle, BarChart3, Settings, UserPlus, ClipboardList, Bell } from "lucide-react";
import { mockFoodDonations, mockPickupRequests } from "@/lib/mock-data";

const NGODashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const stats = [
    { label: "Active Donors", value: "156", icon: Users, color: "text-primary", trend: "+12%" },
    { label: "Food Collected (kg)", value: "2,450", icon: Package, color: "text-accent", trend: "+8%" },
    { label: "Distributions", value: "89", icon: Truck, color: "text-success", trend: "+15%" },
    { label: "Volunteers", value: "45", icon: UserPlus, color: "text-warning", trend: "+5%" },
  ];
  const tabs = [
    { id: "overview", label: "Overview", icon: TrendingUp },
    { id: "donations", label: "Donations", icon: Package },
    { id: "pickups", label: "Pickup Requests", icon: Truck },
    { id: "recipients", label: "Recipients", icon: Building2 },
    { id: "volunteers", label: "Volunteers", icon: Users },
    { id: "settings", label: "Settings", icon: Settings },
  ];
  const recipients = [
    { id: 1, name: "Hope Shelter", type: "Shelter", capacity: 200, served: 180, location: "123 Hope St" },
    { id: 2, name: "Community Kitchen", type: "Kitchen", capacity: 150, served: 145, location: "456 Community Ave" },
    { id: 3, name: "Food Bank Central", type: "Food Bank", capacity: 500, served: 420, location: "789 Central Blvd" },
  ];
  const volunteers = [
    { id: 1, name: "John Doe", role: "Driver", hours: 48, tasks: 32, status: "active" },
    { id: 2, name: "Jane Smith", role: "Coordinator", hours: 120, tasks: 85, status: "active" },
    { id: 3, name: "Mike Johnson", role: "Volunteer", hours: 24, tasks: 18, status: "active" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-16">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div><h1 className="text-3xl font-bold text-foreground">NGO Dashboard</h1><p className="text-muted-foreground mt-1">Manage operations, track distributions, and coordinate volunteers</p></div>
              <div className="flex gap-3"><Button variant="outline" className="gap-2"><Bell className="w-4 h-4" />Alerts</Button><Button className="gap-2"><ClipboardList className="w-4 h-4" />New Request</Button></div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (<Card key={index} variant="elevated"><CardContent className="p-6"><div className="flex items-start justify-between"><stat.icon className={`w-8 h-8 ${stat.color}`} /><span className="text-xs text-success font-medium">{stat.trend}</span></div><p className="text-2xl font-bold text-foreground mt-3">{stat.value}</p><p className="text-sm text-muted-foreground">{stat.label}</p></CardContent></Card>))}
          </motion.div>

          <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
            {tabs.map((tab) => (<Button key={tab.id} variant={activeTab === tab.id ? "default" : "outline"} size="sm" onClick={() => setActiveTab(tab.id)} className="gap-2 whitespace-nowrap"><tab.icon className="w-4 h-4" />{tab.label}</Button>))}
          </div>

          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            {activeTab === "overview" && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card variant="elevated"><CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Package className="w-5 h-5 text-primary" />Recent Donations</CardTitle></CardHeader>
                  <CardContent className="space-y-3">{mockFoodDonations.slice(0, 4).map((donation) => (<div key={donation.id} className="flex items-center justify-between p-2 bg-muted/50 rounded-lg"><div><p className="font-medium text-sm text-foreground">{donation.title}</p><p className="text-xs text-muted-foreground">{donation.quantity} {donation.unit}</p></div><Badge variant={donation.status === "available" ? "success" : "warning"} className="text-xs">{donation.status}</Badge></div>))}</CardContent>
                </Card>
                <Card variant="elevated"><CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Truck className="w-5 h-5 text-accent" />Pending Pickups</CardTitle></CardHeader>
                  <CardContent className="space-y-3">{mockPickupRequests.filter(p => p.status === "pending").slice(0, 4).map((pickup) => (<div key={pickup.id} className="flex items-center justify-between p-2 bg-muted/50 rounded-lg"><div><p className="font-medium text-sm text-foreground">{pickup.scheduledPickup ? new Date(pickup.scheduledPickup).toLocaleDateString() : "TBD"}</p><p className="text-xs text-muted-foreground">{pickup.ngoName}</p></div><Button size="sm" variant="outline">Assign</Button></div>))}</CardContent>
                </Card>
                <Card variant="elevated"><CardHeader><CardTitle className="text-lg">Quick Actions</CardTitle></CardHeader>
                  <CardContent className="space-y-3"><Button variant="outline" className="w-full justify-start gap-2"><Package className="w-4 h-4" />Create Pickup Request</Button><Button variant="outline" className="w-full justify-start gap-2"><UserPlus className="w-4 h-4" />Add Volunteer</Button><Button variant="outline" className="w-full justify-start gap-2"><Building2 className="w-4 h-4" />Register Recipient</Button></CardContent>
                </Card>
                <Card variant="elevated" className="lg:col-span-2"><CardHeader><CardTitle className="flex items-center gap-2 text-lg"><AlertCircle className="w-5 h-5 text-warning" />Alerts</CardTitle></CardHeader>
                  <CardContent className="space-y-3"><div className="p-3 bg-warning/10 border border-warning/20 rounded-lg"><div className="flex items-center gap-2"><Clock className="w-4 h-4 text-warning" /><p className="text-sm font-medium text-foreground">5 donations expiring within 24 hours</p></div></div><div className="p-3 bg-success/10 border border-success/20 rounded-lg"><div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-success" /><p className="text-sm font-medium text-foreground">New donor registered: Fresh Mart</p></div></div></CardContent>
                </Card>
              </div>
            )}
            {activeTab === "donations" && (
              <Card variant="elevated"><CardHeader><div className="flex items-center justify-between"><CardTitle>Available Donations</CardTitle><Input placeholder="Search donations..." className="w-64" /></div></CardHeader>
                <CardContent className="space-y-4">{mockFoodDonations.map((donation) => (<div key={donation.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"><div className="flex items-center gap-4"><div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center"><Package className="w-6 h-6 text-primary" /></div><div><p className="font-medium text-foreground">{donation.title}</p><p className="text-sm text-muted-foreground">{donation.quantity} {donation.unit} • Category: {donation.category}</p><p className="text-xs text-muted-foreground">Expires: {new Date(donation.expirationDate).toLocaleDateString()}</p></div></div><div className="flex items-center gap-3"><Badge variant={donation.status === "available" ? "success" : "warning"}>{donation.status}</Badge><Button size="sm">Request Pickup</Button></div></div>))}</CardContent>
              </Card>
            )}
            {activeTab === "pickups" && (
              <Card variant="elevated"><CardHeader><div className="flex items-center justify-between"><CardTitle>Pickup Requests</CardTitle><Button className="gap-2"><ClipboardList className="w-4 h-4" />New Request</Button></div></CardHeader>
                <CardContent className="space-y-4">{mockPickupRequests.map((pickup) => (<div key={pickup.id} className="p-4 border border-border rounded-lg"><div className="flex items-center justify-between mb-3"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center"><Truck className="w-5 h-5 text-accent" /></div><div><p className="font-medium text-foreground">Pickup #{pickup.id.slice(-4)}</p><p className="text-sm text-muted-foreground">NGO: {pickup.ngoName}</p></div></div><Badge variant={pickup.status === "pending" ? "warning" : "success"}>{pickup.status}</Badge></div><div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3"><span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{pickup.scheduledPickup ? new Date(pickup.scheduledPickup).toLocaleDateString() : "TBD"}</span><span className="flex items-center gap-1"><Clock className="w-4 h-4" />{pickup.scheduledPickup ? new Date(pickup.scheduledPickup).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "TBD"}</span></div><div className="flex gap-2"><Button size="sm" variant="outline">Assign Driver</Button><Button size="sm" variant="outline">View Details</Button></div></div>))}</CardContent>
              </Card>
            )}
            {activeTab === "recipients" && (
              <Card variant="elevated"><CardHeader><div className="flex items-center justify-between"><CardTitle>Recipient Organizations</CardTitle><Button className="gap-2"><Building2 className="w-4 h-4" />Add Recipient</Button></div></CardHeader>
                <CardContent className="space-y-4">{recipients.map((recipient) => (<div key={recipient.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"><div className="flex items-center gap-4"><div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center"><Building2 className="w-6 h-6 text-success" /></div><div><p className="font-medium text-foreground">{recipient.name}</p><p className="text-sm text-muted-foreground">{recipient.type} • {recipient.location}</p></div></div><div className="flex items-center gap-4"><div className="text-right"><p className="font-medium text-foreground">{recipient.served}/{recipient.capacity}</p><p className="text-xs text-muted-foreground">Capacity</p></div><Button variant="outline" size="sm">Manage</Button></div></div>))}</CardContent>
              </Card>
            )}
            {activeTab === "volunteers" && (
              <Card variant="elevated"><CardHeader><div className="flex items-center justify-between"><CardTitle>Volunteer Management</CardTitle><Button className="gap-2"><UserPlus className="w-4 h-4" />Add Volunteer</Button></div></CardHeader>
                <CardContent className="space-y-4">{volunteers.map((volunteer) => (<div key={volunteer.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"><div className="flex items-center gap-4"><div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"><Users className="w-6 h-6 text-primary" /></div><div><p className="font-medium text-foreground">{volunteer.name}</p><p className="text-sm text-muted-foreground">{volunteer.role}</p></div></div><div className="flex items-center gap-6"><div className="text-center"><p className="font-medium text-foreground">{volunteer.hours}</p><p className="text-xs text-muted-foreground">Hours</p></div><div className="text-center"><p className="font-medium text-foreground">{volunteer.tasks}</p><p className="text-xs text-muted-foreground">Tasks</p></div><Badge variant={volunteer.status === "active" ? "success" : "secondary"}>{volunteer.status}</Badge><Button variant="outline" size="sm">View</Button></div></div>))}</CardContent>
              </Card>
            )}
            {activeTab === "settings" && (
              <Card variant="elevated" className="max-w-2xl"><CardHeader><CardTitle>Organization Settings</CardTitle></CardHeader><CardContent className="space-y-6"><div className="space-y-2"><label className="text-sm font-medium text-foreground">Organization Name</label><Input defaultValue="Green Earth Foundation" /></div><div className="space-y-2"><label className="text-sm font-medium text-foreground">Registration Number</label><Input defaultValue="NGO-2024-12345" /></div><div className="space-y-2"><label className="text-sm font-medium text-foreground">Contact Email</label><Input type="email" defaultValue="contact@greenearth.org" /></div><div className="space-y-2"><label className="text-sm font-medium text-foreground">Mission Statement</label><Textarea defaultValue="Dedicated to reducing food waste and fighting hunger in our community." rows={4} /></div><Button>Save Changes</Button></CardContent></Card>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NGODashboard;