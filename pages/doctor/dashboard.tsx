import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import {
  Calendar,
  Users,
  Activity,
  FileText,
  Clock,
  Brain,
  Stethoscope,
  ClipboardCheck,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  XCircle,
  ArrowLeft,
  MessageSquare,
  Pill,
  UserCheck,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function DoctorDashboard() {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState<'queue' | 'appointments' | 'patients'>('queue');

  // Mock data
  const patientQueue = [
    {
      id: '1',
      name: 'John Smith',
      age: 45,
      priority: 'high',
      condition: 'Chest Pain',
      waitTime: '15 min',
      vitals: { bp: '145/90', hr: '88', temp: '98.6°F' },
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      age: 32,
      priority: 'medium',
      condition: 'Follow-up Checkup',
      waitTime: '25 min',
      vitals: { bp: '120/80', hr: '72', temp: '98.2°F' },
    },
    {
      id: '3',
      name: 'Michael Brown',
      age: 58,
      priority: 'low',
      condition: 'Routine Physical',
      waitTime: '40 min',
      vitals: { bp: '130/85', hr: '75', temp: '97.9°F' },
    },
  ];

  const todayAppointments = [
    { time: '09:00 AM', patient: 'Alice Cooper', type: 'Consultation', status: 'completed' },
    { time: '09:30 AM', patient: 'Bob Wilson', type: 'Follow-up', status: 'completed' },
    { time: '10:00 AM', patient: 'John Smith', type: 'Emergency', status: 'in-progress' },
    { time: '10:30 AM', patient: 'Sarah Johnson', type: 'Checkup', status: 'waiting' },
    { time: '11:00 AM', patient: 'Michael Brown', type: 'Physical', status: 'waiting' },
    { time: '02:00 PM', patient: 'Emma Davis', type: 'Consultation', status: 'scheduled' },
  ];

  const aiInsights = [
    {
      patient: 'John Smith',
      insight: 'Possible cardiovascular concern - recommend ECG',
      confidence: 'high',
      icon: <AlertCircle className="w-5 h-5" />,
    },
    {
      patient: 'Sarah Johnson',
      insight: 'All vitals within normal range',
      confidence: 'high',
      icon: <CheckCircle className="w-5 h-5" />,
    },
    {
      patient: 'Michael Brown',
      insight: 'Slight BP elevation - monitor trend',
      confidence: 'medium',
      icon: <Activity className="w-5 h-5" />,
    },
  ];

  const stats = [
    { label: 'Patients Today', value: '12', icon: <Users />, color: 'text-primary-600' },
    { label: 'In Queue', value: '3', icon: <Clock />, color: 'text-warning-600' },
    { label: 'Completed', value: '9', icon: <CheckCircle />, color: 'text-success-600' },
    { label: 'Avg Wait Time', value: '18m', icon: <TrendingUp />, color: 'text-secondary-600' },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'danger';
      case 'medium':
        return 'warning';
      case 'low':
        return 'info';
      default:
        return 'neutral';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success">Completed</Badge>;
      case 'in-progress':
        return <Badge variant="warning">In Progress</Badge>;
      case 'waiting':
        return <Badge variant="info">Waiting</Badge>;
      case 'scheduled':
        return <Badge variant="neutral">Scheduled</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      {/* Header */}
      <div className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => router.push('/')}>
                <ArrowLeft size={20} />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                  <Stethoscope className="w-7 h-7 text-primary-600" />
                  Doctor Dashboard
                </h1>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Dr. Sarah Mitchell - Cardiologist
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" leftIcon={<MessageSquare size={18} />}>
                Messages
              </Button>
              <Button leftIcon={<Brain size={18} />} onClick={() => router.push('/ai-assistant')}>
                AI Assistant
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card padding="md" className="hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">{stat.label}</p>
                    <p className="text-3xl font-bold text-neutral-900 dark:text-white mt-1">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`${stat.color} bg-opacity-10 p-3 rounded-lg`}>{stat.icon}</div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 p-1 bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700 w-fit">
          {[
            { id: 'queue', label: 'Patient Queue', icon: <Users size={18} /> },
            { id: 'appointments', label: "Today's Schedule", icon: <Calendar size={18} /> },
            { id: 'patients', label: 'AI Insights', icon: <Brain size={18} /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                selectedTab === tab.id
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content based on selected tab */}
        {selectedTab === 'queue' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
              Current Patient Queue
            </h2>
            {patientQueue.map((patient, index) => (
              <motion.div
                key={patient.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card padding="md" hover className="cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg text-neutral-900 dark:text-white">
                          {patient.name}
                        </h3>
                        <Badge variant={getPriorityColor(patient.priority) as any}>
                          {patient.priority.toUpperCase()}
                        </Badge>
                        <span className="text-sm text-neutral-600 dark:text-neutral-400">
                          Age: {patient.age}
                        </span>
                      </div>
                      <p className="text-neutral-700 dark:text-neutral-300 mb-3">
                        <strong>Condition:</strong> {patient.condition}
                      </p>
                      <div className="flex gap-4 text-sm">
                        <span className="text-neutral-600 dark:text-neutral-400">
                          <strong>BP:</strong> {patient.vitals.bp}
                        </span>
                        <span className="text-neutral-600 dark:text-neutral-400">
                          <strong>HR:</strong> {patient.vitals.hr}
                        </span>
                        <span className="text-neutral-600 dark:text-neutral-400">
                          <strong>Temp:</strong> {patient.vitals.temp}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-3">
                      <div className="text-right">
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">Wait Time</p>
                        <p className="text-lg font-semibold text-warning-600">{patient.waitTime}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" leftIcon={<UserCheck size={16} />}>
                          See Patient
                        </Button>
                        <Button variant="outline" size="sm" leftIcon={<FileText size={16} />}>
                          View Records
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {selectedTab === 'appointments' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
              Today's Appointments
            </h2>
            {todayAppointments.map((appointment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card padding="md" hover>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-center min-w-[80px]">
                        <Clock className="w-5 h-5 mx-auto mb-1 text-primary-600" />
                        <p className="font-semibold text-neutral-900 dark:text-white">
                          {appointment.time}
                        </p>
                      </div>
                      <div className="w-px h-12 bg-neutral-200 dark:bg-neutral-700"></div>
                      <div>
                        <h3 className="font-semibold text-neutral-900 dark:text-white">
                          {appointment.patient}
                        </h3>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                          {appointment.type}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusBadge(appointment.status)}
                      {appointment.status === 'waiting' && (
                        <Button size="sm">Start Consultation</Button>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {selectedTab === 'patients' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
              AI-Powered Patient Insights
            </h2>
            {aiInsights.map((insight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card padding="md" className="border-l-4 border-l-primary-600">
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-lg ${
                        insight.confidence === 'high'
                          ? 'bg-danger-100 text-danger-600 dark:bg-danger-900/30'
                          : 'bg-warning-100 text-warning-600 dark:bg-warning-900/30'
                      }`}
                    >
                      {insight.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-neutral-900 dark:text-white">
                          {insight.patient}
                        </h3>
                        <Badge
                          variant={
                            insight.confidence === 'high' ? 'danger' : 'warning'
                          }
                        >
                          {insight.confidence} confidence
                        </Badge>
                      </div>
                      <p className="text-neutral-700 dark:text-neutral-300">{insight.insight}</p>
                    </div>
                    <Button variant="outline" size="sm" leftIcon={<Brain size={16} />}>
                      View Details
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}

            {/* AI Assistant Card */}
            <Card padding="lg" className="bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 border-primary-200 dark:border-primary-800">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2 flex items-center gap-2">
                    <Brain className="w-6 h-6 text-primary-600" />
                    AI Diagnosis Assistant
                  </h3>
                  <p className="text-neutral-700 dark:text-neutral-300 mb-4">
                    Get AI-powered diagnosis support, treatment recommendations, and medical literature insights
                  </p>
                  <Button leftIcon={<MessageSquare size={18} />} onClick={() => router.push('/ai-assistant')}>
                    Start AI Consultation
                  </Button>
                </div>

              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
