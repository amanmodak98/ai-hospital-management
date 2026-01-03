import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import {
  TestTube,
  Microscope,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  ArrowLeft,
  FileText,
  Download,
  Upload,
  Search,
  Filter,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function LabDashboard() {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState<'pending' | 'in-progress' | 'completed'>('pending');

  // Mock data
  const labTests = {
    pending: [
      {
        id: 'LT-001',
        patient: 'John Smith',
        age: 45,
        test: 'Complete Blood Count (CBC)',
        priority: 'high',
        orderedBy: 'Dr. Sarah Mitchell',
        orderedAt: '2024-12-18 08:30 AM',
        sampleCollected: true,
      },
      {
        id: 'LT-002',
        patient: 'Mary Johnson',
        age: 32,
        test: 'Lipid Profile',
        priority: 'medium',
        orderedBy: 'Dr. John Anderson',
        orderedAt: '2024-12-18 09:00 AM',
        sampleCollected: true,
      },
      {
        id: 'LT-003',
        patient: 'Robert Davis',
        age: 58,
        test: 'HbA1c (Diabetes)',
        priority: 'low',
        orderedBy: 'Dr. Sarah Mitchell',
        orderedAt: '2024-12-18 09:15 AM',
        sampleCollected: false,
      },
    ],
    'in-progress': [
      {
        id: 'LT-004',
        patient: 'Alice Cooper',
        age: 28,
        test: 'Thyroid Function Test',
        priority: 'medium',
        startedAt: '2024-12-18 08:00 AM',
        estimatedCompletion: '30 min',
        progress: 65,
      },
      {
        id: 'LT-005',
        patient: 'James Wilson',
        age: 52,
        test: 'Liver Function Test',
        priority: 'high',
        startedAt: '2024-12-18 07:45 AM',
        estimatedCompletion: '15 min',
        progress: 85,
      },
    ],
    completed: [
      {
        id: 'LT-006',
        patient: 'Emma Davis',
        age: 35,
        test: 'Urine Analysis',
        priority: 'low',
        completedAt: '2024-12-18 07:30 AM',
        result: 'Normal',
        status: 'normal',
      },
      {
        id: 'LT-007',
        patient: 'Michael Brown',
        age: 41,
        test: 'Blood Sugar (Fasting)',
        priority: 'medium',
        completedAt: '2024-12-18 07:15 AM',
        result: 'Elevated - 145 mg/dL',
        status: 'abnormal',
      },
      {
        id: 'LT-008',
        patient: 'Lisa Anderson',
        age: 29,
        test: 'Complete Blood Count',
        priority: 'high',
        completedAt: '2024-12-18 06:45 AM',
        result: 'Critical - Low Hemoglobin',
        status: 'critical',
      },
    ],
  };

  const stats = [
    { label: 'Pending Tests', value: '15', icon: <Clock />, color: 'text-warning-600' },
    { label: 'In Progress', value: '8', icon: <TestTube />, color: 'text-primary-600' },
    { label: 'Completed Today', value: '42', icon: <CheckCircle />, color: 'text-success-600' },
    { label: 'Critical Results', value: '3', icon: <AlertCircle />, color: 'text-danger-600' },
  ];

  const equipment = [
    { name: 'Hematology Analyzer', status: 'operational', usage: '78%' },
    { name: 'Chemistry Analyzer', status: 'operational', usage: '65%' },
    { name: 'Microscope Station 1', status: 'maintenance', usage: '0%' },
    { name: 'Centrifuge Unit', status: 'operational', usage: '45%' },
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

  const getResultBadge = (status: string) => {
    switch (status) {
      case 'normal':
        return <Badge variant="success">Normal</Badge>;
      case 'abnormal':
        return <Badge variant="warning">Abnormal</Badge>;
      case 'critical':
        return <Badge variant="danger">Critical</Badge>;
      default:
        return <Badge>Pending</Badge>;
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
                  <Microscope className="w-7 h-7 text-primary-600" />
                  Lab Technician Dashboard
                </h1>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Lab Tech: David Chen - Clinical Laboratory, Shift: Day (7 AM - 3 PM)
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" leftIcon={<Upload size={18} />}>
                Upload Results
              </Button>
              <Button leftIcon={<FileText size={18} />}>View Reports</Button>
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
          {/* Left Column - Lab Tests */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tabs */}
            <div className="flex gap-2 p-1 bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700 w-fit">
              {[
                { id: 'pending', label: 'Pending', count: labTests.pending.length },
                { id: 'in-progress', label: 'In Progress', count: labTests['in-progress'].length },
                { id: 'completed', label: 'Completed', count: labTests.completed.length },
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
                  {tab.label}
                  <Badge variant={selectedTab === tab.id ? 'neutral' : 'info'}>{tab.count}</Badge>
                </button>
              ))}
            </div>

            {/* Pending Tests */}
            {selectedTab === 'pending' && (
              <div className="space-y-4">
                {labTests.pending.map((test, index) => (
                  <motion.div
                    key={test.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card padding="md" hover className="cursor-pointer">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <p className="font-mono text-sm text-primary-600">{test.id}</p>
                            <Badge variant={getPriorityColor(test.priority) as any}>
                              {test.priority.toUpperCase()}
                            </Badge>
                            {test.sampleCollected ? (
                              <Badge variant="success">Sample Ready</Badge>
                            ) : (
                              <Badge variant="warning">Awaiting Sample</Badge>
                            )}
                          </div>
                          <h3 className="font-semibold text-lg text-neutral-900 dark:text-white">
                            {test.patient}, {test.age}
                          </h3>
                          <p className="text-neutral-700 dark:text-neutral-300 mt-1">
                            <strong>Test:</strong> {test.test}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                        <span>Ordered by: {test.orderedBy}</span>
                        <span>{test.orderedAt}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" leftIcon={<TestTube size={16} />} disabled={!test.sampleCollected}>
                          Start Test
                        </Button>
                        <Button variant="outline" size="sm" leftIcon={<FileText size={16} />}>
                          View Order
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}

            {/* In Progress Tests */}
            {selectedTab === 'in-progress' && (
              <div className="space-y-4">
                {labTests['in-progress'].map((test, index) => (
                  <motion.div
                    key={test.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card padding="md" className="border-l-4 border-l-primary-600">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <p className="font-mono text-sm text-primary-600">{test.id}</p>
                            <Badge variant={getPriorityColor(test.priority) as any}>
                              {test.priority.toUpperCase()}
                            </Badge>
                          </div>
                          <h3 className="font-semibold text-lg text-neutral-900 dark:text-white">
                            {test.patient}, {test.age}
                          </h3>
                          <p className="text-neutral-700 dark:text-neutral-300 mt-1">
                            <strong>Test:</strong> {test.test}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-neutral-600 dark:text-neutral-400">
                            Est. Completion
                          </p>
                          <p className="text-lg font-semibold text-primary-600">
                            {test.estimatedCompletion}
                          </p>
                        </div>
                      </div>
                      <div className="mb-4">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-neutral-600 dark:text-neutral-400">Progress</span>
                          <span className="font-semibold text-neutral-900 dark:text-white">
                            {test.progress}%
                          </span>
                        </div>
                        <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                          <div
                            className="h-2 rounded-full bg-primary-600 transition-all"
                            style={{ width: `${test.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                        Started: {test.startedAt}
                      </p>
                      <div className="flex gap-2">
                        <Button size="sm" leftIcon={<Upload size={16} />}>
                          Upload Results
                        </Button>
                        <Button variant="outline" size="sm" leftIcon={<FileText size={16} />}>
                          View Details
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Completed Tests */}
            {selectedTab === 'completed' && (
              <div className="space-y-4">
                {labTests.completed.map((test, index) => (
                  <motion.div
                    key={test.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card padding="md" hover>
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <p className="font-mono text-sm text-neutral-600">{test.id}</p>
                            {getResultBadge(test.status)}
                          </div>
                          <h3 className="font-semibold text-lg text-neutral-900 dark:text-white">
                            {test.patient}, {test.age}
                          </h3>
                          <p className="text-neutral-700 dark:text-neutral-300 mt-1">
                            <strong>Test:</strong> {test.test}
                          </p>
                          <p className="text-neutral-700 dark:text-neutral-300 mt-2">
                            <strong>Result:</strong> {test.result}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                        Completed: {test.completedAt}
                      </p>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" leftIcon={<Download size={16} />}>
                          Download Report
                        </Button>
                        <Button variant="outline" size="sm" leftIcon={<FileText size={16} />}>
                          View Full Report
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column - Equipment & Quick Actions */}
          <div className="space-y-6">
            {/* Equipment Status */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
                Equipment Status
              </h2>
              <div className="space-y-3">
                {equipment.map((item, index) => (
                  <Card key={index} padding="sm">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-sm text-neutral-900 dark:text-white">
                        {item.name}
                      </p>
                      <Badge
                        variant={item.status === 'operational' ? 'success' : 'warning'}
                      >
                        {item.status}
                      </Badge>
                    </div>
                    {item.status === 'operational' && (
                      <div>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-neutral-600 dark:text-neutral-400">Usage</span>
                          <span className="font-semibold">{item.usage}</span>
                        </div>
                        <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-1.5">
                          <div
                            className="h-1.5 rounded-full bg-success-600"
                            style={{ width: item.usage }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
                Quick Actions
              </h2>
              <div className="space-y-2">
                <Button fullWidth variant="outline" leftIcon={<Search size={18} />}>
                  Search Tests
                </Button>
                <Button fullWidth variant="outline" leftIcon={<Filter size={18} />}>
                  Filter Results
                </Button>
                <Button fullWidth variant="outline" leftIcon={<Download size={18} />}>
                  Batch Export
                </Button>
                <Button fullWidth variant="outline" leftIcon={<FileText size={18} />}>
                  Quality Control
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
