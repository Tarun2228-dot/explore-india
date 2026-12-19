'use client'

import { useState } from 'react'
import Link from 'next/link'
import { LayoutDashboard, MapPin, FileText, Users, Settings, Image, CheckCircle, AlertTriangle, Clock, Plus, Search, Filter, Download, Upload, Edit, Trash2, Eye, MoreHorizontal, ChevronDown, ChevronUp } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Input'
import { Badge, VerificationBadge } from '@/components/ui/Badge'
import { Modal, ConfirmModal } from '@/components/ui/Modal'
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHead } from '@/components/ui/Table'
import { cn } from '@/lib/utils/cn'

const mockDestinations = [
  { id: '1', name: 'Ramappa Temple', slug: 'ramappa-temple', category: 'TEMPLE', state: 'Telangana', district: 'Mulugu', verificationStatus: 'VERIFIED', isPublished: true, isFeatured: true, viewCount: 15420, createdAt: '2023-06-15' },
  { id: '2', name: 'Charminar', slug: 'charminar', category: 'HISTORICAL_MONUMENT', state: 'Telangana', district: 'Hyderabad', verificationStatus: 'VERIFIED', isPublished: true, isFeatured: true, viewCount: 45230, createdAt: '2023-06-10' },
  { id: '3', name: 'Golconda Fort', slug: 'golconda-fort', category: 'FORT', state: 'Telangana', district: 'Hyderabad', verificationStatus: 'VERIFIED', isPublished: true, isFeatured: true, viewCount: 32150, createdAt: '2023-06-12' },
  { id: '4', name: 'Bogatha Waterfalls', slug: 'bogatha-waterfalls', category: 'WATERFALL', state: 'Telangana', district: 'Jayashankar Bhupalpally', verificationStatus: 'VERIFIED', isPublished: true, isFeatured: false, viewCount: 8920, createdAt: '2023-07-25' },
  { id: '5', name: 'Laknavaram Lake', slug: 'laknavaram-lake', category: 'LAKE', state: 'Telangana', district: 'Mulugu', verificationStatus: 'VERIFIED', isPublished: true, isFeatured: true, viewCount: 12300, createdAt: '2023-07-05' },
  { id: '6', name: 'Yadadri Temple', slug: 'yadadri-temple', category: 'TEMPLE', state: 'Telangana', district: 'Yadadri Bhuvanagiri', verificationStatus: 'VERIFIED', isPublished: true, isFeatured: true, viewCount: 28900, createdAt: '2023-06-20' },
  { id: '7', name: 'Warangal Fort', slug: 'warangal-fort', category: 'FORT', state: 'Telangana', district: 'Warangal', verificationStatus: 'VERIFIED', isPublished: true, isFeatured: true, viewCount: 18500, createdAt: '2023-06-28' },
  { id: '8', name: 'Mallela Theertham', slug: 'mallela-theertham', category: 'WATERFALL', state: 'Telangana', district: 'Nalgonda', verificationStatus: 'VERIFIED', isPublished: true, isHiddenGem: true, viewCount: 3200, createdAt: '2023-08-01' },
  { id: '9', name: 'Pocharam Sanctuary', slug: 'pocharam-sanctuary', category: 'FOREST_WILDLIFE', state: 'Telangana', district: 'Medak', verificationStatus: 'VERIFIED', isPublished: true, isHiddenGem: true, viewCount: 4100, createdAt: '2023-08-05' },
  { id: '10', name: 'Koilsagar Dam', slug: 'koilsagar-dam', category: 'LAKE', state: 'Telangana', district: 'Mahabubnagar', verificationStatus: 'VERIFIED', isPublished: true, isHiddenGem: true, viewCount: 2800, createdAt: '2023-08-10' },
]

