import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import {
  Activity,
  Users,
  Pill,
  Bell,
  Clock,
  AlertCircle,
  CheckCircle,
  Heart,
  Thermometer,
  Droplet,
  ArrowLeft,
  ClipboardList,
  Syringe,
  UserCheck,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function NurseDashboard() {
  const router = useRouter();

  // Mock data
  const assignedPatients = [
    {
      id: '1',
      name: 'John Smith',
      room: '301-A',
      condition: 'Post-Surgery Recovery',
      vitals: { bp: '120/80', hr: '72', temp: '98.6°F', o2: '98%' },
      medications: ['Aspirin 100mg', 'Lisinopril 10mg'],
      nextCheck: '30 min',
      status: 'stable',
    },
    {
      id: '2',
      name: 'Mary Johnson',
      room: '302-B',
      condition: 'Pneumonia Treatment',
      vitals: { bp: '135/85', hr: '88', temp: '101.2°F', o2: '94%' },
      medications: ['Azithromycin 500mg', 'Albuterol'],
      nextCheck: '15 min',
      status: 'critical',
    },
    {
      id: '3',
      name: 'Robert Davis',
      room: '303-A',
      condition: 'Diabetes Management',
      vitals: { bp: '128/82', hr: '76', temp: '98.4°F', o2: '97%' },
      medications: ['Insulin', 'Metformin 500mg'],
      nextCheck: '1 hour',
      status: 'stable',
    },
  ];

  const medicationSchedule = [
    { time: '08:00 AM', patient: 'John Smith', room: '301-A', medication: 'Aspirin 100mg', status: 'completed' },
    { time: '09:00 AM', patient: 'Mary Johnson', room: '302-B', medication: 'Azithromycin 500mg', status: 'completed' },
    { time: '10:00 AM', patient: 'Robert Davis', room: '303-A', medication: 'Insulin 10 units', status: 'pending' },
    { time: '12:00 PM', patient: 'John Smith', room: '301-A', medication: 'Lisinopril 10mg', status: 'upcoming' },
    { time: '02:00 PM', patient: 'Mary Johnson', room: '302-B', medication: 'Albuterol Nebulizer', status: 'upcoming' },
  ];

  const alerts = [
    {
      id: '1',
      patient: 'Mary Johnson',
      room: '302-B',
      message: 'High fever detected - 101.2°F',
      priority: 'high',
      time: '5 min ago',
    },
    {
      id: '2',
      patient: 'Robert Davis',
      room: '303-A',
      message: 'Blood glucose check due',
      priority: 'medium',
      time: '10 min ago',
    },
    {
      id: '3',
      patient: 'John Smith',
      room: '301-A',
      message: 'Vitals check scheduled',
      priority: 'low',
      time: '20 min ago',
    },
  ];

  const stats = [
    { label: 'Assigned Patients', value: '8', icon: <Users />, color: 'text-primary-600' },
    { label: 'Critical Alerts', value: '2', icon: <AlertCircle />, color: 'text-danger-600' },
    { label: 'Medications Due', value: '5', icon: <Pill />, color: 'text-warning-600' },
    { label: 'Tasks Completed', value: '12', icon: <CheckCircle />, color: 'text-success-600' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical':
        return 'danger';
      case 'stable':
        return 'success';
      case 'warning':
        return 'warning';
      default:
        return 'neutral';
    }
  };

  const getMedicationBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success">Completed</Badge>;
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'upcoming':
        return <Badge variant="info">Upcoming</Badge>;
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
                  <Activity className="w-7 h-7 text-primary-600" />
                  Nurse Dashboard
                </h1>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Nurse Emily Roberts - Ward 3, Shift: Day (7 AM - 7 PM)
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" leftIcon={<Bell size={18} />}>
                Alerts (3)
              </Button>
              <Button leftIcon={<ClipboardList size={18} />}>Log Activity</Button>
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

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Assigned Patients */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
              Assigned Patients
            </h2>
            {assignedPatients.map((patient, index) => (
              <motion.div
                key={patient.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card padding="md" hover className="cursor-pointer">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg text-neutral-900 dark:text-white">
                          {patient.name}
                        </h3>
                        <Badge variant={getStatusColor(patient.status) as any}>
                          {patient.status.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        Room: {patient.room} • {patient.condition}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">Next Check</p>
                      <p className="text-sm font-semibold text-warning-600">{patient.nextCheck}</p>
                    </div>
                  </div>

                  {/* Vitals */}
                  <div className="grid grid-cols-4 gap-3 mb-4 p-3 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
                    <div className="text-center">
                      <Activity className="w-4 h-4 mx-auto mb-1 text-danger-600" />
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">BP</p>
                      <p className="font-semibold text-sm">{patient.vitals.bp}</p>
                    </div>
                    <div className="text-center">
                      <Heart className="w-4 h-4 mx-auto mb-1 text-danger-600" />
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">HR</p>
                      <p className="font-semibold text-sm">{patient.vitals.hr}</p>
                    </div>
                    <div className="text-center">
                      <Thermometer className="w-4 h-4 mx-auto mb-1 text-warning-600" />
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">Temp</p>
                      <p className="font-semibold text-sm">{patient.vitals.temp}</p>
                    </div>
                    <div className="text-center">
                      <Droplet className="w-4 h-4 mx-auto mb-1 text-primary-600" />
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">O₂</p>
                      <p className="font-semibold text-sm">{patient.vitals.o2}</p>
                    </div>
                  </div>

                  {/* Medications */}
                  <div className="mb-4">
                    <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Current Medications:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {patient.medications.map((med, i) => (
                        <Badge key={i} variant="info">
                          <Pill size={12} className="mr-1" />
                          {med}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button size="sm" leftIcon={<UserCheck size={16} />}>
                      Record Vitals
                    </Button>
                    <Button variant="outline" size="sm" leftIcon={<Pill size={16} />}>
                      Give Medication
                    </Button>
                    <Button variant="outline" size="sm" leftIcon={<ClipboardList size={16} />}>
                      View Chart
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Right Column - Alerts & Schedule */}
          <div className="space-y-6">
            {/* Alerts */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
                Active Alerts
              </h2>
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <Card
                    key={alert.id}
                    padding="sm"
                    className={`border-l-4 ${
                      alert.priority === 'high'
                        ? 'border-l-danger-600'
                        : alert.priority === 'medium'
                        ? 'border-l-warning-600'
                        : 'border-l-info-600'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle
                        className={`w-5 h-5 mt-1 ${
                          alert.priority === 'high'
                            ? 'text-danger-600'
                            : alert.priority === 'medium'
                            ? 'text-warning-600'
                            : 'text-info-600'
                        }`}
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-sm text-neutral-900 dark:text-white">
                          {alert.patient} - {alert.room}
                        </p>
                        <p className="text-xs text-neutral-700 dark:text-neutral-300 mt-1">
                          {alert.message}
                        </p>
                        <p className="text-xs text-neutral-500 mt-1">{alert.time}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Medication Schedule */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
                Medication Schedule
              </h2>
              <div className="space-y-2">
                {medicationSchedule.map((med, index) => (
                  <Card key={index} padding="sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-center min-w-[60px]">
                          <Clock className="w-4 h-4 mx-auto mb-1 text-primary-600" />
                          <p className="text-xs font-semibold">{med.time}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-neutral-900 dark:text-white">
                            {med.patient}
                          </p>
                          <p className="text-xs text-neutral-600 dark:text-neutral-400">
                            {med.medication}
                          </p>
                        </div>
                      </div>
                      {getMedicationBadge(med.status)}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
