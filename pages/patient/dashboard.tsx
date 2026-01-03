import React from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  FileText,
  Activity,
  Bell,
  MessageCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  Heart,
  Thermometer,
  Droplet,
  Wind,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function PatientDashboard() {
  // Mock data
  const upcomingAppointments = [
    {
      id: '1',
      doctorName: 'Dr. Sarah Johnson',
      specialization: 'Cardiologist',
      date: '2024-12-18',
      time: '10:00 AM',
      type: 'Follow-up',
      status: 'confirmed',
    },
    {
      id: '2',
      doctorName: 'Dr. Michael Chen',
      specialization: 'General Physician',
      date: '2024-12-20',
      time: '2:30 PM',
      type: 'Regular Checkup',
      status: 'scheduled',
    },
  ];

  const aiHealthInsights = [
    {
      type: 'health_alert',
      severity: 'info',
      title: 'Great Progress on Heart Health',
      description: 'Your heart rate has been consistently in the healthy range. Keep up the good work!',
      icon: <Heart className="w-5 h-5" />,
      confidence: 92,
    },
    {
      type: 'recommendation',
      severity: 'warning',
      title: 'Hydration Reminder',
      description: 'AI suggests increasing water intake based on your activity levels.',
      icon: <Droplet className="w-5 h-5" />,
      confidence: 85,
    },
    {
      type: 'risk_prediction',
      severity: 'info',
      title: 'Blood Pressure Monitoring',
      description: 'Schedule a BP check-up this week as per your medication plan.',
      icon: <Activity className="w-5 h-5" />,
      confidence: 88,
    },
  ];

  const vitalSigns = [
    { label: 'Heart Rate', value: '72 bpm', icon: <Heart />, status: 'normal', color: 'text-success-600' },
    { label: 'Blood Pressure', value: '120/80', icon: <Activity />, status: 'normal', color: 'text-success-600' },
    { label: 'Temperature', value: '98.6°F', icon: <Thermometer />, status: 'normal', color: 'text-success-600' },
    { label: 'Oxygen Level', value: '98%', icon: <Wind />, status: 'normal', color: 'text-success-600' },
  ];

  const recentPrescriptions = [
    {
      id: '1',
      doctorName: 'Dr. Sarah Johnson',
      date: '2024-12-10',
      medications: ['Aspirin 75mg', 'Atorvastatin 20mg'],
    },
    {
      id: '2',
      doctorName: 'Dr. Michael Chen',
      date: '2024-11-28',
      medications: ['Metformin 500mg', 'Vitamin D3'],
    },
  ];

  const medicalHistory = [
    { date: '2024-12-10', event: 'Cardiology Consultation', doctor: 'Dr. Sarah Johnson', type: 'consultation' },
    { date: '2024-11-28', event: 'Blood Test - Complete Panel', doctor: 'Lab Department', type: 'test' },
    { date: '2024-11-15', event: 'General Checkup', doctor: 'Dr. Michael Chen', type: 'checkup' },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      {/* Header */}
      <header className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-xl font-semibold text-neutral-900 dark:text-white">
                Welcome back, John Doe
              </h1>
              <p className="text-sm text-neutral-500">Patient ID: P-12345</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-danger-500 rounded-full"></span>
              </button>
              <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 flex items-center justify-center font-semibold">
                JD
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* AI Health Insights */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>AI Health Insights</CardTitle>
                    <CardDescription>Personalized recommendations powered by AI</CardDescription>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-xs font-medium">
                    AI Powered
                  </div>
                </div>
              </CardHeader>

              <div className="space-y-3 px-6 pb-6">
                {aiHealthInsights.map((insight, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-lg border-l-4 ${
                      insight.severity === 'warning'
                        ? 'bg-warning-50 dark:bg-warning-900/10 border-warning-500'
                        : 'bg-primary-50 dark:bg-primary-900/10 border-primary-500'
                    }`}
                  >
                    <div className="flex gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        insight.severity === 'warning'
                          ? 'bg-warning-100 dark:bg-warning-900/30 text-warning-600'
                          : 'bg-primary-100 dark:bg-primary-900/30 text-primary-600'
                      }`}>
                        {insight.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-1">
                          <h4 className="font-semibold text-neutral-900 dark:text-white">
                            {insight.title}
                          </h4>
                          <span className="text-xs text-neutral-500">
                            {insight.confidence}% confident
                          </span>
                        </div>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                          {insight.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Vital Signs */}
            <Card>
              <CardHeader>
                <CardTitle>Current Vital Signs</CardTitle>
                <CardDescription>Last updated: Today, 9:30 AM</CardDescription>
              </CardHeader>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6 pb-6">
                {vitalSigns.map((vital, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg bg-neutral-50 dark:bg-neutral-700/50 border border-neutral-200 dark:border-neutral-600"
                  >
                    <div className={`w-10 h-10 rounded-full bg-success-100 dark:bg-success-900/30 flex items-center justify-center mb-3 ${vital.color}`}>
                      {vital.icon}
                    </div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">
                      {vital.label}
                    </div>
                    <div className="text-2xl font-bold text-neutral-900 dark:text-white">
                      {vital.value}
                    </div>
                    <Badge variant="success" size="sm" className="mt-2">
                      {vital.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            {/* Upcoming Appointments */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Upcoming Appointments</CardTitle>
                    <CardDescription>Your scheduled consultations</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <Calendar size={16} />
                    Book New
                  </Button>
                </div>
              </CardHeader>

              <div className="divide-y divide-neutral-200 dark:divide-neutral-700">
                {upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="p-6 hover:bg-neutral-50 dark:hover:bg-neutral-700/50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 font-semibold">
                          {appointment.doctorName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h4 className="font-semibold text-neutral-900 dark:text-white">
                            {appointment.doctorName}
                          </h4>
                          <p className="text-sm text-neutral-600 dark:text-neutral-400">
                            {appointment.specialization}
                          </p>
                          <div className="flex items-center gap-3 mt-2 text-sm">
                            <span className="flex items-center gap-1 text-neutral-600 dark:text-neutral-400">
                              <Calendar size={14} />
                              {new Date(appointment.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </span>
                            <span className="flex items-center gap-1 text-neutral-600 dark:text-neutral-400">
                              <Clock size={14} />
                              {appointment.time}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={appointment.status === 'confirmed' ? 'success' : 'info'}>
                          {appointment.status}
                        </Badge>
                        <p className="text-xs text-neutral-500 mt-2">{appointment.type}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button size="sm" className="flex-1">
                        Join Video Call
                      </Button>
                      <Button size="sm" variant="outline">
                        Reschedule
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <div className="px-6 pb-6 space-y-2">
                <Button fullWidth variant="primary" leftIcon={<Calendar size={18} />}>
                  Book Appointment
                </Button>
                <Button fullWidth variant="outline" leftIcon={<FileText size={18} />}>
                  View Medical Records
                </Button>
                <Button fullWidth variant="outline" leftIcon={<MessageCircle size={18} />} onClick={() => window.location.href = '/ai-assistant'}>
                  Chat with AI Assistant
                </Button>
                <Button fullWidth variant="outline" leftIcon={<Activity size={18} />}>
                  Track Symptoms
                </Button>
              </div>
            </Card>

            {/* Recent Prescriptions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Prescriptions</CardTitle>
              </CardHeader>
              <div className="px-6 pb-6 space-y-3">
                {recentPrescriptions.map((prescription) => (
                  <div
                    key={prescription.id}
                    className="p-3 rounded-lg bg-neutral-50 dark:bg-neutral-700/50 border border-neutral-200 dark:border-neutral-600"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-neutral-900 dark:text-white">
                        {prescription.doctorName}
                      </span>
                      <span className="text-xs text-neutral-500">
                        {new Date(prescription.date).toLocaleDateString()}
                      </span>
                    </div>
                    <ul className="space-y-1">
                      {prescription.medications.map((med, idx) => (
                        <li key={idx} className="text-xs text-neutral-600 dark:text-neutral-400 flex items-center gap-1">
                          <span className="w-1 h-1 rounded-full bg-primary-500"></span>
                          {med}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <Button fullWidth variant="ghost" size="sm">
                  View All Prescriptions
                </Button>
              </div>
            </Card>

            {/* Medical History Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Medical History</CardTitle>
              </CardHeader>
              <div className="px-6 pb-6">
                <div className="space-y-4">
                  {medicalHistory.map((item, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          item.type === 'test' ? 'bg-warning-100 text-warning-600' :
                          item.type === 'consultation' ? 'bg-primary-100 text-primary-600' :
                          'bg-success-100 text-success-600'
                        }`}>
                          <FileText size={14} />
                        </div>
                        {index !== medicalHistory.length - 1 && (
                          <div className="w-0.5 h-full bg-neutral-200 dark:bg-neutral-700 mt-2"></div>
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <p className="text-sm font-medium text-neutral-900 dark:text-white">
                          {item.event}
                        </p>
                        <p className="text-xs text-neutral-500 mt-1">{item.doctor}</p>
                        <p className="text-xs text-neutral-400 mt-0.5">
                          {new Date(item.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button fullWidth variant="ghost" size="sm" className="mt-4">
                  View Complete History
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Floating AI Chatbot Button */}
      <button className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center group">
        <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
      </button>
    </div>
  );
}
