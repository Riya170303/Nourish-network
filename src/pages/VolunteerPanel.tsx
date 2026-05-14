import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Users, Clock, Calendar, MapPin, Award, TrendingUp, Truck, CheckCircle2, Star, Target, Settings } from "lucide-react";

const VolunteerPanel = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const stats = [
    { label: "Hours Contributed", value: "48", icon: Clock, color: "text-primary" },
    { label: "Tasks Completed", value: "32", icon: CheckCircle2, color: "text-success" },
    { label: "People Helped", value: "520", icon: Users, color: "text-accent" },
    { label: "Badges Earned", value: "5", icon: Award, color: "text-warning" },
  ];
  const tabs = [
    { id: "overview", label: "Overview", icon: TrendingUp },
    { id: "tasks", label: "Available Tasks", icon: Target },
    { id: "schedule", label: "My Schedule", icon: Calendar },
    { id: "achievements", label: "Achievements", icon: Award },
    { id: "settings", label: "Settings", icon: Settings },
  ];
  const availableTasks = [
    { id: 1, title: "Food Pickup - Downtown Restaurant", type: "Pickup", location: "123 Main St", date: "2024-01-15", time: "10:00 AM", duration: "2 hours", urgency: "high" },
    { id: 2, title: "Distribution Center Sorting", type: "Sorting", location: "Food Bank Central", date: "2024-01-16", time: "9:00 AM", duration: "4 hours", urgency: "medium" },
    { id: 3, title: "Community Kitchen Assistance", type: "Cooking", location: "Hope Shelter", date: "2024-01-17", time: "11:00 AM", duration: "3 hours", urgency: "low" },
  ];
  const mySchedule = [
    { id: 1, title: "Morning Pickup Run", location: "Green Market", date: "2024-01-15", time: "8:00 AM - 10:00 AM", status: "confirmed" },
    { id: 2, title: "Distribution Support", location: "Community Center", date: "2024-01-16", time: "2:00 PM - 5:00 PM", status: "pending" },
  ];
  const achievements = [
    { id: 1, title: "First Timer", description: "Completed first volunteer task", icon: Star, earned: true },
    { id: 2, title: "Helping Hand", description: "Completed 10 tasks", icon: Users, earned: true },
    { id: 3, title: "Road Warrior", description: "Completed 20 deliveries", icon: Truck, earned: true },
    { id: 4, title: "Time Champion", description: "Logged 50+ hours", icon: Clock, earned: false },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-16">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div><h1 className="text-3xl font-bold text-foreground">Volunteer Dashboard</h1><p className="text-muted-foreground mt-1">Track your contributions and find opportunities</p></div>
              <Button className="gap-2"><Target className="w-4 h-4" />Find Tasks</Button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <Card key={index} variant="elevated" className="text-center">
                <CardContent className="p-6"><stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} /><p className="text-2xl font-bold text-foreground">{stat.value}</p><p className="text-sm text-muted-foreground">{stat.label}</p></CardContent>
              </Card>
            ))}
          </motion.div>

          <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
            {tabs.map((tab) => (<Button key={tab.id} variant={activeTab === tab.id ? "default" : "outline"} size="sm" onClick={() => setActiveTab(tab.id)} className="gap-2 whitespace-nowrap"><tab.icon className="w-4 h-4" />{tab.label}</Button>))}
          </div>

          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            {activeTab === "overview" && (
              <div className="grid md:grid-cols-2 gap-6">
                <Card variant="elevated"><CardHeader><CardTitle className="flex items-center gap-2"><Calendar className="w-5 h-5 text-primary" />Upcoming Tasks</CardTitle></CardHeader>
                  <CardContent className="space-y-4">{mySchedule.map((task) => (<div key={task.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"><div><p className="font-medium text-foreground">{task.title}</p><p className="text-sm text-muted-foreground">{task.date} • {task.time}</p></div><Badge variant={task.status === "confirmed" ? "success" : "warning"}>{task.status}</Badge></div>))}</CardContent>
                </Card>
                <Card variant="elevated"><CardHeader><CardTitle className="flex items-center gap-2"><Award className="w-5 h-5 text-warning" />Recent Achievements</CardTitle></CardHeader>
                  <CardContent className="space-y-4">{achievements.filter(a => a.earned).slice(0, 3).map((achievement) => (<div key={achievement.id} className="flex items-center gap-3 p-3 bg-warning/10 border border-warning/20 rounded-lg"><div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center"><achievement.icon className="w-5 h-5 text-warning" /></div><div><p className="font-medium text-foreground">{achievement.title}</p><p className="text-sm text-muted-foreground">{achievement.description}</p></div></div>))}</CardContent>
                </Card>
              </div>
            )}
            {activeTab === "tasks" && (
              <Card variant="elevated"><CardHeader><CardTitle>Available Tasks</CardTitle></CardHeader>
                <CardContent className="space-y-4">{availableTasks.map((task) => (<div key={task.id} className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"><div className="flex items-start justify-between mb-3"><div><div className="flex items-center gap-2 mb-1"><h3 className="font-medium text-foreground">{task.title}</h3><Badge variant={task.urgency === "high" ? "destructive" : task.urgency === "medium" ? "warning" : "success"}>{task.urgency}</Badge></div><Badge variant="outline" className="text-xs">{task.type}</Badge></div><Button size="sm">Sign Up</Button></div><div className="flex flex-wrap gap-4 text-sm text-muted-foreground"><span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{task.location}</span><span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{task.date}</span><span className="flex items-center gap-1"><Clock className="w-4 h-4" />{task.time}</span></div></div>))}</CardContent>
              </Card>
            )}
            {activeTab === "schedule" && (
              <Card variant="elevated"><CardHeader><CardTitle>My Schedule</CardTitle></CardHeader>
                <CardContent className="space-y-4">{mySchedule.map((task) => (<div key={task.id} className="flex items-center justify-between p-4 border border-border rounded-lg"><div className="flex items-center gap-4"><div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center"><Calendar className="w-6 h-6 text-primary" /></div><div><p className="font-medium text-foreground">{task.title}</p><p className="text-sm text-muted-foreground">{task.location}</p><p className="text-sm text-muted-foreground">{task.date} • {task.time}</p></div></div><div className="flex items-center gap-3"><Badge variant={task.status === "confirmed" ? "success" : "warning"}>{task.status}</Badge><Button variant="outline" size="sm">Cancel</Button></div></div>))}</CardContent>
              </Card>
            )}
            {activeTab === "achievements" && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{achievements.map((achievement) => (<Card key={achievement.id} variant="elevated" className={achievement.earned ? "" : "opacity-50"}><CardContent className="p-6 text-center"><div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${achievement.earned ? "bg-warning/20" : "bg-muted"}`}><achievement.icon className={`w-8 h-8 ${achievement.earned ? "text-warning" : "text-muted-foreground"}`} /></div><h3 className="font-semibold text-foreground mb-1">{achievement.title}</h3><p className="text-sm text-muted-foreground">{achievement.description}</p>{achievement.earned && <Badge variant="success" className="mt-3">Earned</Badge>}</CardContent></Card>))}</div>
            )}
            {activeTab === "settings" && (
              <Card variant="elevated" className="max-w-2xl"><CardHeader><CardTitle>Volunteer Settings</CardTitle></CardHeader><CardContent className="space-y-6"><div className="grid md:grid-cols-2 gap-4"><div className="space-y-2"><label className="text-sm font-medium text-foreground">First Name</label><Input defaultValue="John" /></div><div className="space-y-2"><label className="text-sm font-medium text-foreground">Last Name</label><Input defaultValue="Doe" /></div></div><div className="space-y-2"><label className="text-sm font-medium text-foreground">Email</label><Input type="email" defaultValue="john.doe@email.com" /></div><div className="space-y-2"><label className="text-sm font-medium text-foreground">Skills</label><Input defaultValue="Driving, Food Handling" /></div><Button>Save Changes</Button></CardContent></Card>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default VolunteerPanel;