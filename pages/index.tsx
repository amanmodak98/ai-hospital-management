import React from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { 
  Activity, 
  Shield, 
  Brain, 
  Clock, 
  Users, 
  FileText, 
  Bell,
  TrendingUp,
  ChevronRight,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function LandingPage() {
  const router = useRouter();
  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI-Powered Diagnosis Support',
      description: 'Advanced machine learning algorithms assist doctors with preliminary diagnosis and treatment recommendations.',
      color: 'from-primary-500 to-primary-600',
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: 'Real-time Patient Monitoring',
      description: 'Continuous monitoring with AI-driven alerts for critical health parameters and early warning systems.',
      color: 'from-secondary-500 to-secondary-600',
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Smart Appointment Scheduling',
      description: 'AI optimizes appointment slots based on urgency, doctor availability, and patient needs.',
      color: 'from-accent-500 to-accent-600',
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Automated Report Analysis',
      description: 'Instant analysis and summarization of medical reports with AI-generated insights.',
      color: 'from-success-500 to-success-600',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Resource Management',
      description: 'Intelligent allocation of beds, ICU units, and staff based on predictive analytics.',
      color: 'from-warning-500 to-warning-600',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'HIPAA Compliant & Secure',
      description: 'Enterprise-grade security with end-to-end encryption and compliance certifications.',
      color: 'from-danger-500 to-danger-600',
    },
  ];

  const testimonials = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Chief Medical Officer',
      hospital: 'City General Hospital',
      content: 'The AI-powered insights have transformed how we deliver patient care. Response times are down 40%.',
      avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=2B7FC4&color=fff',
    },
    {
      name: 'Michael Chen',
      role: 'Hospital Administrator',
      hospital: 'Metropolitan Medical Center',
      content: 'Resource optimization has never been better. We\'ve increased bed utilization by 35% while improving patient satisfaction.',
      avatar: 'https://ui-avatars.com/api/?name=Michael+Chen&background=00AF91&color=fff',
    },
    {
      name: 'Dr. Priya Patel',
      role: 'Emergency Department Head',
      hospital: 'Riverside Hospital',
      content: 'The emergency prioritization system is a game-changer. Critical cases are identified and treated faster than ever.',
      avatar: 'https://ui-avatars.com/api/?name=Priya+Patel&background=FF9100&color=fff',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-900 dark:to-neutral-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* AI Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 mb-6"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">AI-Powered Healthcare Management</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-900 dark:text-white mb-6 leading-tight">
              The Future of
              <span className="text-gradient block mt-2">Hospital Management</span>
            </h1>

            <p className="text-xl text-neutral-600 dark:text-neutral-300 mb-10 max-w-2xl mx-auto">
              Intelligent healthcare solutions powered by AI. Streamline operations, enhance patient care, 
              and make data-driven decisions with confidence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="px-8" onClick={() => router.push('/auth')}>
                Get Started
                <ChevronRight className="w-5 h-5 ml-1" />
              </Button>
              <Button variant="outline" size="lg" className="px-8" onClick={() => router.push('/ai-assistant')}>
                Try AI Assistant
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
              {[
                { value: '500+', label: 'Hospitals' },
                { value: '2M+', label: 'Patients' },
                { value: '99.9%', label: 'Uptime' },
                { value: '4.9/5', label: 'Rating' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              className="fill-white dark:fill-neutral-800"
            />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-neutral-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              AI-Powered Features
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Cutting-edge technology designed to enhance every aspect of healthcare delivery
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover padding="lg" className="h-full">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-6`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Role-based Access Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-neutral-900 dark:to-neutral-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Built for Every Healthcare Professional
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Specialized interfaces designed for different roles in your healthcare organization
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { role: 'Patient', icon: <Users />, features: ['Book Appointments', 'View Records', 'AI Health Insights', 'Telemedicine'] },
              { role: 'Doctor', icon: <Activity />, features: ['Patient Queue', 'AI Diagnosis Support', 'E-Prescriptions', 'Analytics'] },
              { role: 'Nurse', icon: <Shield />, features: ['Patient Monitoring', 'Medication Tracking', 'Shift Management', 'Alerts'] },
              { role: 'Admin', icon: <TrendingUp />, features: ['Hospital Analytics', 'Resource Management', 'Staff Scheduling', 'Reports'] },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover padding="lg" className="h-full text-center">
                  <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center mx-auto mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
                    {item.role}
                  </h3>
                  <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                    {item.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-success-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" fullWidth className="mt-6" onClick={() => router.push('/auth')}>
                    Login as {item.role}
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-neutral-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Trusted by Healthcare Leaders
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-400">
              See what healthcare professionals are saying about our platform
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card padding="lg" className="h-full">
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <div className="font-semibold text-neutral-900 dark:text-white">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-neutral-600 dark:text-neutral-400">
                        {testimonial.role}
                      </div>
                      <div className="text-xs text-neutral-500">
                        {testimonial.hospital}
                      </div>
                    </div>
                  </div>
                  <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Ready to Transform Your Hospital?
            </h2>
            <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
              Join hundreds of healthcare institutions using AI to deliver better patient outcomes
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary-600 hover:bg-neutral-100 px-8" onClick={() => router.push('/auth')}>
                Start Free Trial
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 px-8" onClick={() => alert('Contact Sales: sales@aihospital.com')}>
                Contact Sales
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
