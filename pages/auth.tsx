import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  User, 
  Phone, 
  Calendar,
  Shield,
  ArrowRight,
  Check,
  ArrowLeft
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { UserRole } from '@/types';

export default function AuthPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [selectedRole, setSelectedRole] = useState<UserRole>('patient');
  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const roles: { value: UserRole; label: string; description: string }[] = [
    { value: 'patient', label: 'Patient', description: 'Book appointments & view records' },
    { value: 'doctor', label: 'Doctor', description: 'Manage patients & diagnoses' },
    { value: 'nurse', label: 'Nurse', description: 'Patient monitoring & care' },
    { value: 'admin', label: 'Admin', description: 'Hospital management & analytics' },
    { value: 'lab_technician', label: 'Lab Technician', description: 'Manage test results' },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 p-12 flex-col justify-between relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 text-white mb-12">
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Shield className="w-7 h-7" />
            </div>
            <span className="text-2xl font-bold">MediCare AI</span>
          </div>

          <div className="max-w-md">
            <h1 className="text-4xl font-bold text-white mb-6">
              Welcome to the Future of Healthcare
            </h1>
            <p className="text-white/90 text-lg mb-8">
              Experience seamless hospital management powered by artificial intelligence.
            </p>

            <div className="space-y-4">
              {[
                'AI-powered diagnosis support',
                'Smart appointment scheduling',
                'Real-time patient monitoring',
                'Automated report analysis',
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 text-white/90"
                >
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 text-white/70 text-sm">
          © 2024 MediCare AI. HIPAA Compliant & Secure.
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-neutral-50 dark:bg-neutral-900">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Back Button */}
          <Button 
            variant="ghost" 
            className="mb-4"
            onClick={() => router.push('/')}
            leftIcon={<ArrowLeft size={18} />}
          >
            Back to Home
          </Button>

          <Card padding="lg" className="shadow-2xl">
            {/* Tabs */}
            <div className="flex gap-2 mb-8 p-1 bg-neutral-100 dark:bg-neutral-700 rounded-lg">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2.5 rounded-lg font-medium transition-all ${
                  isLogin
                    ? 'bg-white dark:bg-neutral-800 text-primary-600 shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-400'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2.5 rounded-lg font-medium transition-all ${
                  !isLogin
                    ? 'bg-white dark:bg-neutral-800 text-primary-600 shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-400'
                }`}
              >
                Register
              </button>
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400">
                {isLogin
                  ? 'Enter your credentials to access your account'
                  : 'Fill in your information to get started'}
              </p>
            </div>

            {/* Role Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-3">
                Select Role
              </label>
              <div className="grid grid-cols-2 gap-3">
                {roles.map((role) => (
                  <button
                    key={role.value}
                    onClick={() => setSelectedRole(role.value)}
                    className={`p-3 rounded-lg border-2 transition-all text-left ${
                      selectedRole === role.value
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300'
                    }`}
                  >
                    <div className="font-medium text-neutral-900 dark:text-white text-sm">
                      {role.label}
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                      {role.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Form */}
            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault();
              // Navigate based on selected role
              if (selectedRole === 'patient') {
                router.push('/patient/dashboard');
              } else if (selectedRole === 'doctor') {
                router.push('/doctor/dashboard');
              } else if (selectedRole === 'nurse') {
                router.push('/nurse/dashboard');
              } else if (selectedRole === 'admin') {
                router.push('/admin/dashboard');
              } else if (selectedRole === 'lab_technician') {
                router.push('/lab/dashboard');
              } else {
                router.push('/showcase');
              }
            }}>
              {!isLogin && (
                <Input
                  label="Full Name"
                  placeholder="Enter your full name"
                  leftIcon={<User size={18} />}
                />
              )}

              <Input
                label="Email Address"
                type="email"
                placeholder="Enter your email"
                leftIcon={<Mail size={18} />}
              />

              {!isLogin && (
                <>
                  <Input
                    label="Phone Number"
                    type="tel"
                    placeholder="Enter your phone number"
                    leftIcon={<Phone size={18} />}
                  />
                  
                  <Input
                    label="Date of Birth"
                    type="date"
                    leftIcon={<Calendar size={18} />}
                  />
                </>
              )}

              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                leftIcon={<Lock size={18} />}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-neutral-400 hover:text-neutral-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />

              {isLogin && (
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                    />
                    Remember me
                  </label>
                  <a href="#" className="text-primary-600 hover:text-primary-700">
                    Forgot password?
                  </a>
                </div>
              )}

              {/* OTP Section */}
              {otpSent && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                >
                  <Input
                    label="Enter OTP"
                    placeholder="6-digit code"
                    helperText="OTP sent to your email/phone"
                  />
                </motion.div>
              )}

              <Button
                type="submit"
                fullWidth
                size="lg"
                rightIcon={<ArrowRight size={20} />}
              >
                {isLogin ? 'Sign In' : 'Create Account'}
              </Button>

              {/* Biometric Option */}
              {isLogin && (
                <Button variant="outline" fullWidth>
                  <Shield size={18} />
                  Sign in with Biometrics
                </Button>
              )}
            </form>

            {/* Privacy Notice */}
            {!isLogin && (
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-6 text-center">
                By creating an account, you agree to our Terms of Service and Privacy Policy. 
                Your data is HIPAA compliant and encrypted.
              </p>
            )}
          </Card>

          {/* Quick Demo Access */}
          <div className="mt-6 text-center">
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
              Want to try the demo?
            </p>
            <div className="flex gap-2 justify-center flex-wrap">
              {['Patient', 'Doctor', 'Admin'].map((role) => (
                <Button key={role} variant="ghost" size="sm">
                  Demo as {role}
                </Button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