const categoryLabels: Record<string, string> = {
  TEMPLE: 'Temples',
  HISTORICAL_MONUMENT: 'Historical',
  FORT: 'Forts',
  WATERFALL: 'Waterfalls',
  LAKE: 'Lakes',
  FOREST_WILDLIFE: 'Wildlife',
  HISTORICAL: 'Historical',
  CULTURAL_HERITAGE: 'Cultural',
  ADVENTURE: 'Adventure',
  HIDDEN_GEM: 'Hidden Gems',
  RELIGIOUS_OTHER: 'Religious',
  DAM_RESERVOIR: 'Dams',
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'destinations' | 'states' | 'content' | 'verification' | 'analytics' | 'users'>('destinations')
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingDestination, setEditingDestination] = useState<typeof mockDestinations[0] | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const tabs = [
    { id: 'destinations', label: 'Destinations', icon: MapPin, count: mockDestinations.length },
    { id: 'states', label: 'States & UTs', icon: MapPin, count: 36 },
    { id: 'content', label: 'Travel Guides', icon: FileText, count: 12 },
    { id: 'verification', label: 'Verification', icon: CheckCircle, count: 3 },
    { id: 'analytics', label: 'Analytics', icon: Clock, count: 0 },
    { id: 'users', label: 'Users', icon: Users, count: 142 },
  ]

  const filteredDestinations = mockDestinations.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.district.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || 
      (statusFilter === 'published' && d.isPublished) ||
      (statusFilter === 'unpublished' && !d.isPublished) ||
      (statusFilter === 'verified' && d.verificationStatus === 'VERIFIED') ||
      (statusFilter === 'pending' && d.verificationStatus === 'PENDING')
    const matchesCategory = categoryFilter === 'all' || d.category === categoryFilter
    return matchesSearch && matchesStatus && matchesCategory
  })

  return (
    <div className="min-h-screen bg-india-cream">
      <Header user={{ name: 'Admin User', email: 'admin@exploreindia.com', role: 'ADMIN' }} />
      
      <div className="flex">
        {/* Sidebar */}
        <aside className="fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 hidden lg:block">
          <div className="flex flex-col h-full">
            <div className="p-4 border-b border-gray-200">
              <h1 className="font-display text-xl font-bold text-india-navy flex items-center gap-2">
                <MapPin className="w-6 h-6 text-india-saffron" />
                Admin
              </h1>
            </div>
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                    activeTab === tab.id
                      ? 'bg-india-saffron text-white shadow-sm'
                      : 'text-gray-600 hover:bg-gray-100'
                  )}
                >
                  <tab.icon className="w-5 h-5 flex-shrink-0" />
                  <span className="flex-1 text-left truncate">{tab.label}</span>
                  <span className={cn(
                    'px-2 py-0.5 text-xs rounded-full',
                    activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                  )}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </nav>
            <div className="p-4 border-t border-gray-200">
              <Link href="/" className="flex items-center gap-2 text-sm text-gray-500 hover:text-india-saffron transition-colors">
                <LayoutDashboard className="w-4 h-4" />
                View Site
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-0 min-h-screen">
          {/* Top Bar */}
          <div className="sticky top-0 z-30 bg-white border-b border-gray-200">
            <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-bold text-india-navy">
                    {tabs.find(t => t.id === activeTab)?.label || 'Dashboard'}
                  </h1>
                  <p className="text-sm text-gray-500 mt-1">Manage your tourism platform</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />}>
                    Export
                  </Button>
                  <Button size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => setShowCreateModal(true)}>
                    Add Destination
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-8">
            {activeTab === 'destinations' && (
              <DestinationsTab
                destinations={filteredDestinations}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                categoryFilter={categoryFilter}
                setCategoryFilter={setCategoryFilter}
                showCreateModal={showCreateModal}
                setShowCreateModal={setShowCreateModal}
                editingDestination={editingDestination}
                setEditingDestination={setEditingDestination}
                deleteConfirm={deleteConfirm}
                setDeleteConfirm={setDeleteConfirm}
                categoryLabels={categoryLabels}
              />
            )}

            {activeTab === 'states' && (
              <StatesTab />
            )}

            {activeTab === 'content' && (
              <ContentTab />
            )}

            {activeTab === 'verification' && (
              <VerificationTab />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsTab />
            )}

            {activeTab === 'users' && (
              <UsersTab />
            )}
          </div>
        </main>
      </div>

      {/* Create/Edit Modal */}
      {showCreateModal && (
        <DestinationFormModal
          isOpen={showCreateModal}
          onClose={() => { setShowCreateModal(false); setEditingDestination(null) }}
          onSubmit={() => { setShowCreateModal(false); setEditingDestination(null) }}
          initialData={editingDestination}
          isEditing={!!editingDestination}
        />
      )}

      {editingDestination && (
        <DestinationFormModal
          isOpen={true}
          onClose={() => setEditingDestination(null)}
          onSubmit={() => setEditingDestination(null)}
          initialData={editingDestination}
          isEditing={true}
        />
      )}

      {deleteConfirm && (
        <ConfirmModal
          isOpen={true}
          onClose={() => setDeleteConfirm(null)}
          onConfirm={() => setDeleteConfirm(null)}
          title="Delete Destination"
          message={`Are you sure you want to delete "${deleteConfirm}"? This action cannot be undone.`}
          confirmText="Delete"
          cancelText="Cancel"
          variant="danger"
        />
      )}
    </div>
  )
}

