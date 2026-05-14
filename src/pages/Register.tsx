import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, Store, HandHeart, Heart, ArrowLeft, Mail, Lock, User, Phone } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

type UserRole = 'ngo' | 'donor' | 'volunteer';

const roles = [
  {
    id: 'ngo' as UserRole,
    icon: Building2,
    title: 'NGO / Organization',
    description: 'Receive food donations for distribution',
  },
  {
    id: 'donor' as UserRole,
    icon: Store,
    title: 'Food Donor',
    description: 'Donate surplus food from your business',
  },
  {
    id: 'volunteer' as UserRole,
    icon: HandHeart,
    title: 'Volunteer',
    description: 'Help with food collection & distribution',
  },
];

export default function Register() {
  const [searchParams] = useSearchParams();
  const initialRole = (searchParams.get('role') as UserRole) || null;
  
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(initialRole);
  const [step, setStep] = useState(initialRole ? 2 : 1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setStep(2);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    toast.success('Registration successful! Please check your email to verify your account.');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-soft">
      <Header />
      <main className="flex-1 py-8 md:py-12">
        <div className="container max-w-4xl">
          {/* Back Button */}
          {step === 2 && !initialRole && (
            <button
              onClick={() => setStep(1)}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to role selection</span>
            </button>
          )}

          {/* Step 1: Role Selection */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  <Heart className="h-4 w-4" />
                  <span>Join FoodShare</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                  How would you like to help?
                </h1>
                <p className="text-muted-foreground max-w-xl mx-auto">
                  Select your role to get started. You can always change this later or add additional roles.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {roles.map((role, index) => (
                  <motion.button
                    key={role.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleRoleSelect(role.id)}
                    className={cn(
                      "p-6 rounded-2xl border-2 text-left transition-all hover:shadow-lg hover:-translate-y-1",
                      selectedRole === role.id
                        ? "border-primary bg-primary/5"
                        : "border-border bg-card hover:border-primary/50"
                    )}
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-hero flex items-center justify-center mb-4">
                      <role.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <h3 className="font-semibold mb-2">{role.title}</h3>
                    <p className="text-sm text-muted-foreground">{role.description}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Registration Form */}
          {step === 2 && selectedRole && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-md mx-auto"
            >
              <Card variant="elevated">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-hero flex items-center justify-center mx-auto mb-4">
                    {selectedRole === 'ngo' && <Building2 className="h-8 w-8 text-primary-foreground" />}
                    {selectedRole === 'donor' && <Store className="h-8 w-8 text-primary-foreground" />}
                    {selectedRole === 'volunteer' && <HandHeart className="h-8 w-8 text-primary-foreground" />}
                  </div>
                  <CardTitle>Create your account</CardTitle>
                  <CardDescription>
                    Registering as {roles.find(r => r.id === selectedRole)?.title}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        {selectedRole === 'ngo' ? 'Organization Name' : 'Full Name'}
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="name"
                          name="name"
                          placeholder={selectedRole === 'ngo' ? 'Enter organization name' : 'Enter your name'}
                          className="pl-10"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Enter your email"
                          className="pl-10"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="+91 98765 43210"
                          className="pl-10"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="password"
                          name="password"
                          type="password"
                          placeholder="Create a password"
                          className="pl-10"
                          value={formData.password}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="confirmPassword"
                          name="confirmPassword"
                          type="password"
                          placeholder="Confirm your password"
                          className="pl-10"
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <Button type="submit" variant="hero" className="w-full" size="lg">
                      Create Account
                    </Button>

                    <p className="text-center text-sm text-muted-foreground">
                      Already have an account?{' '}
                      <Link to="/login" className="text-primary hover:underline font-medium">
                        Sign in
                      </Link>
                    </p>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
