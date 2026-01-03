import React from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import {
  Users,
  Building2,
  DollarSign,
  TrendingUp,
  Bed,
  UserCheck,
  Calendar,
  AlertTriangle,
  BarChart3,
  PieChart,
  ArrowLeft,
  Settings,
  FileText,
  Shield,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function AdminDashboard() {
  const router = useRouter();

  // Mock data
  const hospitalStats = [
    { label: 'Total Patients', value: '1,247', change: '+12%', icon: <Users />, color: 'text-primary-600' },
    { label: 'Total Staff', value: '342', change: '+5%', icon: <UserCheck />, color: 'text-secondary-600' },
    { label: 'Bed Occupancy', value: '87%', change: '+3%', icon: <Bed />, color: 'text-warning-600' },
    { label: 'Revenue (MTD)', value: '$2.4M', change: '+18%', icon: <DollarSign />, color: 'text-success-600' },
  ];

  const departmentOccupancy = [
    { name: 'Emergency', total: 50, occupied: 45, percentage: 90, status: 'critical' },
    { name: 'ICU', total: 30, occupied: 26, percentage: 87, status: 'high' },
    { name: 'General Ward', total: 200, occupied: 165, percentage: 83, status: 'normal' },
    { name: 'Pediatrics', total: 40, occupied: 28, percentage: 70, status: 'normal' },
    { name: 'Maternity', total: 25, occupied: 15, percentage: 60, status: 'normal' },
  ];

  const recentActivities = [
    { time: '10 min ago', activity: 'New patient admitted to ICU', department: 'Critical Care' },
    { time: '25 min ago', activity: 'Staff shift change completed', department: 'Operations' },
    { time: '1 hour ago', activity: 'Emergency equipment maintenance', department: 'Maintenance' },
    { time: '2 hours ago', activity: 'Monthly inventory check completed', department: 'Supplies' },
    { time: '3 hours ago', activity: 'New doctor onboarding', department: 'HR' },
  ];

  const staffDistribution = [
    { role: 'Doctors', count: 85, status: 'on-duty', total: 120 },
    { role: 'Nurses', count: 142, status: 'on-duty', total: 180 },
    { role: 'Lab Technicians', count: 28, status: 'on-duty', total: 35 },
    { role: 'Support Staff', count: 45, status: 'on-duty', total: 50 },
  ];

  const alerts = [
    { id: '1', message: 'ICU capacity above 85%', priority: 'high', time: '5 min ago' },
    { id: '2', message: 'Medical supply order pending approval', priority: 'medium', time: '1 hour ago' },
    { id: '3', message: 'Staff performance review due this week', priority: 'low', time: '2 hours ago' },
  ];

  const getOccupancyColor = (status: string) => {
    switch (status) {
      case 'critical':
        return 'bg-danger-600';
      case 'high':
        return 'bg-warning-600';
      case 'normal':
        return 'bg-success-600';
      default:
        return 'bg-neutral-600';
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
                  <Shield className="w-7 h-7 text-primary-600" />
                  Admin Dashboard
                </h1>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Hospital Management & Analytics
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" leftIcon={<FileText size={18} />}>
                Reports
              </Button>
              <Button leftIcon={<Settings size={18} />}>Settings</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {hospitalStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card padding="md" className="hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <div className={`${stat.color} bg-opacity-10 p-3 rounded-lg`}>{stat.icon}</div>
                  <Badge variant="success">{stat.change}</Badge>
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">{stat.label}</p>
                <p className="text-3xl font-bold text-neutral-900 dark:text-white mt-1">
                  {stat.value}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Department Occupancy & Staff */}
          <div className="lg:col-span-2 space-y-6">
            {/* Department Occupancy */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
                <Building2 className="w-6 h-6" />
                Department Occupancy
              </h2>
              <Card padding="md">
                <div className="space-y-4">
                  {departmentOccupancy.map((dept, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="font-semibold text-neutral-900 dark:text-white">
                            {dept.name}
                          </p>
                          <p className="text-sm text-neutral-600 dark:text-neutral-400">
                            {dept.occupied}/{dept.total} beds
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                            {dept.percentage}%
                          </p>
                        </div>
                      </div>
                      <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full transition-all ${getOccupancyColor(
                            dept.status
                          )}`}
                          style={{ width: `${dept.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Staff Distribution */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
                <UserCheck className="w-6 h-6" />
                Staff Distribution
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {staffDistribution.map((staff, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card padding="md" hover>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">
                        {staff.role}
                      </p>
                      <div className="flex items-baseline gap-2">
                        <p className="text-3xl font-bold text-neutral-900 dark:text-white">
                          {staff.count}
                        </p>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                          / {staff.total}
                        </p>
                      </div>
                      <Badge variant="success" className="mt-2">
                        On Duty
                      </Badge>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Analytics Cards */}
            <div className="grid grid-cols-2 gap-4">
              <Card padding="md" hover className="cursor-pointer">
                <BarChart3 className="w-8 h-8 text-primary-600 mb-3" />
                <h3 className="font-semibold text-neutral-900 dark:text-white mb-1">
                  Performance Analytics
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  View detailed hospital performance metrics
                </p>
              </Card>
              <Card padding="md" hover className="cursor-pointer">
                <PieChart className="w-8 h-8 text-secondary-600 mb-3" />
                <h3 className="font-semibold text-neutral-900 dark:text-white mb-1">
                  Financial Reports
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Revenue, expenses, and budget analysis
                </p>
              </Card>
            </div>
          </div>

          {/* Right Column - Alerts & Activities */}
          <div className="space-y-6">
            {/* Alerts */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6" />
                System Alerts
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
                      <AlertTriangle
                        className={`w-5 h-5 mt-1 ${
                          alert.priority === 'high'
                            ? 'text-danger-600'
                            : alert.priority === 'medium'
                            ? 'text-warning-600'
                            : 'text-info-600'
                        }`}
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-neutral-900 dark:text-white">
                          {alert.message}
                        </p>
                        <p className="text-xs text-neutral-500 mt-1">{alert.time}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recent Activities */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
                Recent Activities
              </h2>
              <Card padding="md">
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 pb-4 border-b border-neutral-200 dark:border-neutral-700 last:border-0 last:pb-0"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary-600 mt-2"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-neutral-900 dark:text-white">
                          {activity.activity}
                        </p>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                          {activity.department}
                        </p>
                        <p className="text-xs text-neutral-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Quick Actions */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
                Quick Actions
              </h2>
              <div className="space-y-2">
                <Button fullWidth variant="outline" leftIcon={<Users size={18} />}>
                  Manage Staff
                </Button>
                <Button fullWidth variant="outline" leftIcon={<Calendar size={18} />}>
                  Schedule Management
                </Button>
                <Button fullWidth variant="outline" leftIcon={<FileText size={18} />}>
                  Generate Reports
                </Button>
                <Button fullWidth variant="outline" leftIcon={<Settings size={18} />}>
                  System Settings
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
