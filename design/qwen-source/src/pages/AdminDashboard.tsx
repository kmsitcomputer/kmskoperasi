import { useState } from 'react';
import {
  Building2, Users, CreditCard, Globe, FileText,
  Settings, BarChart3, Bell, Search, Shield,
  ChevronDown, LogOut, TrendingUp, DollarSign,
  Activity, Server, AlertTriangle, CheckCircle2,
  Clock, XCircle, Eye, MoreVertical, Plus, Filter,
  Layout, Palette, Package, Receipt, UserCheck,
  Lock, Database, Zap, Menu, X, ChevronRight,
  RefreshCw, Download, ExternalLink, Code
} from 'lucide-react';

// ==================== SIDEBAR ====================
function AdminSidebar({ activeMenu, onMenuChange, mobileOpen, onCloseMobile }: {
  activeMenu: string;
  onMenuChange: (menu: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3, badge: null },
    { id: 'tenants', label: 'Tenant Koperasi', icon: Building2, badge: '523' },
    { id: 'plans', label: 'Plans & Pricing', icon: Package, badge: null },
    { id: 'billing', label: 'Billing & Revenue', icon: Receipt, badge: null },
    { id: 'cms', label: 'CMS Landing', icon: Layout, badge: null },
    { id: 'domains', label: 'Domain & DNS', icon: Globe, badge: '3' },
    { id: 'users', label: 'Pengguna Platform', icon: UserCheck, badge: null },
    { id: 'audit', label: 'Audit Log', icon: Shield, badge: null },
    { id: 'system', label: 'Sistem', icon: Server, badge: null },
    { id: 'settings', label: 'Pengaturan', icon: Settings, badge: null },
  ];

  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onCloseMobile}></div>
      )}

      <aside className={`fixed top-0 left-0 h-full w-64 bg-gray-900 z-50 transform transition-transform duration-300 lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-4 border-b border-gray-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="font-bold text-white">KoperasiOS</span>
                  <span className="text-xs block text-gray-400">Admin Platform</span>
                </div>
              </div>
              <button className="lg:hidden p-1" onClick={onCloseMobile}>
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2 px-3">Menu Utama</div>
            <ul className="space-y-1">
              {menuItems.map(item => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      onMenuChange(item.id);
                      onCloseMobile();
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                      activeMenu === item.id
                        ? 'bg-primary-600/20 text-primary-400'
                        : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="w-5 h-5" />
                      {item.label}
                    </div>
                    {item.badge && (
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        activeMenu === item.id ? 'bg-primary-600/30 text-primary-300' : 'bg-gray-700 text-gray-300'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* User */}
          <div className="p-4 border-t border-gray-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-400 to-orange-400 flex items-center justify-center text-white font-bold">
                OP
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-white truncate">Owner Platform</div>
                <div className="text-xs text-gray-400 truncate">OWNER_PLATFORM</div>
              </div>
              <button className="p-2 text-gray-400 hover:text-white">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

// ==================== HEADER ====================
function AdminHeader({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between px-4 lg:px-8 h-16">
        <div className="flex items-center gap-4">
          <button className="lg:hidden p-2 text-gray-600" onClick={onMenuClick}>
            <Menu className="w-5 h-5" />
          </button>
          <div className="hidden sm:flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 w-64">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari tenant, user, domain..."
              className="bg-transparent text-sm outline-none flex-1"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-3 py-1.5">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-xs font-medium text-green-700">All Systems Operational</span>
          </div>
          <button className="relative p-2 text-gray-600 hover:bg-gray-50 rounded-lg">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-400 to-orange-400 flex items-center justify-center text-white text-sm font-bold">
              OP
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
        </div>
      </div>
    </header>
  );
}

// ==================== OVERVIEW PAGE ====================
function AdminOverviewPage() {
  const stats = [
    { label: 'Total Tenant', value: '523', change: '+12', trend: 'up', icon: Building2, color: 'bg-blue-50 text-blue-600' },
    { label: 'MRR', value: 'Rp 312jt', change: '+8.5%', trend: 'up', icon: DollarSign, color: 'bg-green-50 text-green-600' },
    { label: 'Anggota Total', value: '48,721', change: '+2,341', trend: 'up', icon: Users, color: 'bg-purple-50 text-purple-600' },
    { label: 'Uptime', value: '99.97%', change: '30 hari', trend: 'up', icon: Activity, color: 'bg-orange-50 text-orange-600' },
  ];

  const recentActivities = [
    { action: 'Tenant baru', detail: 'KSP Makmur Sejahtera bergabung', time: '5 menit lalu', type: 'success' },
    { action: 'Domain verified', detail: 'ksp-makmur.id berhasil diverifikasi', time: '12 menit lalu', type: 'success' },
    { action: 'Plan upgrade', detail: 'KSP Sejahtera: Starter → Professional', time: '1 jam lalu', type: 'info' },
    { action: 'Payment received', detail: 'KSP Mandiri — Rp 799.000/bulan', time: '2 jam lalu', type: 'success' },
    { action: 'DNS pending', detail: 'ksp-baru.co.id menunggu verifikasi', time: '3 jam lalu', type: 'warning' },
    { action: 'Support mode', detail: 'Admin masuk mode support untuk KSP Jaya', time: '5 jam lalu', type: 'info' },
  ];

  const tenantDistribution = [
    { plan: 'Starter', count: 234, percentage: 45, color: 'bg-blue-500' },
    { plan: 'Professional', count: 245, percentage: 47, color: 'bg-primary-500' },
    { plan: 'Enterprise', count: 44, percentage: 8, color: 'bg-purple-500' },
  ];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Platform Overview</h1>
          <p className="text-gray-500 text-sm">Monitoring real-time seluruh platform KoperasiOS</p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-xl p-5 border border-gray-100 hover:shadow-md transition">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-3">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium text-green-600">{stat.change}</span>
              <span className="text-xs text-gray-400 ml-1">{stat.trend === 'up' ? 'bulan ini' : ''}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue chart */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-gray-900">Revenue (MRR)</h3>
              <p className="text-sm text-gray-500">12 bulan terakhir</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-gray-900">Rp 312jt</p>
              <p className="text-sm text-green-600">+8.5% MoM</p>
            </div>
          </div>
          <div className="h-48 flex items-end gap-2">
            {[180, 195, 210, 220, 235, 245, 255, 268, 278, 290, 302, 312].map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t" style={{ height: `${(val / 320) * 100}%` }}></div>
                <span className="text-xs text-gray-400 mt-1">{['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tenant distribution */}
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Distribusi Tenant per Plan</h3>
          <div className="space-y-4">
            {tenantDistribution.map((t, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{t.plan}</span>
                  <span className="font-medium">{t.count} ({t.percentage}%)</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3">
                  <div className={`${t.color} h-3 rounded-full`} style={{ width: `${t.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-100">
            <h4 className="text-sm font-medium text-gray-900 mb-3">Status Tenant</h4>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-green-50 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-green-700">498</div>
                <div className="text-xs text-green-600">Active</div>
              </div>
              <div className="bg-yellow-50 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-yellow-700">12</div>
                <div className="text-xs text-yellow-600">Trial</div>
              </div>
              <div className="bg-orange-50 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-orange-700">8</div>
                <div className="text-xs text-orange-600">Grace</div>
              </div>
              <div className="bg-red-50 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-red-700">5</div>
                <div className="text-xs text-red-600">Suspended</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Aktivitas Terbaru</h3>
          <a href="#" className="text-sm text-primary-600 font-medium hover:underline">Lihat Semua</a>
        </div>
        <div className="divide-y divide-gray-50">
          {recentActivities.map((act, i) => (
            <div key={i} className="flex items-center gap-4 p-4 hover:bg-gray-50">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                act.type === 'success' ? 'bg-green-100' :
                act.type === 'warning' ? 'bg-yellow-100' :
                'bg-blue-100'
              }`}>
                {act.type === 'success' && <CheckCircle2 className="w-4 h-4 text-green-600" />}
                {act.type === 'warning' && <AlertTriangle className="w-4 h-4 text-yellow-600" />}
                {act.type === 'info' && <Activity className="w-4 h-4 text-blue-600" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{act.action}</p>
                <p className="text-xs text-gray-500 truncate">{act.detail}</p>
              </div>
              <span className="text-xs text-gray-400 whitespace-nowrap">{act.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* System health */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <Database className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-gray-900">PostgreSQL</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-xs text-green-600">Healthy</span>
            <span className="text-xs text-gray-400 ml-auto">12ms</span>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-red-600" />
            <span className="text-sm font-medium text-gray-900">Redis Core</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-xs text-green-600">Healthy</span>
            <span className="text-xs text-gray-400 ml-auto">2ms</span>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <Server className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-gray-900">Go API</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-xs text-green-600">Healthy</span>
            <span className="text-xs text-gray-400 ml-auto">p95: 45ms</span>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <Globe className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-gray-900">Caddy TLS</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-xs text-green-600">Healthy</span>
            <span className="text-xs text-gray-400 ml-auto">523 certs</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== TENANTS PAGE ====================
function TenantsPage() {
  const tenants = [
    { id: 'T001', name: 'KSP Sejahtera', plan: 'Professional', members: 1247, mrr: 'Rp 799.000', status: 'Active', domain: 'ksp-sejahtera.koperasios.id', joined: '15 Jan 2024' },
    { id: 'T002', name: 'KSP Makmur Bersama', plan: 'Enterprise', members: 3456, mrr: 'Custom', status: 'Active', domain: 'ksp-makmur.id', joined: '22 Feb 2024' },
    { id: 'T003', name: 'Koperasi Wanita Mandiri', plan: 'Professional', members: 892, mrr: 'Rp 799.000', status: 'Active', domain: 'kopwan-mandiri.koperasios.id', joined: '10 Mar 2024' },
    { id: 'T004', name: 'KSP Baru Digital', plan: 'Starter', members: 45, mrr: 'Rp 299.000', status: 'Trial', domain: 'ksp-baru.koperasios.id', joined: '18 Nov 2026' },
    { id: 'T005', name: 'KSP Jaya Abadi', plan: 'Starter', members: 156, mrr: 'Rp 299.000', status: 'Grace', domain: 'ksp-jaya.koperasios.id', joined: '5 Apr 2024' },
    { id: 'T006', name: 'KSP Harapan Baru', plan: 'Professional', members: 678, mrr: 'Rp 799.000', status: 'Suspended', domain: 'ksp-harapan.koperasios.id', joined: '12 Mei 2024' },
  ];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tenant Koperasi</h1>
          <p className="text-gray-500 text-sm">Kelola seluruh koperasi yang berlangganan platform</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
          <Plus className="w-4 h-4" />
          Tambah Tenant
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <button className="px-3 py-1.5 bg-primary-600 text-white rounded-lg text-sm font-medium">Semua (523)</button>
        <button className="px-3 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50">Active (498)</button>
        <button className="px-3 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50">Trial (12)</button>
        <button className="px-3 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50">Grace (8)</button>
        <button className="px-3 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50">Suspended (5)</button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="px-6 py-3 font-medium">Tenant</th>
                <th className="px-6 py-3 font-medium">Plan</th>
                <th className="px-6 py-3 font-medium">Anggota</th>
                <th className="px-6 py-3 font-medium">MRR</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Domain</th>
                <th className="px-6 py-3 font-medium">Bergabung</th>
                <th className="px-6 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {tenants.map(t => (
                <tr key={t.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{t.name}</div>
                        <div className="text-xs text-gray-500">{t.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      t.plan === 'Enterprise' ? 'bg-purple-50 text-purple-700' :
                      t.plan === 'Professional' ? 'bg-primary-50 text-primary-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {t.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{t.members.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{t.mrr}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                      t.status === 'Active' ? 'text-green-700 bg-green-50' :
                      t.status === 'Trial' ? 'text-blue-700 bg-blue-50' :
                      t.status === 'Grace' ? 'text-yellow-700 bg-yellow-50' :
                      'text-red-700 bg-red-50'
                    }`}>
                      {t.status === 'Active' && <CheckCircle2 className="w-3 h-3" />}
                      {t.status === 'Trial' && <Clock className="w-3 h-3" />}
                      {t.status === 'Grace' && <AlertTriangle className="w-3 h-3" />}
                      {t.status === 'Suspended' && <XCircle className="w-3 h-3" />}
                      {t.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <a href="#" className="text-sm text-primary-600 hover:underline flex items-center gap-1">
                      {t.domain}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{t.joined}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded" title="Support Mode">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between p-4 border-t border-gray-100">
          <p className="text-sm text-gray-500">Menampilkan 1-6 dari 523 tenant</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-200 rounded text-sm text-gray-600 hover:bg-gray-50">Sebelumnya</button>
            <button className="px-3 py-1 bg-primary-600 text-white rounded text-sm">1</button>
            <button className="px-3 py-1 border border-gray-200 rounded text-sm text-gray-600 hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border border-gray-200 rounded text-sm text-gray-600 hover:bg-gray-50">3</button>
            <button className="px-3 py-1 border border-gray-200 rounded text-sm text-gray-600 hover:bg-gray-50">Selanjutnya</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== PLANS PAGE ====================
function PlansPage() {
  const plans = [
    {
      name: 'Starter',
      price: 'Rp 299.000',
      period: '/bulan',
      tenants: 234,
      mrr: 'Rp 69.9jt',
      features: ['200 anggota', 'Simpan Pinjam', 'Laporan SAK EP', 'Subdomain gratis'],
      status: 'Public',
      visibility: 'public'
    },
    {
      name: 'Professional',
      price: 'Rp 799.000',
      period: '/bulan',
      tenants: 245,
      mrr: 'Rp 195.8jt',
      features: ['2.000 anggota', 'Semua modul', 'AI 50 kredit', 'Custom domain'],
      status: 'Public',
      visibility: 'public'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      tenants: 44,
      mrr: 'Rp 46.2jt',
      features: ['Unlimited', 'Self-hosted', 'Full branding', 'SLA 99.95%'],
      status: 'Public',
      visibility: 'public'
    },
    {
      name: 'Starter Promo',
      price: 'Rp 199.000',
      period: '/bulan',
      tenants: 12,
      mrr: 'Rp 2.4jt',
      features: ['200 anggota', 'Simpan Pinjam', 'Laporan SAK EP'],
      status: 'Archived',
      visibility: 'archived'
    },
  ];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Plans & Pricing</h1>
          <p className="text-gray-500 text-sm">Kelola katalog paket dan versi harga</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
          <Plus className="w-4 h-4" />
          Buat Plan Version
        </button>
      </div>

      {/* Version info */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <Lock className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-blue-900">Plan Versioning Aktif</p>
            <p className="text-xs text-blue-700 mt-1">
              Kebijakan default: <strong>Grandfather</strong> — pelanggan lama terkunci pada versi lama. 
              Perubahan harga baru berlaku untuk pelanggan baru atau saat perpanjangan.
            </p>
          </div>
        </div>
      </div>

      {/* Plans grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {plans.map((plan, i) => (
          <div key={i} className={`bg-white rounded-xl border ${plan.visibility === 'archived' ? 'border-gray-200 opacity-75' : 'border-gray-100'} p-5`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-900">{plan.name}</h3>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                plan.visibility === 'public' ? 'bg-green-50 text-green-700' :
                plan.visibility === 'archived' ? 'bg-gray-100 text-gray-600' :
                'bg-yellow-50 text-yellow-700'
              }`}>
                {plan.status}
              </span>
            </div>
            <div className="mb-4">
              <span className="text-2xl font-bold text-gray-900">{plan.price}</span>
              <span className="text-sm text-gray-500">{plan.period}</span>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tenant aktif</span>
                <span className="font-medium">{plan.tenants}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Kontribusi MRR</span>
                <span className="font-medium">{plan.mrr}</span>
              </div>
            </div>
            <div className="border-t border-gray-100 pt-3">
              <p className="text-xs text-gray-500 mb-2">Fitur utama:</p>
              <ul className="space-y-1">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-1 text-xs text-gray-600">
                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-50">
                Edit
              </button>
              <button className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-50">
                Version
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Feature catalog */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h3 className="font-semibold text-gray-900">Feature Catalog</h3>
            <p className="text-sm text-gray-500">Katalog fitur terkunci di kode — hanya mapping yang bisa diubah</p>
          </div>
          <div className="flex items-center gap-2">
            <Code className="w-4 h-4 text-gray-400" />
            <span className="text-xs text-gray-500">18 fitur terdaftar</span>
          </div>
        </div>
        <div className="p-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              'module.membership', 'module.savings', 'module.loan',
              'module.ledger', 'module.shu_rat', 'module.ppob',
              'module.pos', 'module.marketplace', 'module.ai',
              'module.offline', 'module.api', 'domain.custom',
              'branding.logo', 'branding.full', 'branding.pwa',
              'support.priority',
            ].map((feat, i) => (
              <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
                <Code className="w-3 h-3 text-gray-400" />
                <span className="text-xs font-mono text-gray-700">{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== CMS PAGE ====================
function CMSPage() {
  const pages = [
    { title: 'Homepage', slug: '/', status: 'Published', updated: '19 Nov 2026', version: 'v12' },
    { title: 'Tentang Kami', slug: '/tentang', status: 'Published', updated: '15 Nov 2026', version: 'v5' },
    { title: 'Harga', slug: '/harga', status: 'Published', updated: '18 Nov 2026', version: 'v8' },
    { title: 'FAQ', slug: '/faq', status: 'Draft', updated: '19 Nov 2026', version: 'v3' },
    { title: 'Kebijakan Privasi', slug: '/privasi', status: 'Published', updated: '10 Nov 2026', version: 'v2' },
    { title: 'Promo Akhir Tahun', slug: '/promo', status: 'Scheduled', updated: '19 Nov 2026', version: 'v1' },
  ];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">CMS Landing Page</h1>
          <p className="text-gray-500 text-sm">Kelola halaman landing dengan blok JSONB — tanpa HTML bebas</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
          <Plus className="w-4 h-4" />
          Halaman Baru
        </button>
      </div>

      {/* Info */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-yellow-900">Maker-Checker Required</p>
            <p className="text-xs text-yellow-700 mt-1">
              Publikasi halaman dan perubahan harga memerlukan approval dari reviewer. Audit trail aktif.
            </p>
          </div>
        </div>
      </div>

      {/* Pages table */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="px-6 py-3 font-medium">Halaman</th>
                <th className="px-6 py-3 font-medium">Slug</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Versi</th>
                <th className="px-6 py-3 font-medium">Terakhir Diupdate</th>
                <th className="px-6 py-3 font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {pages.map((page, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Layout className="w-5 h-5 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900">{page.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded">{page.slug}</code>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                      page.status === 'Published' ? 'text-green-700 bg-green-50' :
                      page.status === 'Draft' ? 'text-gray-700 bg-gray-100' :
                      'text-blue-700 bg-blue-50'
                    }`}>
                      {page.status === 'Published' && <CheckCircle2 className="w-3 h-3" />}
                      {page.status === 'Draft' && <FileText className="w-3 h-3" />}
                      {page.status === 'Scheduled' && <Clock className="w-3 h-3" />}
                      {page.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{page.version}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{page.updated}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="text-xs text-primary-600 font-medium hover:underline">Edit</button>
                      <button className="text-xs text-gray-500 hover:text-gray-700">Preview</button>
                      {page.status === 'Published' && (
                        <button className="text-xs text-gray-500 hover:text-gray-700">Rollback</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Block types */}
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Tersedia Blok Konten</h3>
        <div className="flex flex-wrap gap-2">
          {['hero', 'stats', 'problem', 'feature_grid', 'module_tabs', 'unit_business', 'demo', 'pricing_table', 'feature_matrix', 'testimonial', 'faq', 'cta_band', 'trust_compliance', 'contact', 'rich_text', 'legal', 'announcement_bar', 'logo_strip'].map((block, i) => (
            <span key={i} className="inline-flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs font-mono text-gray-700">
              <Palette className="w-3 h-3" />
              {block}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== DOMAINS PAGE ====================
function DomainsPage() {
  const domains = [
    { domain: 'ksp-sejahtera.koperasios.id', tenant: 'KSP Sejahtera', type: 'Subdomain', status: 'Active', ssl: 'Valid', verified: true },
    { domain: 'ksp-makmur.id', tenant: 'KSP Makmur Bersama', type: 'Custom', status: 'Active', ssl: 'Valid', verified: true },
    { domain: 'kopwan-mandiri.koperasios.id', tenant: 'Koperasi Wanita Mandiri', type: 'Subdomain', status: 'Active', ssl: 'Valid', verified: true },
    { domain: 'ksp-baru.co.id', tenant: 'KSP Baru Digital', type: 'Custom', status: 'DNS Pending', ssl: '—', verified: false },
    { domain: 'ksp-jaya.koperasios.id', tenant: 'KSP Jaya Abadi', type: 'Subdomain', status: 'Active', ssl: 'Valid', verified: true },
    { domain: 'ksp-nusantara.id', tenant: 'KSP Nusantara', type: 'Custom', status: 'Admin Review', ssl: '—', verified: false },
  ];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Domain & DNS</h1>
          <p className="text-gray-500 text-sm">Kelola subdomain dan custom domain tenant</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <p className="text-sm text-gray-500">Total Domain</p>
          <p className="text-2xl font-bold text-gray-900">528</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <p className="text-sm text-gray-500">Custom Domain</p>
          <p className="text-2xl font-bold text-gray-900">47</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <p className="text-sm text-gray-500">DNS Pending</p>
          <p className="text-2xl font-bold text-yellow-600">3</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <p className="text-sm text-gray-500">TLS Certificates</p>
          <p className="text-2xl font-bold text-gray-900">523</p>
        </div>
      </div>

      {/* Wildcard info */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-green-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-green-900">Wildcard TLS: *.koperasios.id</p>
            <p className="text-xs text-green-700 mt-1">
              Wildcard certificate aktif via DNS-01 challenge. Custom domain menggunakan on-demand TLS dengan endpoint ask internal.
            </p>
          </div>
        </div>
      </div>

      {/* Domains table */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="px-6 py-3 font-medium">Domain</th>
                <th className="px-6 py-3 font-medium">Tenant</th>
                <th className="px-6 py-3 font-medium">Tipe</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">SSL</th>
                <th className="px-6 py-3 font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {domains.map((d, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <span className="text-sm font-mono text-gray-900">{d.domain}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{d.tenant}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      d.type === 'Custom' ? 'bg-purple-50 text-purple-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {d.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                      d.status === 'Active' ? 'text-green-700 bg-green-50' :
                      d.status === 'DNS Pending' ? 'text-yellow-700 bg-yellow-50' :
                      'text-blue-700 bg-blue-50'
                    }`}>
                      {d.status === 'Active' && <CheckCircle2 className="w-3 h-3" />}
                      {d.status === 'DNS Pending' && <Clock className="w-3 h-3" />}
                      {d.status === 'Admin Review' && <Eye className="w-3 h-3" />}
                      {d.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{d.ssl}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {!d.verified && (
                        <button className="text-xs text-primary-600 font-medium hover:underline">Verify</button>
                      )}
                      <button className="text-xs text-gray-500 hover:text-gray-700">Details</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ==================== BILLING PAGE ====================
function BillingPage() {
  const invoices = [
    { id: 'INV-2026-1247', tenant: 'KSP Sejahtera', amount: 'Rp 799.000', period: 'Nov 2026', status: 'Paid', date: '1 Nov 2026' },
    { id: 'INV-2026-1246', tenant: 'KSP Makmur Bersama', amount: 'Custom', period: 'Nov 2026', status: 'Paid', date: '1 Nov 2026' },
    { id: 'INV-2026-1245', tenant: 'Koperasi Wanita Mandiri', amount: 'Rp 799.000', period: 'Nov 2026', status: 'Paid', date: '1 Nov 2026' },
    { id: 'INV-2026-1244', tenant: 'KSP Jaya Abadi', amount: 'Rp 299.000', period: 'Nov 2026', status: 'Overdue', date: '1 Nov 2026' },
    { id: 'INV-2026-1243', tenant: 'KSP Baru Digital', amount: 'Rp 0', period: 'Trial', status: 'Trial', date: '18 Nov 2026' },
  ];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Billing & Revenue</h1>
          <p className="text-gray-500 text-sm">Monitoring invoice, pembayaran, dan revenue platform</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
          <Download className="w-4 h-4" />
          Export Laporan
        </button>
      </div>

      {/* Revenue stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <p className="text-sm text-gray-500">MRR</p>
          <p className="text-2xl font-bold text-gray-900">Rp 312jt</p>
          <p className="text-xs text-green-600 mt-1">+8.5% MoM</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <p className="text-sm text-gray-500">ARR</p>
          <p className="text-2xl font-bold text-gray-900">Rp 3.74M</p>
          <p className="text-xs text-green-600 mt-1">+12.3% YoY</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <p className="text-sm text-gray-500">Invoice Outstanding</p>
          <p className="text-2xl font-bold text-red-600">Rp 2.4jt</p>
          <p className="text-xs text-gray-500 mt-1">8 invoice</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <p className="text-sm text-gray-500">Setup Fee Bulan Ini</p>
          <p className="text-2xl font-bold text-gray-900">Rp 12.5jt</p>
          <p className="text-xs text-gray-500 mt-1">8 tenant baru</p>
        </div>
      </div>

      {/* Invoices table */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Invoice Terbaru</h3>
          <div className="flex gap-2">
            <button className="inline-flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="px-6 py-3 font-medium">Invoice</th>
                <th className="px-6 py-3 font-medium">Tenant</th>
                <th className="px-6 py-3 font-medium">Jumlah</th>
                <th className="px-6 py-3 font-medium">Periode</th>
                <th className="px-6 py-3 font-medium">Tanggal</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map(inv => (
                <tr key={inv.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-mono text-gray-900">{inv.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{inv.tenant}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{inv.amount}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{inv.period}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{inv.date}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                      inv.status === 'Paid' ? 'text-green-700 bg-green-50' :
                      inv.status === 'Overdue' ? 'text-red-700 bg-red-50' :
                      'text-blue-700 bg-blue-50'
                    }`}>
                      {inv.status === 'Paid' && <CheckCircle2 className="w-3 h-3" />}
                      {inv.status === 'Overdue' && <AlertTriangle className="w-3 h-3" />}
                      {inv.status === 'Trial' && <Clock className="w-3 h-3" />}
                      {inv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ==================== AUDIT LOG PAGE ====================
function AuditLogPage() {
  const logs = [
    { time: '19 Nov 2026, 14:32', actor: 'Owner Platform', action: 'support_mode.enter', target: 'KSP Jaya Abadi', reason: 'Customer complaint - billing issue', ip: '103.xx.xx.12' },
    { time: '19 Nov 2026, 13:15', actor: 'Admin Operasional', action: 'domain.force_verify', target: 'ksp-makmur.id', reason: 'DNS already propagated, customer waiting', ip: '103.xx.xx.15' },
    { time: '19 Nov 2026, 11:45', actor: 'Editor Konten', action: 'cms.page.publish', target: 'Homepage v12', reason: 'Updated pricing section', ip: '103.xx.xx.20' },
    { time: '19 Nov 2026, 10:30', actor: 'Finance', action: 'plan.override_price', target: 'KSP Makmur Bersama', reason: 'Enterprise discount approved by CEO', ip: '103.xx.xx.18' },
    { time: '19 Nov 2026, 09:00', actor: 'Owner Platform', action: 'tenant.suspend', target: 'KSP Harapan Baru', reason: 'Payment overdue > 14 days', ip: '103.xx.xx.12' },
    { time: '18 Nov 2026, 16:20', actor: 'Admin Operasional', action: 'plan.version.publish', target: 'Professional v3', reason: 'Added AI credits from 30 to 50', ip: '103.xx.xx.15' },
  ];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Audit Log</h1>
          <p className="text-gray-500 text-sm">Append-only log — tidak dapat diubah atau dihapus</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      {/* Info */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <Lock className="w-5 h-5 text-gray-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-900">Append-Only Audit Trail</p>
            <p className="text-xs text-gray-600 mt-1">
              Setiap aksi sensitif dicatat dengan pelaku, alasan, target, timestamp, dan IP address. Log tidak dapat diubah atau dihapus.
            </p>
          </div>
        </div>
      </div>

      {/* Logs table */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="px-6 py-3 font-medium">Waktu</th>
                <th className="px-6 py-3 font-medium">Pelaku</th>
                <th className="px-6 py-3 font-medium">Aksi</th>
                <th className="px-6 py-3 font-medium">Target</th>
                <th className="px-6 py-3 font-medium">Alasan</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-4 text-xs text-gray-500 whitespace-nowrap">{log.time}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{log.actor}</div>
                    <div className="text-xs text-gray-400">{log.ip}</div>
                  </td>
                  <td className="px-6 py-4">
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono">{log.action}</code>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{log.target}</td>
                  <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{log.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between p-4 border-t border-gray-100">
          <p className="text-sm text-gray-500">Menampilkan 1-6 dari 12,456 entri</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-200 rounded text-sm text-gray-600 hover:bg-gray-50">Sebelumnya</button>
            <button className="px-3 py-1 bg-primary-600 text-white rounded text-sm">1</button>
            <button className="px-3 py-1 border border-gray-200 rounded text-sm text-gray-600 hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border border-gray-200 rounded text-sm text-gray-600 hover:bg-gray-50">3</button>
            <button className="px-3 py-1 border border-gray-200 rounded text-sm text-gray-600 hover:bg-gray-50">Selanjutnya</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== GENERIC PAGE ====================
function AdminGenericPage({ title, description, icon: Icon }: { title: string; description: string; icon: any }) {
  return (
    <div className="p-4 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        <p className="text-gray-500 text-sm">{description}</p>
      </div>
      <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
          <Icon className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Halaman dalam pengembangan</h3>
        <p className="text-gray-500 max-w-md mx-auto">
          Fitur ini sedang dalam tahap pengembangan dan akan segera tersedia untuk admin platform.
        </p>
      </div>
    </div>
  );
}

// ==================== MAIN ADMIN DASHBOARD ====================
export default function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderPage = () => {
    switch (activeMenu) {
      case 'overview': return <AdminOverviewPage />;
      case 'tenants': return <TenantsPage />;
      case 'plans': return <PlansPage />;
      case 'billing': return <BillingPage />;
      case 'cms': return <CMSPage />;
      case 'domains': return <DomainsPage />;
      case 'users': return <AdminGenericPage title="Pengguna Platform" description="Kelola pengguna dan peran admin platform" icon={UserCheck} />;
      case 'audit': return <AuditLogPage />;
      case 'system': return <AdminGenericPage title="Sistem" description="Monitoring infrastruktur dan deployment" icon={Server} />;
      case 'settings': return <AdminGenericPage title="Pengaturan Platform" description="Konfigurasi global platform" icon={Settings} />;
      default: return <AdminOverviewPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar
        activeMenu={activeMenu}
        onMenuChange={setActiveMenu}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />
      <div className="lg:ml-64">
        <AdminHeader onMenuClick={() => setMobileMenuOpen(true)} />
        <main>
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
