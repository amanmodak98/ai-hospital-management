import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/Modal';
import {
  Heart,
  Activity,
  Calendar,
  Mail,
  Lock,
  Search,
  AlertCircle,
} from 'lucide-react';

export default function ComponentShowcase() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            Component Showcase
          </h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-400">
            A comprehensive preview of all UI components
          </p>
        </div>

        {/* Buttons Section */}
        <section className="mb-16">
          <Card>
            <CardHeader>
              <CardTitle>Buttons</CardTitle>
              <CardDescription>Various button styles and states</CardDescription>
            </CardHeader>
            <div className="px-6 pb-6 space-y-6">
              {/* Button Variants */}
              <div>
                <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                  Variants
                </h3>
                <div className="flex flex-wrap gap-3">
                  <Button variant="primary">Primary Button</Button>
                  <Button variant="secondary">Secondary Button</Button>
                  <Button variant="outline">Outline Button</Button>
                  <Button variant="ghost">Ghost Button</Button>
                  <Button variant="danger">Danger Button</Button>
                </div>
              </div>

              {/* Button Sizes */}
              <div>
                <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                  Sizes
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </div>
              </div>

              {/* Button with Icons */}
              <div>
                <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                  With Icons
                </h3>
                <div className="flex flex-wrap gap-3">
                  <Button leftIcon={<Heart size={18} />}>With Left Icon</Button>
                  <Button rightIcon={<Activity size={18} />}>With Right Icon</Button>
                  <Button leftIcon={<Calendar size={18} />} rightIcon={<Activity size={18} />}>
                    Both Icons
                  </Button>
                </div>
              </div>

              {/* Button States */}
              <div>
                <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                  States
                </h3>
                <div className="flex flex-wrap gap-3">
                  <Button isLoading>Loading</Button>
                  <Button disabled>Disabled</Button>
                  <Button fullWidth>Full Width Button</Button>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Badges Section */}
        <section className="mb-16">
          <Card>
            <CardHeader>
              <CardTitle>Badges</CardTitle>
              <CardDescription>Status indicators and labels</CardDescription>
            </CardHeader>
            <div className="px-6 pb-6 space-y-6">
              {/* Badge Variants */}
              <div>
                <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                  Variants
                </h3>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="danger">Danger</Badge>
                  <Badge variant="info">Info</Badge>
                  <Badge variant="neutral">Neutral</Badge>
                </div>
              </div>

              {/* Badge Sizes */}
              <div>
                <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                  Sizes
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge size="sm">Small</Badge>
                  <Badge size="md">Medium</Badge>
                  <Badge size="lg">Large</Badge>
                </div>
              </div>

              {/* Badge with Dot */}
              <div>
                <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                  With Status Dot
                </h3>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="success" dot>Active</Badge>
                  <Badge variant="warning" dot>Pending</Badge>
                  <Badge variant="danger" dot>Critical</Badge>
                  <Badge variant="info" dot>Online</Badge>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Inputs Section */}
        <section className="mb-16">
          <Card>
            <CardHeader>
              <CardTitle>Input Fields</CardTitle>
              <CardDescription>Form input components with various states</CardDescription>
            </CardHeader>
            <div className="px-6 pb-6 space-y-6">
              {/* Basic Input */}
              <div>
                <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                  Basic Input
                </h3>
                <Input
                  label="Email Address"
                  placeholder="Enter your email"
                  helperText="We'll never share your email with anyone else."
                />
              </div>

              {/* Input with Icons */}
              <div>
                <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                  With Icons
                </h3>
                <div className="space-y-3">
                  <Input
                    label="Email"
                    placeholder="Enter your email"
                    leftIcon={<Mail size={18} />}
                  />
                  <Input
                    label="Search"
                    placeholder="Search..."
                    leftIcon={<Search size={18} />}
                  />
                  <Input
                    label="Password"
                    type="password"
                    placeholder="Enter password"
                    leftIcon={<Lock size={18} />}
                  />
                </div>
              </div>

              {/* Input States */}
              <div>
                <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                  Error State
                </h3>
                <Input
                  label="Username"
                  placeholder="Enter username"
                  error="This username is already taken"
                  leftIcon={<AlertCircle size={18} />}
                />
              </div>

              {/* Disabled Input */}
              <div>
                <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                  Disabled State
                </h3>
                <Input
                  label="Disabled Input"
                  placeholder="This is disabled"
                  disabled
                />
              </div>
            </div>
          </Card>
        </section>

        {/* Cards Section */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Basic Card */}
            <Card>
              <CardHeader>
                <CardTitle>Basic Card</CardTitle>
                <CardDescription>A simple card with header</CardDescription>
              </CardHeader>
              <div className="px-6 pb-6">
                <p className="text-neutral-600 dark:text-neutral-400">
                  This is a basic card component with padding and shadow.
                </p>
              </div>
            </Card>

            {/* Hover Card */}
            <Card hover>
              <CardHeader>
                <CardTitle>Hover Card</CardTitle>
                <CardDescription>Hover to see effect</CardDescription>
              </CardHeader>
              <div className="px-6 pb-6">
                <p className="text-neutral-600 dark:text-neutral-400">
                  This card has a hover effect with elevation change.
                </p>
              </div>
            </Card>

            {/* Card with Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Statistics Card</CardTitle>
              </CardHeader>
              <div className="px-6 pb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600">
                    <Heart size={24} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-neutral-900 dark:text-white">
                      256
                    </div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      Total Patients
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Modal Section */}
        <section className="mb-16">
          <Card>
            <CardHeader>
              <CardTitle>Modals</CardTitle>
              <CardDescription>Dialog components for overlays</CardDescription>
            </CardHeader>
            <div className="px-6 pb-6">
              <Button onClick={() => setIsModalOpen(true)}>
                Open Modal
              </Button>

              <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Example Modal"
                size="md"
              >
                <ModalBody>
                  <p className="text-neutral-700 dark:text-neutral-300">
                    This is an example modal dialog. You can put any content here,
                    including forms, images, or other components.
                  </p>
                  <div className="mt-4 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                    <p className="text-sm text-primary-800 dark:text-primary-300">
                      💡 Modals are great for focused interactions without leaving
                      the current page context.
                    </p>
                  </div>
                </ModalBody>
                <ModalFooter>
                  <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button variant="primary" onClick={() => setIsModalOpen(false)}>
                    Confirm
                  </Button>
                </ModalFooter>
              </Modal>
            </div>
          </Card>
        </section>

        {/* Color Palette Section */}
        <section className="mb-16">
          <Card>
            <CardHeader>
              <CardTitle>Color Palette</CardTitle>
              <CardDescription>Design system color tokens</CardDescription>
            </CardHeader>
            <div className="px-6 pb-6 space-y-6">
              {/* Primary Colors */}
              <div>
                <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                  Primary (Medical Blue)
                </h3>
                <div className="grid grid-cols-5 gap-2">
                  <div className="h-20 rounded-lg bg-primary-100 flex items-center justify-center text-xs font-medium">
                    100
                  </div>
                  <div className="h-20 rounded-lg bg-primary-300 flex items-center justify-center text-xs font-medium text-white">
                    300
                  </div>
                  <div className="h-20 rounded-lg bg-primary-500 flex items-center justify-center text-xs font-medium text-white">
                    500
                  </div>
                  <div className="h-20 rounded-lg bg-primary-700 flex items-center justify-center text-xs font-medium text-white">
                    700
                  </div>
                  <div className="h-20 rounded-lg bg-primary-900 flex items-center justify-center text-xs font-medium text-white">
                    900
                  </div>
                </div>
              </div>

              {/* Secondary Colors */}
              <div>
                <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                  Secondary (Healthcare Teal)
                </h3>
                <div className="grid grid-cols-5 gap-2">
                  <div className="h-20 rounded-lg bg-secondary-100 flex items-center justify-center text-xs font-medium">
                    100
                  </div>
                  <div className="h-20 rounded-lg bg-secondary-300 flex items-center justify-center text-xs font-medium text-white">
                    300
                  </div>
                  <div className="h-20 rounded-lg bg-secondary-500 flex items-center justify-center text-xs font-medium text-white">
                    500
                  </div>
                  <div className="h-20 rounded-lg bg-secondary-700 flex items-center justify-center text-xs font-medium text-white">
                    700
                  </div>
                  <div className="h-20 rounded-lg bg-secondary-900 flex items-center justify-center text-xs font-medium text-white">
                    900
                  </div>
                </div>
              </div>

              {/* Status Colors */}
              <div>
                <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                  Status Colors
                </h3>
                <div className="grid grid-cols-4 gap-2">
                  <div className="h-20 rounded-lg bg-success-500 flex items-center justify-center text-xs font-medium text-white">
                    Success
                  </div>
                  <div className="h-20 rounded-lg bg-warning-500 flex items-center justify-center text-xs font-medium text-white">
                    Warning
                  </div>
                  <div className="h-20 rounded-lg bg-danger-500 flex items-center justify-center text-xs font-medium text-white">
                    Danger
                  </div>
                  <div className="h-20 rounded-lg bg-neutral-500 flex items-center justify-center text-xs font-medium text-white">
                    Neutral
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Typography Section */}
        <section className="mb-16">
          <Card>
            <CardHeader>
              <CardTitle>Typography</CardTitle>
              <CardDescription>Font scales and weights</CardDescription>
            </CardHeader>
            <div className="px-6 pb-6 space-y-4">
              <div>
                <p className="text-xs text-neutral-500 mb-1">Heading 1 - 3rem</p>
                <h1 className="text-5xl font-bold text-neutral-900 dark:text-white">
                  The quick brown fox
                </h1>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">Heading 2 - 2.25rem</p>
                <h2 className="text-4xl font-bold text-neutral-900 dark:text-white">
                  The quick brown fox
                </h2>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">Heading 3 - 1.875rem</p>
                <h3 className="text-3xl font-semibold text-neutral-900 dark:text-white">
                  The quick brown fox
                </h3>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">Body Text - 1rem</p>
                <p className="text-base text-neutral-700 dark:text-neutral-300">
                  The quick brown fox jumps over the lazy dog. This is sample body text
                  demonstrating the default paragraph style with proper line height and
                  color contrast.
                </p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">Small Text - 0.875rem</p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  The quick brown fox jumps over the lazy dog. This is smaller text used
                  for captions and secondary information.
                </p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