// Helper components
function DestinationsTab({ 
  destinations, searchQuery, setSearchQuery, statusFilter, setStatusFilter, 
  categoryFilter, setCategoryFilter, showCreateModal, setShowCreateModal,
  editingDestination, setEditingDestination, deleteConfirm, setDeleteConfirm,
  categoryLabels 
}: any) {
  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <Input
            placeholder="Search destinations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 sm:w-64"
          />
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'published', label: 'Published' },
              { value: 'unpublished', label: 'Unpublished' },
              { value: 'verified', label: 'Verified' },
              { value: 'pending', label: 'Pending' },
            ]}
            className="w-40"
          />
          <Select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Categories' },
              { value: 'TEMPLE', label: 'Temples' },
              { value: 'HISTORICAL_MONUMENT', label: 'Historical' },
              { value: 'FORT', label: 'Forts' },
              { value: 'WATERFALL', label: 'Waterfalls' },
              { value: 'LAKE', label: 'Lakes' },
              { value: 'FOREST_WILDLIFE', label: 'Wildlife' },
              { value: 'HIDDEN_GEM', label: 'Hidden Gems' },
            ]}
            className="w-40"
          />
        </div>
      </Card>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr className="text-left text-sm font-medium text-gray-500">
                <th className="px-6 py-4">Destination</th>
                <th className="px-6 py-4 hidden md:table-cell">Category</th>
                <th className="px-6 py-4 hidden lg:table-cell">Location</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 hidden md:table-cell">Views</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {destinations.map((dest: any) => (
                <tr key={dest.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-india-saffron/10 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-india-saffron" />
                      </div>
                      <div>
                        <p className="font-medium text-india-navy">{dest.name}</p>
                        <p className="text-sm text-gray-500 truncate max-w-xs">{dest.slug}</p>
                        {dest.isFeatured && <Badge variant="warning" size="xs">Featured</Badge>}
                        {dest.isHiddenGem && <Badge variant="info" size="xs" className="ml-1">Hidden Gem</Badge>}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <Badge 
                      variant="outline" 
                      size="sm" 
                      className={categoryLabels[dest.category] ? '' : ''}
                    >
                      {categoryLabels[dest.category] || dest.category}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell text-sm text-gray-500">
                    {dest.district}, {dest.state}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <VerificationBadge status={dest.verificationStatus} />
                      {dest.isPublished ? (
                        <Badge variant="success" size="xs" dot>Live</Badge>
                      ) : (
                        <Badge variant="default" size="xs" dot>Draft</Badge>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell text-sm text-gray-500">
                    {dest.viewCount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-india-saffron transition-colors" title="View">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setEditingDestination(dest)}
                        className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-india-saffron transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setDeleteConfirm(dest.name)}
                        className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-red-600 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {destinations.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>No destinations found matching your filters.</p>
          </div>
        )}
      </Card>
    </div>
  )
}

