import { useState } from 'react';
import {
  Building2, Users, Wallet, CreditCard, ShoppingBag,
  FileText, Settings, BarChart3, Bell, Search,
  ChevronDown, LogOut, TrendingUp, TrendingDown,
  ArrowUpRight, ArrowDownRight, Plus, Filter,
  MoreVertical, CheckCircle2, Clock, AlertCircle,
  Bot, PieChart, Globe, Shield, Menu, X
} from 'lucide-react';

// ==================== SIDEBAR ====================
function Sidebar({ activeMenu, onMenuChange, mobileOpen, onCloseMobile }: {
  activeMenu: string;
  onMenuChange: (menu: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const menuItems = [
    { id: 'overview', label: 'Ringkasan', icon: BarChart3 },
    { id: 'members', label: 'Anggota', icon: Users },
    { id: 'savings', label: 'Simpanan', icon: Wallet },
    { id: 'loans', label: 'Pinjaman', icon: CreditCard },
    { id: 'ppob', label: 'PPOB', icon: CreditCard },
    { id: 'pos', label: 'POS Retail', icon: ShoppingBag },
    { id: 'reports', label: 'Laporan', icon: FileText },
    { id: 'ai', label: 'AI Bookkeeper', icon: Bot },
    { id: 'settings', label: 'Pengaturan', icon: Settings },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onCloseMobile}></div>
      )}

      <aside className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-50 transform transition-transform duration-300 lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="font-bold text-gray-900">KSP Sejahtera</span>
                  <span className="text-xs block text-gray-500">ksp-sejahtera.koperasios.id</span>
                </div>
              </div>
              <button className="lg:hidden p-1" onClick={onCloseMobile}>
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <ul className="space-y-1">
              {menuItems.map(item => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      onMenuChange(item.id);
                      onCloseMobile();
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                      activeMenu === item.id
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* User */}
          <div className="p-4 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white font-bold">
                BS
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900 truncate">Budi Santoso</div>
                <div className="text-xs text-gray-500 truncate">Ketua</div>
              </div>
              <button className="p-2 text-gray-400 hover:text-gray-600">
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
function Header({ onMenuClick }: { onMenuClick: () => void }) {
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
              placeholder="Cari anggota, transaksi..."
              className="bg-transparent text-sm outline-none flex-1"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="relative p-2 text-gray-600 hover:bg-gray-50 rounded-lg">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white text-sm font-bold">
              BS
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
        </div>
      </div>
    </header>
  );
}

// ==================== OVERVIEW PAGE ====================
function OverviewPage() {
  const stats = [
    { label: 'Total Aset', value: 'Rp 2.4M', change: '+12.5%', trend: 'up', icon: Wallet, color: 'bg-blue-50 text-blue-600' },
    { label: 'Anggota Aktif', value: '1,247', change: '+8.3%', trend: 'up', icon: Users, color: 'bg-green-50 text-green-600' },
    { label: 'Pinjaman Aktif', value: 'Rp 890jt', change: '-2.1%', trend: 'down', icon: CreditCard, color: 'bg-purple-50 text-purple-600' },
    { label: 'Pendapatan Bulan Ini', value: 'Rp 45.2jt', change: '+15.7%', trend: 'up', icon: TrendingUp, color: 'bg-orange-50 text-orange-600' },
  ];

  const recentTransactions = [
    { id: 1, type: 'Setoran', member: 'Ahmad Fauzi', amount: 'Rp 500.000', time: '5 menit lalu', status: 'success' },
    { id: 2, type: 'Penarikan', member: 'Siti Rahayu', amount: 'Rp 200.000', time: '12 menit lalu', status: 'success' },
    { id: 3, type: 'Angsuran', member: 'Budi Hartono', amount: 'Rp 750.000', time: '25 menit lalu', status: 'success' },
    { id: 4, type: 'PPOB Pulsa', member: 'Dewi Lestari', amount: 'Rp 50.000', time: '1 jam lalu', status: 'success' },
    { id: 5, type: 'Pinjaman Baru', member: 'Eko Prasetyo', amount: 'Rp 5.000.000', time: '2 jam lalu', status: 'pending' },
  ];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Ringkasan</h1>
          <p className="text-gray-500 text-sm">Selamat datang kembali, Budi! Berikut ringkasan koperasi Anda.</p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
            <Plus className="w-4 h-4" />
            Transaksi Baru
          </button>
        </div>
      </div>

      {/* Stats grid */}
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
              {stat.trend === 'up' ? (
                <ArrowUpRight className="w-4 h-4 text-green-500" />
              ) : (
                <ArrowDownRight className="w-4 h-4 text-red-500" />
              )}
              <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </span>
              <span className="text-xs text-gray-400 ml-1">vs bulan lalu</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts and transactions */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-gray-900">Arus Kas 7 Hari Terakhir</h3>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5">
              <option>Minggu Ini</option>
              <option>Bulan Ini</option>
              <option>Tahun Ini</option>
            </select>
          </div>
          <div className="h-64 flex items-end gap-2">
            {[
              { day: 'Sen', masuk: 65, keluar: 40 },
              { day: 'Sel', masuk: 80, keluar: 55 },
              { day: 'Rab', masuk: 45, keluar: 35 },
              { day: 'Kam', masuk: 90, keluar: 60 },
              { day: 'Jum', masuk: 75, keluar: 50 },
              { day: 'Sab', masuk: 95, keluar: 45 },
              { day: 'Min', masuk: 60, keluar: 30 },
            ].map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex gap-1 items-end h-48">
                  <div className="flex-1 bg-gradient-to-t from-primary-500 to-primary-400 rounded-t" style={{ height: `${d.masuk}%` }}></div>
                  <div className="flex-1 bg-gradient-to-t from-red-400 to-red-300 rounded-t" style={{ height: `${d.keluar}%` }}></div>
                </div>
                <span className="text-xs text-gray-500">{d.day}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-primary-500"></div>
              <span className="text-gray-600">Masuk</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-red-400"></div>
              <span className="text-gray-600">Keluar</span>
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Distribusi Portofolio</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Simpanan Anggota</span>
                <span className="font-medium">45%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Pinjaman Aktif</span>
                <span className="font-medium">35%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '35%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Kas & Bank</span>
                <span className="font-medium">15%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '15%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Aset Tetap</span>
                <span className="font-medium">5%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '5%' }}></div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-100">
            <h4 className="text-sm font-medium text-gray-900 mb-3">Status Kolektibilitas</h4>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-green-50 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-green-700">92%</div>
                <div className="text-xs text-green-600">Lancar</div>
              </div>
              <div className="bg-yellow-50 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-yellow-700">5%</div>
                <div className="text-xs text-yellow-600">Kurang Lancar</div>
              </div>
              <div className="bg-orange-50 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-orange-700">2%</div>
                <div className="text-xs text-orange-600">Diragukan</div>
              </div>
              <div className="bg-red-50 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-red-700">1%</div>
                <div className="text-xs text-red-600">Macet</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent transactions */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Transaksi Terbaru</h3>
          <a href="#" className="text-sm text-primary-600 font-medium hover:underline">Lihat Semua</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="px-6 py-3 font-medium">Tipe</th>
                <th className="px-6 py-3 font-medium">Anggota</th>
                <th className="px-6 py-3 font-medium">Jumlah</th>
                <th className="px-6 py-3 font-medium">Waktu</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map(tx => (
                <tr key={tx.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-900">
                      {tx.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{tx.member}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{tx.amount}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{tx.time}</td>
                  <td className="px-6 py-4">
                    {tx.status === 'success' ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 px-2 py-1 rounded-full">
                        <CheckCircle2 className="w-3 h-3" />
                        Berhasil
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-yellow-700 bg-yellow-50 px-2 py-1 rounded-full">
                        <Clock className="w-3 h-3" />
                        Pending
                      </span>
                    )}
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

// ==================== MEMBERS PAGE ====================
function MembersPage() {
  const members = [
    { id: '001', name: 'Ahmad Fauzi', phone: '0812****5678', savings: 'Rp 2.500.000', loan: 'Rp 5.000.000', status: 'Aktif', joinDate: '15 Jan 2023' },
    { id: '002', name: 'Siti Rahayu', phone: '0813****1234', savings: 'Rp 1.800.000', loan: 'Rp 0', status: 'Aktif', joinDate: '22 Feb 2023' },
    { id: '003', name: 'Budi Hartono', phone: '0857****9876', savings: 'Rp 3.200.000', loan: 'Rp 10.000.000', status: 'Aktif', joinDate: '10 Mar 2023' },
    { id: '004', name: 'Dewi Lestari', phone: '0821****4567', savings: 'Rp 950.000', loan: 'Rp 0', status: 'Aktif', joinDate: '5 Apr 2023' },
    { id: '005', name: 'Eko Prasetyo', phone: '0878****3456', savings: 'Rp 1.200.000', loan: 'Rp 5.000.000', status: 'Aktif', joinDate: '18 Mei 2023' },
  ];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Anggota</h1>
          <p className="text-gray-500 text-sm">Kelola data anggota koperasi Anda</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
          <Plus className="w-4 h-4" />
          Tambah Anggota
        </button>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <p className="text-sm text-gray-500">Total Anggota</p>
          <p className="text-2xl font-bold text-gray-900">1,247</p>
          <p className="text-xs text-green-600 mt-1">+23 bulan ini</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <p className="text-sm text-gray-500">Anggota Aktif</p>
          <p className="text-2xl font-bold text-gray-900">1,189</p>
          <p className="text-xs text-gray-500 mt-1">95.3% dari total</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <p className="text-sm text-gray-500">Anggota Pinjaman</p>
          <p className="text-2xl font-bold text-gray-900">342</p>
          <p className="text-xs text-gray-500 mt-1">27.4% dari total</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
              <Search className="w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Cari anggota..." className="bg-transparent text-sm outline-none w-48" />
            </div>
          </div>
          <button className="inline-flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="px-6 py-3 font-medium">ID</th>
                <th className="px-6 py-3 font-medium">Nama</th>
                <th className="px-6 py-3 font-medium">No. HP</th>
                <th className="px-6 py-3 font-medium">Simpanan</th>
                <th className="px-6 py-3 font-medium">Pinjaman</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Bergabung</th>
                <th className="px-6 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {members.map(m => (
                <tr key={m.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-500">#{m.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white text-xs font-bold">
                        {m.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm font-medium text-gray-900">{m.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{m.phone}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{m.savings}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{m.loan}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 px-2 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      {m.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{m.joinDate}</td>
                  <td className="px-6 py-4">
                    <button className="p-1 text-gray-400 hover:text-gray-600">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between p-4 border-t border-gray-100">
          <p className="text-sm text-gray-500">Menampilkan 1-5 dari 1,247 anggota</p>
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

// ==================== SAVINGS PAGE ====================
function SavingsPage() {
  const transactions = [
    { id: 1, type: 'Setoran', member: 'Ahmad Fauzi', product: 'Simpanan Sukarela', amount: '+Rp 500.000', date: '19 Nov 2026', status: 'success' },
    { id: 2, type: 'Penarikan', member: 'Siti Rahayu', product: 'Simpanan Sukarela', amount: '-Rp 200.000', date: '19 Nov 2026', status: 'success' },
    { id: 3, type: 'Setoran', member: 'Budi Hartono', product: 'Simpanan Wajib', amount: '+Rp 100.000', date: '18 Nov 2026', status: 'success' },
    { id: 4, type: 'Bunga', member: 'Dewi Lestari', product: 'Simpanan Berjangka', amount: '+Rp 25.000', date: '18 Nov 2026', status: 'success' },
    { id: 5, type: 'Penarikan', member: 'Eko Prasetyo', product: 'Simpanan Sukarela', amount: '-Rp 1.000.000', date: '17 Nov 2026', status: 'success' },
  ];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Simpanan</h1>
          <p className="text-gray-500 text-sm">Kelola transaksi simpanan anggota</p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">
            <ArrowDownRight className="w-4 h-4" />
            Setoran
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700">
            <ArrowUpRight className="w-4 h-4" />
            Penarikan
          </button>
        </div>
      </div>

      {/* Product cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
              <Wallet className="w-4 h-4 text-blue-600" />
            </div>
            <span className="text-sm font-medium text-gray-900">Simpanan Pokok</span>
          </div>
          <p className="text-xl font-bold text-gray-900">Rp 623.500.000</p>
          <p className="text-xs text-gray-500 mt-1">1,247 anggota</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
              <Wallet className="w-4 h-4 text-green-600" />
            </div>
            <span className="text-sm font-medium text-gray-900">Simpanan Wajib</span>
          </div>
          <p className="text-xl font-bold text-gray-900">Rp 249.400.000</p>
          <p className="text-xs text-gray-500 mt-1">1,247 anggota</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
              <Wallet className="w-4 h-4 text-purple-600" />
            </div>
            <span className="text-sm font-medium text-gray-900">Simpanan Sukarela</span>
          </div>
          <p className="text-xl font-bold text-gray-900">Rp 1.124.800.000</p>
          <p className="text-xs text-gray-500 mt-1">892 anggota</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
              <Wallet className="w-4 h-4 text-orange-600" />
            </div>
            <span className="text-sm font-medium text-gray-900">Simpanan Berjangka</span>
          </div>
          <p className="text-xl font-bold text-gray-900">Rp 450.000.000</p>
          <p className="text-xs text-gray-500 mt-1">156 anggota</p>
        </div>
      </div>

      {/* Transactions table */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Transaksi Terbaru</h3>
          <button className="text-sm text-primary-600 font-medium hover:underline">Lihat Semua</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="px-6 py-3 font-medium">Tipe</th>
                <th className="px-6 py-3 font-medium">Anggota</th>
                <th className="px-6 py-3 font-medium">Produk</th>
                <th className="px-6 py-3 font-medium">Jumlah</th>
                <th className="px-6 py-3 font-medium">Tanggal</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => (
                <tr key={tx.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <span className={`text-sm font-medium ${tx.type === 'Setoran' || tx.type === 'Bunga' ? 'text-green-600' : 'text-red-600'}`}>
                      {tx.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{tx.member}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{tx.product}</td>
                  <td className={`px-6 py-4 text-sm font-medium ${tx.amount.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {tx.amount}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{tx.date}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 px-2 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      Berhasil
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

// ==================== LOANS PAGE ====================
function LoansPage() {
  const loans = [
    { id: 'P001', member: 'Ahmad Fauzi', principal: 'Rp 5.000.000', remaining: 'Rp 3.750.000', installment: 'Rp 458.333', due: '25 Nov 2026', status: 'Lancar' },
    { id: 'P002', member: 'Budi Hartono', principal: 'Rp 10.000.000', remaining: 'Rp 7.500.000', installment: 'Rp 916.667', due: '28 Nov 2026', status: 'Lancar' },
    { id: 'P003', member: 'Eko Prasetyo', principal: 'Rp 5.000.000', remaining: 'Rp 4.500.000', installment: 'Rp 458.333', due: '20 Nov 2026', status: 'Perhatian' },
    { id: 'P004', member: 'Rudi Hermawan', principal: 'Rp 15.000.000', remaining: 'Rp 12.000.000', installment: 'Rp 1.375.000', due: '15 Nov 2026', status: 'Kurang Lancar' },
  ];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pinjaman</h1>
          <p className="text-gray-500 text-sm">Kelola pinjaman dan angsuran anggota</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
          <Plus className="w-4 h-4" />
          Pengajuan Baru
        </button>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <p className="text-sm text-gray-500">Total Pinjaman Aktif</p>
          <p className="text-2xl font-bold text-gray-900">Rp 890jt</p>
          <p className="text-xs text-gray-500 mt-1">342 pinjaman</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <p className="text-sm text-gray-500">Angsuran Bulan Ini</p>
          <p className="text-2xl font-bold text-gray-900">Rp 124jt</p>
          <p className="text-xs text-green-600 mt-1">92% terbayar</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <p className="text-sm text-gray-500">Tunggakan</p>
          <p className="text-2xl font-bold text-red-600">Rp 8.5jt</p>
          <p className="text-xs text-gray-500 mt-1">12 pinjaman</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <p className="text-sm text-gray-500">NPL Rasio</p>
          <p className="text-2xl font-bold text-gray-900">2.3%</p>
          <p className="text-xs text-green-600 mt-1">Di bawah 5%</p>
        </div>
      </div>

      {/* Loans table */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Pinjaman Aktif</h3>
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
                <th className="px-6 py-3 font-medium">ID</th>
                <th className="px-6 py-3 font-medium">Anggota</th>
                <th className="px-6 py-3 font-medium">Pokok</th>
                <th className="px-6 py-3 font-medium">Sisa</th>
                <th className="px-6 py-3 font-medium">Angsuran</th>
                <th className="px-6 py-3 font-medium">Jatuh Tempo</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {loans.map(loan => (
                <tr key={loan.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{loan.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{loan.member}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{loan.principal}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{loan.remaining}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{loan.installment}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{loan.due}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                      loan.status === 'Lancar' ? 'text-green-700 bg-green-50' :
                      loan.status === 'Perhatian' ? 'text-yellow-700 bg-yellow-50' :
                      'text-orange-700 bg-orange-50'
                    }`}>
                      {loan.status === 'Lancar' && <CheckCircle2 className="w-3 h-3" />}
                      {loan.status === 'Perhatian' && <AlertCircle className="w-3 h-3" />}
                      {loan.status === 'Kurang Lancar' && <AlertCircle className="w-3 h-3" />}
                      {loan.status}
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

// ==================== PPOB PAGE ====================
function PPOBPage() {
  const categories = [
    { icon: '📱', name: 'Pulsa', count: '1,234 trx' },
    { icon: '💡', name: 'Listrik', count: '456 trx' },
    { icon: '💧', name: 'PDAM', count: '123 trx' },
    { icon: '🏥', name: 'BPJS', count: '89 trx' },
    { icon: '🌐', name: 'Internet', count: '67 trx' },
    { icon: '🎮', name: 'Game', count: '234 trx' },
  ];

  const transactions = [
    { id: 1, type: 'Pulsa Telkomsel', member: 'Ahmad Fauzi', target: '0812****5678', amount: 'Rp 50.000', status: 'Sukses', time: '5 menit lalu' },
    { id: 2, type: 'Token Listrik', member: 'Siti Rahayu', target: '5432****1234', amount: 'Rp 100.000', status: 'Sukses', time: '15 menit lalu' },
    { id: 3, type: 'BPJS Kesehatan', member: 'Budi Hartono', target: '0001234567890', amount: 'Rp 150.000', status: 'Sukses', time: '1 jam lalu' },
    { id: 4, type: 'Pulsa Indosat', member: 'Dewi Lestari', target: '0856****7890', amount: 'Rp 25.000', status: 'Pending', time: '2 menit lalu' },
  ];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">PPOB</h1>
          <p className="text-gray-500 text-sm">Payment Point Online Bank — pulsa, listrik, dan lainnya</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-green-50 border border-green-200 rounded-lg px-3 py-2">
            <span className="text-sm font-medium text-green-700">Saldo Deposit: Rp 5.000.000</span>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {categories.map((cat, i) => (
          <button key={i} className="bg-white rounded-xl p-4 border border-gray-100 hover:border-primary-200 hover:shadow-md transition text-center">
            <div className="text-3xl mb-2">{cat.icon}</div>
            <div className="text-sm font-medium text-gray-900">{cat.name}</div>
            <div className="text-xs text-gray-500">{cat.count}</div>
          </button>
        ))}
      </div>

      {/* Quick transaction */}
      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-4">Transaksi Cepat</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">No. Anggota / HP</label>
            <input type="text" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm" placeholder="0812xxxx atau ID anggota" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Produk</label>
            <select className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm">
              <option>Pulsa Telkomsel 50K</option>
              <option>Pulsa Telkomsel 100K</option>
              <option>Token Listrik 50K</option>
              <option>Token Listrik 100K</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nomor Tujuan</label>
            <input type="text" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm" placeholder="08xxxxxxxxxx" />
          </div>
        </div>
        <button className="mt-4 px-6 py-2.5 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
          Proses Transaksi
        </button>
      </div>

      {/* Recent transactions */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Transaksi Terbaru</h3>
          <button className="text-sm text-primary-600 font-medium hover:underline">Lihat Semua</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="px-6 py-3 font-medium">Tipe</th>
                <th className="px-6 py-3 font-medium">Anggota</th>
                <th className="px-6 py-3 font-medium">Tujuan</th>
                <th className="px-6 py-3 font-medium">Jumlah</th>
                <th className="px-6 py-3 font-medium">Waktu</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => (
                <tr key={tx.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{tx.type}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{tx.member}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{tx.target}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{tx.amount}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{tx.time}</td>
                  <td className="px-6 py-4">
                    {tx.status === 'Sukses' ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 px-2 py-1 rounded-full">
                        <CheckCircle2 className="w-3 h-3" />
                        Sukses
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-yellow-700 bg-yellow-50 px-2 py-1 rounded-full">
                        <Clock className="w-3 h-3" />
                        Pending
                      </span>
                    )}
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

// ==================== GENERIC PAGE PLACEHOLDER ====================
function GenericPage({ title, description }: { title: string; description: string }) {
  return (
    <div className="p-4 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        <p className="text-gray-500 text-sm">{description}</p>
      </div>
      <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
          <Settings className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Halaman dalam pengembangan</h3>
        <p className="text-gray-500 max-w-md mx-auto">
          Fitur ini sedang dalam tahap pengembangan dan akan segera tersedia.
        </p>
      </div>
    </div>
  );
}

// ==================== MAIN STAFF DASHBOARD ====================
export default function StaffDashboard() {
  const [activeMenu, setActiveMenu] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderPage = () => {
    switch (activeMenu) {
      case 'overview': return <OverviewPage />;
      case 'members': return <MembersPage />;
      case 'savings': return <SavingsPage />;
      case 'loans': return <LoansPage />;
      case 'ppob': return <PPOBPage />;
      case 'pos': return <GenericPage title="POS Retail" description="Kasir retail dengan mode offline" />;
      case 'reports': return <GenericPage title="Laporan" description="Laporan keuangan SAK EP" />;
      case 'ai': return <GenericPage title="AI Bookkeeper" description="Pencatatan jurnal otomatis dengan AI" />;
      case 'settings': return <GenericPage title="Pengaturan" description="Konfigurasi koperasi Anda" />;
      default: return <OverviewPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar
        activeMenu={activeMenu}
        onMenuChange={setActiveMenu}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />
      <div className="lg:ml-64">
        <Header onMenuClick={() => setMobileMenuOpen(true)} />
        <main>
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