function StatesTab() {
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="font-semibold text-india-navy mb-4">States & Union Territories Management</h3>
        <p className="text-gray-500 mb-6">Manage all 28 states and 8 union territories. Telangana is currently the only launched state.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {['Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa'].map((state) => (
            <div key={state} className="p-4 border border-gray-200 rounded-xl hover:border-india-saffron/50 transition-colors">
              <h4 className="font-medium text-india-navy">{state}</h4>
              <p className="text-sm text-gray-500 mt-1">Not launched • 0 destinations</p>
              <div className="flex gap-2 mt-3">
                <Button variant="outline" size="sm">Edit</Button>
                <Button size="sm">Launch</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function ContentTab() {
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-india-navy">Travel Guides & Articles</h3>
          <Button icon={<Plus className="w-4 h-4" />}>New Guide</Button>
        </div>
        <div className="space-y-3">
          {[
            { title: 'Monsoon Magic in Western Ghats', status: 'Published', views: 5200, date: '2024-01-15' },
            { title: 'Winter Temple Circuit South India', status: 'Published', views: 3800, date: '2024-01-10' },
            { title: 'Summer Escapes in the Himalayas', status: 'Draft', views: 0, date: '2024-01-05' },
            { title: 'Festival Calendar 2025', status: 'Published', views: 7100, date: '2023-12-20' },
          ].map((guide) => (
            <div key={guide.title} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-india-saffron/50 transition-colors">
              <div>
                <p className="font-medium text-india-navy">{guide.title}</p>
                <p className="text-sm text-gray-500">{guide.date} • {guide.views.toLocaleString()} views</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={guide.status === 'Published' ? 'success' : 'default'} size="sm">
                  {guide.status}
                </Badge>
                <Button variant="outline" size="sm">Edit</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function VerificationTab() {
  const pendingItems = [
    { field: 'entryFee', destination: 'Kuntala Waterfalls', current: '₹20', proposed: '₹30', source: 'Forest Dept Notification' },
    { field: 'visitingHours', destination: 'Mallela Theertham', current: '6:00-18:00', proposed: '6:00-17:00', source: 'Forest Guard Report' },
    { field: 'accessibility', destination: 'Bogatha Waterfalls', current: 'Not accessible', proposed: 'Partially accessible', source: 'Site Visit' },
  ]

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="font-semibold text-india-navy mb-4">Pending Verifications</h3>
        <div className="space-y-4">
          {pendingItems.map((item, i) => (
            <Card key={i} className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className="font-medium text-india-navy">{item.destination}</p>
                  <p className="text-sm text-gray-500 mt-1">Field: <span className="font-medium">{item.field}</span></p>
                  <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                    <div className="p-2 bg-red-50 rounded-lg">
                      <p className="text-red-700 font-medium">Current</p>
                      <p className="text-red-600">{item.current}</p>
                    </div>
                    <div className="p-2 bg-green-50 rounded-lg">
                      <p className="text-green-700 font-medium">Proposed</p>
                      <p className="text-green-600">{item.proposed}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Source: {item.source}</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="success">Approve</Button>
                  <Button size="sm" variant="outline">Request Changes</Button>
                  <Button size="sm" variant="danger">Reject</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  )
}

function AnalyticsTab() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        { label: 'Total Destinations', value: '24', change: '+3', icon: MapPin },
        { label: 'Published', value: '22', change: '+2', icon: CheckCircle },
        { label: 'Total Views', value: '2.4L', change: '+12%', icon: Clock },
        { label: 'Avg Engagement', value: '4.2%', change: '+0.3%', icon: Clock },
      ].map((stat) => (
        <Card key={stat.label} className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="font-display text-3xl font-bold text-india-navy mt-1">{stat.value}</p>
            </div>
            <div className="p-3 bg-india-saffron/10 rounded-xl">
              <stat.icon className="w-6 h-6 text-india-saffron" />
            </div>
          </div>
          <p className="text-sm text-green-600 mt-4 flex items-center gap-1">
            <span className="font-medium">{stat.change}</span> vs last month
          </p>
        </Card>
      ))}
    </div>
  )
}

function UsersTab() {
  return (
    <Card className="p-6">
      <h3 className="font-semibold text-india-navy mb-4">User Management</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr className="text-left text-sm font-medium text-gray-500">
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Favorites</th>
              <th className="px-6 py-4">Itineraries</th>
              <th className="px-6 py-4">Joined</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {[
              { name: 'Rajesh Kumar', email: 'rajesh@example.com', role: 'USER', favorites: 12, itineraries: 3, joined: '2024-01-15' },
              { name: 'Priya Sharma', email: 'priya@example.com', role: 'USER', favorites: 8, itineraries: 2, joined: '2024-01-10' },
              { name: 'Admin User', email: 'admin@exploreindia.com', role: 'ADMIN', favorites: 0, itineraries: 0, joined: '2023-12-01' },
            ].map((user) => (
              <tr key={user.email} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-india-saffron/10 flex items-center justify-center text-india-saffron font-medium">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-india-navy">{user.name}</p>
                      <p className="text-sm text-gray-500">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <Badge variant={user.role === 'ADMIN' ? 'warning' : 'default'} size="sm">{user.role}</Badge>
                </td>
                <td className="px-6 py-4 text-gray-600">{user.favorites}</td>
                <td className="px-6 py-4 text-gray-600">{user.itineraries}</td>
                <td className="px-6 py-4 text-gray-500 text-sm">{user.joined}</td>
                <td className="px-6 py-4">
                  <Button variant="outline" size="sm">View</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

function DestinationFormModal({ isOpen, onClose, onSubmit, initialData, isEditing }: any) {
  if (!isOpen) return null

  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    slug: initialData?.slug || '',
    category: initialData?.category || 'TEMPLE',
    stateId: initialData?.stateId || 'telangana',
    districtId: initialData?.districtId || '',
    shortDescription: initialData?.shortDescription || '',
    latitude: initialData?.latitude || 0,
    longitude: initialData?.longitude || 0,
    entryFee: initialData?.entryFee || '',
    visitingHours: initialData?.visitingHours || '',
    isPublished: initialData?.isPublished || false,
  })

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? 'Edit Destination' : 'Create Destination'} size="xl">
      <form onSubmit={(e) => { e.preventDefault(); onSubmit() }} className="space-y-6 max-h-[70vh] overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
          <Input label="Slug" value={formData.slug} onChange={(e) => setFormData({...formData, slug: e.target.value})} required />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select label="Category" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} options={[
            { value: 'TEMPLE', label: 'Temple' },
            { value: 'HISTORICAL_MONUMENT', label: 'Historical Monument' },
            { value: 'FORT', label: 'Fort' },
            { value: 'WATERFALL', label: 'Waterfall' },
            { value: 'LAKE', label: 'Lake' },
            { value: 'MOUNTAIN_HILL', label: 'Mountain/Hill' },
            { value: 'FOREST_WILDLIFE', label: 'Forest/Wildlife' },
            { value: 'BEACH', label: 'Beach' },
            { value: 'ADVENTURE', label: 'Adventure' },
            { value: 'HIDDEN_GEM', label: 'Hidden Gem' },
            { value: 'CULTURAL_HERITAGE', label: 'Cultural Heritage' },
            { value: 'OTHER', label: 'Other' },
          ]} required />
          <Select label="State" value={formData.stateId} onChange={(e) => setFormData({...formData, stateId: e.target.value})} options={[
            { value: 'telangana', label: 'Telangana' },
            { value: 'andhra-pradesh', label: 'Andhra Pradesh' },
            { value: 'karnataka', label: 'Karnataka' },
          ]} required />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Latitude" type="number" step="any" value={formData.latitude} onChange={(e) => setFormData({...formData, latitude: parseFloat(e.target.value)})} required />
          <Input label="Longitude" type="number" step="any" value={formData.longitude} onChange={(e) => setFormData({...formData, longitude: parseFloat(e.target.value)})} required />
        </div>
        <Input label="Short Description" value={formData.shortDescription} onChange={(e) => setFormData({...formData, shortDescription: e.target.value})} required />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Entry Fee" value={formData.entryFee} onChange={(e) => setFormData({...formData, entryFee: e.target.value})} />
          <Input label="Visiting Hours (JSON)" value={formData.visitingHours} onChange={(e) => setFormData({...formData, visitingHours: e.target.value})} />
        </div>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={formData.isPublished} onChange={(e) => setFormData({...formData, isPublished: e.target.checked})} className="w-4 h-4 rounded border-gray-300 text-india-saffron focus:ring-india-saffron" />
          <span className="text-sm text-gray-700">Publish immediately</span>
        </label>
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit">{isEditing ? 'Update' : 'Create'}</Button>
        </div>
      </form>
    </Modal>
  )
}