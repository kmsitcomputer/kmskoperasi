import { useState, useEffect } from 'react';
import {
  Building2, Shield, Zap, Users, CreditCard,
  Smartphone, Globe, Lock, CheckCircle2, ArrowRight,
  Menu, X, ChevronDown, Star, Play,
  FileText, Wallet, Clock, Server,
  Bot, Wifi, WifiOff, PieChart,
  ShoppingBag, MessageSquare, Layers, Award, BadgeCheck,
  ChevronUp, Sparkles, HeadphonesIcon
} from 'lucide-react';

// ==================== ANNOUNCEMENT BAR ====================
function AnnouncementBar() {
  return (
    <div className="bg-primary-900 text-white text-center py-2 px-4 text-sm">
      <span className="inline-flex items-center gap-2">
        <Sparkles className="w-4 h-4" />
        <span>🇮🇩 Platform SaaS Koperasi #1 di Indonesia — Sesuai SAK EP & OJK</span>
        <a href="#harga" className="underline font-semibold ml-2 hover:text-accent-300 transition">Lihat Paket →</a>
      </span>
    </div>
  );
}

// ==================== NAVBAR ====================
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Fitur', href: '#fitur' },
    { label: 'Modul', href: '#modul' },
    { label: 'Harga', href: '#harga' },
    { label: 'Testimoni', href: '#testimoni' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
      {scrolled && <AnnouncementBar />}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className={`font-bold text-lg ${scrolled ? 'text-gray-900' : 'text-white'}`}>KoperasiOS</span>
              <span className={`text-xs block -mt-1 ${scrolled ? 'text-gray-500' : 'text-white/70'}`}>Vendor Cloud</span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition hover:text-primary-500 ${scrolled ? 'text-gray-700' : 'text-white/90'}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a href="/staff" className={`text-sm font-medium px-4 py-2 rounded-lg transition ${scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white/90 hover:bg-white/10'}`}>
              Dashboard
            </a>
            <a href="#harga" className="text-sm font-medium px-5 py-2.5 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition shadow-lg shadow-primary-600/25">
              Mulai Gratis
            </a>
          </div>

          <button
            className="lg:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className={scrolled ? 'text-gray-900' : 'text-white'} />
            ) : (
              <Menu className={scrolled ? 'text-gray-900' : 'text-white'} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t shadow-xl">
          <div className="px-4 py-4 space-y-2">
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg font-medium"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 border-t space-y-2">
              <a href="/staff" className="block px-4 py-3 text-center text-gray-700 hover:bg-gray-50 rounded-lg font-medium">Dashboard</a>
              <a href="#harga" className="block px-4 py-3 text-center bg-primary-600 text-white rounded-lg font-medium">Mulai Gratis</a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

// ==================== HERO ====================
function Hero() {
  return (
    <section className="hero-gradient relative overflow-hidden min-h-screen flex items-center pt-20">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <BadgeCheck className="w-4 h-4 text-accent-400" />
              <span className="text-white/90 text-sm font-medium">Sesuai SAK EP & Regulasi OJK</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Satu Platform untuk{' '}
              <span className="text-accent-400">Semua Koperasi</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-xl">
              Platform SaaS multi-vendor lengkap untuk koperasi Indonesia. Dari simpan-pinjam, PPOB, POS retail, hingga pelaporan SAK EP — semua dalam satu langganan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a href="#harga" className="inline-flex items-center justify-center gap-2 bg-white text-primary-700 font-semibold px-8 py-4 rounded-xl hover:bg-gray-50 transition shadow-xl shadow-black/20">
                Coba Gratis 14 Hari
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#demo" className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition">
                <Play className="w-5 h-5" />
                Lihat Demo
              </a>
            </div>

            <div className="flex items-center gap-6 text-white/70 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-400" />
                <span>Tanpa kartu kredit</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-400" />
                <span>Setup &lt; 3 menit</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-400" />
                <span>Support Indonesia</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="relative animate-float">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <span className="ml-2 text-white/60 text-xs">dashboard.koperasi-anda.id</span>
                </div>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="flex-1 bg-white/10 rounded-lg p-3">
                      <p className="text-white/60 text-xs">Total Aset</p>
                      <p className="text-white font-bold text-lg">Rp 2.4M</p>
                      <p className="text-accent-400 text-xs">↑ 12.5%</p>
                    </div>
                    <div className="flex-1 bg-white/10 rounded-lg p-3">
                      <p className="text-white/60 text-xs">Anggota Aktif</p>
                      <p className="text-white font-bold text-lg">1,247</p>
                      <p className="text-accent-400 text-xs">↑ 8.3%</p>
                    </div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-3">
                    <p className="text-white/60 text-xs mb-2">Neraca Harian</p>
                    <div className="flex gap-1 items-end h-16">
                      {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                        <div key={i} className="flex-1 bg-gradient-to-t from-primary-500 to-accent-400 rounded-sm opacity-80" style={{ height: `${h}%` }}></div>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1 bg-white/10 rounded-lg p-3">
                      <p className="text-white/60 text-xs">Pinjaman Aktif</p>
                      <p className="text-white font-bold">Rp 890jt</p>
                    </div>
                    <div className="flex-1 bg-white/10 rounded-lg p-3">
                      <p className="text-white/60 text-xs">SHU Tahunan</p>
                      <p className="text-white font-bold">Rp 124jt</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 bg-accent-500 text-white rounded-xl px-3 py-2 shadow-lg text-sm font-medium animate-pulse-glow">
                ✓ Balance
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl px-3 py-2 shadow-lg text-sm font-medium text-gray-700">
                📱 PWA Ready
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}

// ==================== STATS ====================
function Stats() {
  const stats = [
    { value: '500+', label: 'Koperasi Terlayani', icon: Building2 },
    { value: '50K+', label: 'Anggota Aktif', icon: Users },
    { value: '99.9%', label: 'Uptime Guarantee', icon: Server },
    { value: '<3 mnt', label: 'Waktu Provisioning', icon: Zap },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-50 text-primary-600 mb-3">
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== PROBLEM ====================
function Problem() {
  const problems = [
    { icon: '😤', title: 'Aplikasi Terpisah-pisah', desc: 'Simpan-pinjam satu app, POS lain, PPOB beda lagi. Data tidak terintegrasi.' },
    { icon: '💸', title: 'Biaya Mahal', desc: 'Beli aplikasi putus + server sendiri + maintenance = ratusan juta per tahun.' },
    { icon: '🔧', title: 'Sulit Dikelola', desc: 'Butuh tim IT untuk维护. Update manual. Backup sering terlupakan.' },
    { icon: '📋', title: 'Tidak Sesuai Regulasi', desc: 'Laporan tidak sesuai SAK EP. Audit rumit. SHU dihitung manual.' },
  ];

  return (
    <section className="py-20 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Koperasi Indonesia Layak Mendapatkan{' '}
            <span className="gradient-text">Teknologi Terbaik</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Tapi kenyataannya, banyak koperasi masih berjuang dengan sistem yang tidak terintegrasi dan mahal.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((p, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-primary-100 transition-all duration-300">
              <div className="text-4xl mb-4">{p.icon}</div>
              <h3 className="font-bold text-gray-900 mb-2">{p.title}</h3>
              <p className="text-gray-600 text-sm">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-accent-50 border border-accent-200 rounded-2xl px-6 py-4">
            <CheckCircle2 className="w-6 h-6 text-accent-600" />
            <span className="text-accent-800 font-medium">KoperasiOS menyelesaikan semua masalah ini dalam satu platform.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== FEATURE GRID ====================
function FeatureGrid() {
  const features = [
    {
      icon: Wallet,
      title: 'Simpan Pinjam',
      desc: 'Produk simpanan fleksibel, pinjaman dengan jadwal angsuran otomatis, kolektibilitas real-time.',
      color: 'bg-blue-50 text-blue-600'
    },
    {
      icon: CreditCard,
      title: 'PPOB & Pembayaran',
      desc: 'Pulsa, listrik, air, BPJS, hingga cicilan — semua dari saldo anggota. Terintegrasi IAK.',
      color: 'bg-purple-50 text-purple-600'
    },
    {
      icon: ShoppingBag,
      title: 'POS Retail',
      desc: 'Kasir toko koperasi dengan mode offline. Stok, pembelian, opname — semua tersinkron.',
      color: 'bg-orange-50 text-orange-600'
    },
    {
      icon: PieChart,
      title: 'SHU & RAT Otomatis',
      desc: 'Alokasi SHU sesuai AD/ART, agenda RAT, absensi digital, berita acara terdokumentasi.',
      color: 'bg-green-50 text-green-600'
    },
    {
      icon: Bot,
      title: 'AI Bookkeeper',
      desc: 'Foto struk → jurnal otomatis. AI menyarankan, manusia yang memutuskan. Akurat & efisien.',
      color: 'bg-pink-50 text-pink-600'
    },
    {
      icon: FileText,
      title: 'Laporan SAK EP',
      desc: 'Neraca, Laba Rugi, Arus Kas, CALK — otomatis sesuai Standar Akuntansi Keuangan Entitas Privat.',
      color: 'bg-teal-50 text-teal-600'
    },
    {
      icon: Smartphone,
      title: 'PWA Mobile',
      desc: 'Anggota cek saldo, ajukan pinjaman, dan transaksi dari HP. Tanpa install dari Play Store.',
      color: 'bg-indigo-50 text-indigo-600'
    },
    {
      icon: Shield,
      title: 'Keamanan Enterprise',
      desc: '2FA, RLS per tenant, audit trail, enkripsi end-to-end. Data koperasi Anda aman.',
      color: 'bg-red-50 text-red-600'
    },
  ];

  return (
    <section id="fitur" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 rounded-full px-4 py-2 text-sm font-medium mb-4">
            <Layers className="w-4 h-4" />
            Fitur Lengkap
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Semua yang Koperasi Butuhkan
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Dari operasional harian hingga pelaporan tahunan — satu platform, terintegrasi penuh.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="group relative bg-white rounded-2xl p-6 border border-gray-100 hover:border-primary-200 hover:shadow-xl transition-all duration-300">
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${f.color} mb-4 group-hover:scale-110 transition-transform`}>
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== MODULE TABS ====================
function ModuleTabs() {
  const [activeTab, setActiveTab] = useState(0);

  const modules = [
    {
      name: 'Simpan Pinjam',
      icon: Wallet,
      features: ['Multi produk simpanan (pokok, wajib, sukarela, berjangka)', 'Pinjaman dengan flat/efektif/sliding', 'Kolektibilitas otomatis', 'Hold & release untuk PPOB', 'Bunga HALF-UP presisi desimal'],
      visual: (
        <div className="space-y-3">
          <div className="flex justify-between items-center bg-blue-50 rounded-lg p-3">
            <span className="text-sm font-medium text-blue-800">Simpanan Pokok</span>
            <span className="text-sm font-bold text-blue-900">Rp 500.000</span>
          </div>
          <div className="flex justify-between items-center bg-green-50 rounded-lg p-3">
            <span className="text-sm font-medium text-green-800">Simpanan Wajib</span>
            <span className="text-sm font-bold text-green-900">Rp 200.000</span>
          </div>
          <div className="flex justify-between items-center bg-purple-50 rounded-lg p-3">
            <span className="text-sm font-medium text-purple-800">Pinjaman Aktif</span>
            <span className="text-sm font-bold text-purple-900">Rp 5.000.000</span>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Angsuran ke-4/12</span>
              <span>Lancar</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-accent-500 h-2 rounded-full" style={{ width: '33%' }}></div>
            </div>
          </div>
        </div>
      )
    },
    {
      name: 'PPOB',
      icon: CreditCard,
      features: ['Pulsa & paket data semua operator', 'Token listrik PLN', 'PDAM & BPJS Kesehatan', 'State machine: PENDING → SUCCESS/FAILED', 'Potong langsung dari simpanan anggota'],
      visual: (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {['Pulsa', 'Listrik', 'PDAM', 'BPJS', 'Internet', 'Game'].map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-lg p-3 text-center">
                <div className="text-2xl mb-1">{['📱', '💡', '💧', '🏥', '🌐', '🎮'][i]}</div>
                <span className="text-xs font-medium text-gray-600">{item}</span>
              </div>
            ))}
          </div>
          <div className="bg-accent-50 border border-accent-200 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-accent-600" />
              <span className="text-sm font-medium text-accent-800">Transaksi berhasil!</span>
            </div>
            <p className="text-xs text-accent-600 mt-1">Pulsa 50K → 0812****5678</p>
          </div>
        </div>
      )
    },
    {
      name: 'POS Retail',
      icon: ShoppingBag,
      features: ['Mode offline-first (sync saat online)', 'Manajemen stok & opname', 'Multi kasir & shift', 'Cetak struk thermal', 'Laporan penjualan real-time'],
      visual: (
        <div className="space-y-3">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-2">Keranjang Belanja</div>
            {[
              { name: 'Beras 5kg', price: '65.000' },
              { name: 'Minyak 2L', price: '32.000' },
              { name: 'Gula 1kg', price: '14.000' },
            ].map((item, i) => (
              <div key={i} className="flex justify-between text-sm py-1 border-b border-gray-100 last:border-0">
                <span className="text-gray-700">{item.name}</span>
                <span className="font-medium">Rp {item.price}</span>
              </div>
            ))}
            <div className="flex justify-between text-sm font-bold pt-2 mt-1 border-t">
              <span>Total</span>
              <span>Rp 111.000</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <WifiOff className="w-3 h-3" />
            <span>Mode offline — 3 transaksi tersimpan lokal</span>
          </div>
        </div>
      )
    },
    {
      name: 'AI Bookkeeper',
      icon: Bot,
      features: ['Foto struk → OCR → jurnal draft', 'Validasi: akun, periode, balance', 'Confidence threshold 75%', 'Human-in-the-loop approval', 'PII tidak dikirim ke API eksternal'],
      visual: (
        <div className="space-y-3">
          <div className="bg-gray-50 rounded-lg p-3 border-2 border-dashed border-gray-200 text-center">
            <Bot className="w-8 h-8 text-primary-500 mx-auto mb-2" />
            <span className="text-sm text-gray-600">Analisis struk...</span>
          </div>
          <div className="bg-primary-50 rounded-lg p-3">
            <div className="text-xs font-medium text-primary-700 mb-2">Jurnal Draft (Confidence: 92%)</div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-600">(Dr) Kas Kecil</span>
                <span className="font-medium">Rp 2.500.000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">(Cr) Pembelian ATK</span>
                <span className="font-medium">Rp 2.500.000</span>
              </div>
            </div>
            <button className="mt-2 w-full bg-primary-600 text-white text-xs py-1.5 rounded font-medium">
              ✓ Approve & Post
            </button>
          </div>
        </div>
      )
    },
  ];

  return (
    <section id="modul" className="py-20 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Modul Terintegrasi, Bukan Aplikasi Terpisah
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Setiap modul berbicara satu sama lain melalui ledger kernel. Tidak ada data ganda, tidak ada rekonsiliasi manual.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {modules.map((m, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all ${
                activeTab === i
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/25'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <m.icon className="w-4 h-4" />
              {m.name}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{modules[activeTab].name}</h3>
              <ul className="space-y-3">
                {modules[activeTab].features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gray-50 p-8 lg:p-12 flex items-center">
              <div className="w-full max-w-sm mx-auto">
                {modules[activeTab].visual}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== UNIT BISNIS ====================
function UnitBisnis() {
  const units = [
    { icon: Wallet, title: 'Simpan Pinjam', desc: 'Unit inti koperasi — simpanan & pinjaman anggota' },
    { icon: ShoppingBag, title: 'Toko/Retail', desc: 'POS untuk toko koperasi, kantin, atau unit usaha' },
    { icon: CreditCard, title: 'PPOB & Payment', desc: 'Unit pembayaran — pulsa, listrik, air, dll' },
    { icon: Globe, title: 'Marketplace', desc: 'Katalog multi-vendor untuk anggota jual-beli' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Dukung Semua Unit Bisnis Koperasi
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Apapun unit usaha koperasi Anda, KoperasiOS menyediakan modul yang tepat dengan ledger terpadu.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {units.map((u, i) => (
            <div key={i} className="relative group">
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all duration-300 h-full">
                <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center mb-4 group-hover:bg-primary-100 transition">
                  <u.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{u.title}</h3>
                <p className="text-gray-600 text-sm">{u.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== PRICING ====================
function Pricing() {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: 'Starter',
      desc: 'Untuk koperasi baru yang mulai digitalisasi',
      price: annual ? 299000 : 349000,
      setup: 500000,
      features: [
        'Hingga 200 anggota',
        'Simpan Pinjam dasar',
        'Laporan SAK EP',
        'Subdomain gratis',
        'Email support',
        '1 pengguna admin',
      ],
      highlighted: false,
      cta: 'Mulai Starter',
    },
    {
      name: 'Professional',
      desc: 'Untuk koperasi aktif dengan multi unit usaha',
      price: annual ? 799000 : 899000,
      setup: 1500000,
      features: [
        'Hingga 2.000 anggota',
        'Semua modul termasuk PPOB & POS',
        'AI Bookkeeper (50 kredit/bulan)',
        'Custom domain',
        'Branding logo',
        'Priority support WhatsApp',
        '5 pengguna staff',
        'Offline mode POS & kolektor',
      ],
      highlighted: true,
      cta: 'Mulai Professional',
    },
    {
      name: 'Enterprise',
      desc: 'Untuk koperasi besar & gabungan',
      price: 0,
      setup: 0,
      features: [
        'Anggota unlimited',
        'Semua fitur Professional',
        'Self-hosted (lisensi tahunan)',
        'Full branding (PWA + white-label)',
        'AI unlimited',
        'API access',
        'Dedicated account manager',
        'SLA 99.95% uptime',
        'Training on-site',
      ],
      highlighted: false,
      cta: 'Hubungi Sales',
    },
  ];

  const formatPrice = (price: number) => {
    if (price === 0) return 'Custom';
    return `Rp ${price.toLocaleString('id-ID')}`;
  };

  return (
    <section id="harga" className="py-20 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Harga Transparan, Tanpa Biaya Tersembunyi
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
            Pilih paket sesuai kebutuhan koperasi Anda. Upgrade atau downgrade kapan saja.
          </p>

          <div className="inline-flex items-center gap-3 bg-white rounded-xl p-1 border border-gray-200 shadow-sm">
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${annual ? 'bg-primary-600 text-white' : 'text-gray-600'}`}
            >
              Tahunan <span className="text-xs opacity-80">Hemat 15%</span>
            </button>
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${!annual ? 'bg-primary-600 text-white' : 'text-gray-600'}`}
            >
              Bulanan
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-3xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? 'bg-primary-600 text-white shadow-2xl shadow-primary-600/30 scale-105 lg:scale-110'
                  : 'bg-white border border-gray-200 hover:shadow-xl hover:border-primary-200'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                  PALING POPULER
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-xl font-bold mb-1 ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm ${plan.highlighted ? 'text-white/80' : 'text-gray-500'}`}>
                  {plan.desc}
                </p>
              </div>

              <div className="mb-6">
                <div className={`text-3xl font-bold ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                  {formatPrice(plan.price)}
                  {plan.price > 0 && (
                    <span className={`text-sm font-normal ${plan.highlighted ? 'text-white/70' : 'text-gray-500'}`}>
                      /bulan
                    </span>
                  )}
                </div>
                {plan.setup > 0 && (
                  <p className={`text-xs mt-1 ${plan.highlighted ? 'text-white/70' : 'text-gray-500'}`}>
                    + Fee implementasi sekali bayar {formatPrice(plan.setup)}
                  </p>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlighted ? 'text-accent-300' : 'text-accent-500'}`} />
                    <span className={`text-sm ${plan.highlighted ? 'text-white/90' : 'text-gray-600'}`}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#demo"
                className={`block text-center py-3 px-6 rounded-xl font-semibold transition ${
                  plan.highlighted
                    ? 'bg-white text-primary-700 hover:bg-gray-50'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          * Harga dapat disesuaikan. Grandfather policy: harga Anda terkunci selama berlangganan.
        </p>
      </div>
    </section>
  );
}

// ==================== FEATURE MATRIX ====================
function FeatureMatrix() {
  const features = [
    { name: 'Simpan Pinjam', starter: true, pro: true, enterprise: true },
    { name: 'Laporan SAK EP', starter: true, pro: true, enterprise: true },
    { name: 'PPOB & Pembayaran', starter: false, pro: true, enterprise: true },
    { name: 'POS Retail (Offline)', starter: false, pro: true, enterprise: true },
    { name: 'AI Bookkeeper', starter: false, pro: '50/bln', enterprise: 'Unlimited' },
    { name: 'Custom Domain', starter: false, pro: true, enterprise: true },
    { name: 'Branding PWA', starter: false, pro: false, enterprise: true },
    { name: 'API Access', starter: false, pro: false, enterprise: true },
    { name: 'Self-hosted', starter: false, pro: false, enterprise: true },
    { name: 'SLA 99.95%', starter: false, pro: false, enterprise: true },
  ];

  const renderCell = (value: boolean | string) => {
    if (value === true) return <CheckCircle2 className="w-5 h-5 text-accent-500 mx-auto" />;
    if (value === false) return <span className="text-gray-300">—</span>;
    return <span className="text-sm font-medium text-primary-600">{value}</span>;
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Perbandingan Fitur Lengkap
          </h2>
          <p className="text-gray-600 text-lg">
            Lihat detail fitur yang tersedia di setiap paket.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-100">
                <th className="text-left py-4 px-4 font-semibold text-gray-700">Fitur</th>
                <th className="text-center py-4 px-4 font-semibold text-gray-700">Starter</th>
                <th className="text-center py-4 px-4 font-semibold text-primary-700 bg-primary-50 rounded-t-xl">Professional</th>
                <th className="text-center py-4 px-4 font-semibold text-gray-700">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {features.map((f, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-700">{f.name}</td>
                  <td className="py-3 px-4 text-center">{renderCell(f.starter)}</td>
                  <td className="py-3 px-4 text-center bg-primary-50/50">{renderCell(f.pro)}</td>
                  <td className="py-3 px-4 text-center">{renderCell(f.enterprise)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

// ==================== TECH SECTION ====================
function TechSection() {
  const techs = [
    { icon: Shield, title: 'Multi-Tenant RLS', desc: 'Isolasi data antar koperasi di level database. Zero cross-tenant access.' },
    { icon: Lock, title: 'Ledger Kernel', desc: 'Jurnal immutable dengan constraint trigger. ΣDebit = ΣKredit dipaksakan otomatis.' },
    { icon: Zap, title: 'Idempotent API', desc: 'Setiap transaksi finansial dilindungi Idempotency-Key. Tidak ada duplikasi.' },
    { icon: Clock, title: 'Event Sourcing', desc: 'Outbox pattern untuk konsistensi. Worker async untuk notifikasi & laporan.' },
    { icon: Wifi, title: 'Offline-First', desc: 'POS & kolektor bekerja tanpa sinyal. Sync otomatis saat online kembali.' },
    { icon: Award, title: 'SAK EP Compliant', desc: 'Chart of Account sesuai standar. Laporan otomatis untuk audit & RAT.' },
  ];

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 text-sm font-medium mb-4">
            <Server className="w-4 h-4" />
            Infrastruktur Enterprise
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Dibangun dengan Standar Tertinggi
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Arsitektur modern yang dirancang untuk keamanan, skalabilitas, dan kepatuhan regulasi koperasi Indonesia.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {techs.map((t, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center mb-4">
                <t.icon className="w-6 h-6 text-primary-400" />
              </div>
              <h3 className="font-bold text-white mb-2">{t.title}</h3>
              <p className="text-gray-400 text-sm">{t.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-primary-400 mb-2">PostgreSQL 16</div>
            <p className="text-gray-400 text-sm">Database utama dengan RLS</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-accent-400 mb-2">Redis 7</div>
            <p className="text-gray-400 text-sm">Cache & queue terpisah</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-400 mb-2">99.9%</div>
            <p className="text-gray-400 text-sm">Uptime guarantee</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== TESTIMONIALS ====================
function Testimonials() {
  const testimonials = [
    {
      quote: 'KoperasiOS mengubah cara kami mengelola koperasi. Dari yang sebelumnya pakai Excel, sekarang semua terintegrasi. Laporan SAK EP keluar otomatis!',
      name: 'Budi Santoso',
      role: 'Ketua KSP Sejahtera',
      location: 'Bandung',
      rating: 5,
    },
    {
      quote: 'Fitur PPOB-nya luar biasa. Anggota bisa bayar listrik dan beli pulsa langsung dari simpanan mereka. Pendapatan unit usaha naik 40%.',
      name: 'Siti Rahayu',
      role: 'Bendahara Koperasi Wanita Mandiri',
      location: 'Surabaya',
      rating: 5,
    },
    {
      quote: 'Yang paling saya suka, AI Bookkeeper-nya. Foto struk belanja langsung jadi jurnal. Tinggal approve, selesai. Hemat waktu 3 jam sehari.',
      name: 'Ahmad Fauzi',
      role: 'Akuntan Koperasi Serba Usaha Makmur',
      location: 'Yogyakarta',
      rating: 5,
    },
  ];

  return (
    <section id="testimoni" className="py-20 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Dipercaya Ratusan Koperasi di Indonesia
          </h2>
          <p className="text-gray-600 text-lg">
            Lihat apa kata mereka yang sudah menggunakan KoperasiOS.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.role}</div>
                  <div className="text-xs text-gray-400">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== TRUST & COMPLIANCE ====================
function TrustCompliance() {
  const badges = [
    { icon: BadgeCheck, label: 'SAK EP Compliant' },
    { icon: Shield, label: 'ISO 27001 Ready' },
    { icon: Lock, label: 'Data Terenkripsi' },
    { icon: FileText, label: 'Audit Trail Lengkap' },
    { icon: Server, label: 'Server Indonesia' },
    { icon: Award, label: 'OJK Guidelines' },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Dipercaya & Sesuai Regulasi</h2>
          <p className="text-gray-600">Platform kami memenuhi standar keamanan dan regulasi koperasi Indonesia.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {badges.map((b, i) => (
            <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-xl px-5 py-3 border border-gray-100">
              <b.icon className="w-5 h-5 text-primary-600" />
              <span className="text-sm font-medium text-gray-700">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== FAQ ====================
function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: 'Apakah data koperasi saya aman?',
      a: 'Ya. Kami menggunakan Row-Level Security (RLS) di PostgreSQL sehingga data antar koperasi terisolasi sempurna. Semua data dienkripsi, backup otomatis setiap hari, dan disimpan di server Indonesia. Audit trail mencatat setiap aksi sensitif.'
    },
    {
      q: 'Bagaimana jika koperasi saya sudah punya data lama?',
      a: 'Tim kami membantu migrasi data dari sistem lama Anda. Data historis dapat diimpor melalui CSV/Excel dan akan divalidasi sebelum masuk ke sistem. Proses migrasi biasanya selesai dalam 1-3 hari kerja.'
    },
    {
      q: 'Apakah bisa digunakan tanpa internet?',
      a: 'Ya! Modul POS dan kolektor mendukung mode offline-first. Transaksi tersimpan di perangkat dan otomatis sync saat koneksi kembali. Namun untuk PPOB dan beberapa fitur lain, koneksi internet diperlukan.'
    },
    {
      q: 'Berapa lama proses setup?',
      a: 'Setelah pembayaran dikonfirmasi, tenant Anda diprovisioning otomatis dalam waktu kurang dari 3 menit. Termasuk setup database, chart of account SAK EP, subdomain, dan TLS certificate.'
    },
    {
      q: 'Apakah harga bisa berubah setelah berlangganan?',
      a: 'Kami menerapkan kebijakan grandfather — harga Anda terkunci sesuai versi paket saat berlangganan. Perubahan harga hanya berlaku untuk pelanggan baru atau saat perpanjangan (tergantung kebijakan yang dipilih).'
    },
    {
      q: 'Apakah ada biaya tersembunyi?',
      a: 'Tidak. Harga yang tertera sudah termasuk hosting, update, backup, dan support. Biaya tambahan hanya untuk fee implementasi sekali bayar (sesuai paket) dan penggunaan PPOB (deposit saldo).'
    },
    {
      q: 'Bagaimana dengan laporan untuk RAT?',
      a: 'KoperasiOS menghasilkan laporan keuangan lengkap sesuai SAK EP: Neraca, Laba Rugi, Arus Kas, dan CALK. Perhitungan SHU otomatis sesuai AD/ART Anda. Semua siap untuk presentasi RAT.'
    },
    {
      q: 'Apakah anggota bisa akses dari HP?',
      a: 'Ya! Aplikasi anggota adalah Progressive Web App (PWA) yang bisa diakses dari browser HP tanpa perlu install dari Play Store. Anggota bisa cek saldo, riwayat transaksi, dan mengajukan pinjaman.'
    },
  ];

  return (
    <section id="faq" className="py-20 section-gradient">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Pertanyaan yang Sering Ditanyakan
          </h2>
          <p className="text-gray-600 text-lg">
            Belum menemukan jawaban? <a href="#kontak" className="text-primary-600 font-medium hover:underline">Hubungi kami</a>
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:border-primary-200">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                {openIndex === i ? (
                  <ChevronUp className="w-5 h-5 text-primary-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openIndex === i && (
                <div className="px-6 pb-6 text-gray-600 leading-relaxed animate-fade-in-up">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== DEMO SECTION ====================
function DemoSection() {
  return (
    <section id="demo" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 rounded-full px-4 py-2 text-sm font-medium mb-4">
            <Play className="w-4 h-4" />
            Lihat Langsung
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Jelajahi Dashboard Kami
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Lihat bagaimana KoperasiOS bekerja dari dua perspektif berbeda — pengurus koperasi dan admin platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Staff Dashboard Card */}
          <a href="/staff" className="group relative bg-gradient-to-br from-primary-50 to-white rounded-2xl p-8 border-2 border-primary-100 hover:border-primary-300 hover:shadow-xl transition-all duration-300">
            <div className="absolute top-4 right-4 bg-primary-100 text-primary-700 text-xs font-bold px-3 py-1 rounded-full">
              /staff
            </div>
            <div className="w-16 h-16 rounded-2xl bg-primary-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Building2 className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Dashboard Pengurus</h3>
            <p className="text-gray-600 text-sm mb-4">
              Lihat dari perspektif pengurus koperasi — kelola anggota, simpanan, pinjaman, PPOB, POS, dan laporan SAK EP.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle2 className="w-4 h-4 text-primary-500" />
                Ringkasan & statistik koperasi
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle2 className="w-4 h-4 text-primary-500" />
                Manajemen anggota & transaksi
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle2 className="w-4 h-4 text-primary-500" />
                PPOB & POS Retail
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle2 className="w-4 h-4 text-primary-500" />
                Laporan keuangan SAK EP
              </li>
            </ul>
            <div className="inline-flex items-center gap-2 text-primary-600 font-semibold group-hover:gap-3 transition-all">
              Buka Dashboard Staff
              <ArrowRight className="w-4 h-4" />
            </div>
          </a>

          {/* Admin Platform Card */}
          <a href="/admin" className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border-2 border-gray-700 hover:border-gray-500 hover:shadow-xl transition-all duration-300">
            <div className="absolute top-4 right-4 bg-gray-700 text-gray-300 text-xs font-bold px-3 py-1 rounded-full">
              /admin
            </div>
            <div className="w-16 h-16 rounded-2xl bg-gray-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Shield className="w-8 h-8 text-primary-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Admin Platform</h3>
            <p className="text-gray-400 text-sm mb-4">
              Lihat dari perspektif pemilik platform — kelola tenant, paket, billing, CMS, domain, dan audit log.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle2 className="w-4 h-4 text-primary-400" />
                Monitoring MRR & tenant
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle2 className="w-4 h-4 text-primary-400" />
                Plans & versioning
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle2 className="w-4 h-4 text-primary-400" />
                CMS landing page
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle2 className="w-4 h-4 text-primary-400" />
                Audit trail & system health
              </li>
            </ul>
            <div className="inline-flex items-center gap-2 text-primary-400 font-semibold group-hover:gap-3 transition-all">
              Buka Admin Platform
              <ArrowRight className="w-4 h-4" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

// ==================== CTA BAND ====================
function CTABand() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="hero-gradient rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
            <div className="absolute bottom-10 right-10 w-48 h-48 bg-accent-500/10 rounded-full blur-2xl"></div>
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Siap Digitalisasi Koperasi Anda?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              Bergabung dengan ratusan koperasi yang sudah mempercayakan operasional mereka pada KoperasiOS.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#harga" className="inline-flex items-center justify-center gap-2 bg-white text-primary-700 font-semibold px-8 py-4 rounded-xl hover:bg-gray-50 transition shadow-xl">
                Mulai Gratis 14 Hari
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#kontak" className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition">
                <HeadphonesIcon className="w-5 h-5" />
                Konsultasi Gratis
              </a>
            </div>
            <p className="text-white/60 text-sm mt-4">
              Tanpa kartu kredit • Setup &lt; 3 menit • Batal kapan saja
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== CONTACT ====================
function Contact() {
  return (
    <section id="kontak" className="py-20 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Hubungi Kami</h2>
            <p className="text-gray-600 mb-8">
              Tim kami siap membantu Anda memilih paket yang tepat dan mendampingi proses migrasi.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">WhatsApp</div>
                  <div className="text-gray-600">+62 812-xxxx-xxxx</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">Email</div>
                  <div className="text-gray-600">halo@koperasios.id</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">Jam Operasional</div>
                  <div className="text-gray-600">Senin - Jumat, 08:00 - 17:00 WIB</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <form className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition" placeholder="Nama lengkap" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Koperasi</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition" placeholder="Nama koperasi" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition" placeholder="email@koperasi.id" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">No. WhatsApp</label>
                <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition" placeholder="+62 8xx-xxxx-xxxx" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition resize-none" placeholder="Ceritakan kebutuhan koperasi Anda..."></textarea>
              </div>
              <button type="submit" className="w-full bg-primary-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-primary-700 transition shadow-lg shadow-primary-600/25">
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== FOOTER ====================
function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-lg">KoperasiOS</span>
                <span className="text-xs block -mt-1 text-gray-400">Vendor Cloud</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Platform SaaS multi-vendor untuk koperasi Indonesia. Dari simpan-pinjam hingga PPOB, semua dalam satu langganan.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Produk</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#fitur" className="hover:text-white transition">Fitur</a></li>
              <li><a href="#harga" className="hover:text-white transition">Harga</a></li>
              <li><a href="#modul" className="hover:text-white transition">Modul</a></li>
              <li><a href="#demo" className="hover:text-white transition">Demo</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Perusahaan</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">Tentang Kami</a></li>
              <li><a href="#" className="hover:text-white transition">Karir</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
              <li><a href="#kontak" className="hover:text-white transition">Kontak</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">Syarat & Ketentuan</a></li>
              <li><a href="#" className="hover:text-white transition">Kebijakan Privasi</a></li>
              <li><a href="#" className="hover:text-white transition">SLA</a></li>
              <li><a href="#" className="hover:text-white transition">Keamanan</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 KoperasiOS. Hak cipta dilindungi.
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Server className="w-4 h-4" />
              Server Indonesia
            </span>
            <span className="flex items-center gap-1">
              <Shield className="w-4 h-4" />
              SAK EP Compliant
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ==================== SCROLL TO TOP ====================
function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-primary-600 text-white rounded-full shadow-lg shadow-primary-600/30 flex items-center justify-center hover:bg-primary-700 transition"
    >
      <ChevronUp className="w-5 h-5" />
    </button>
  );
}

// ==================== MAIN LANDING PAGE ====================
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />
      <Hero />
      <Stats />
      <Problem />
      <FeatureGrid />
      <ModuleTabs />
      <UnitBisnis />
      <Pricing />
      <FeatureMatrix />
      <TechSection />
      <Testimonials />
      <TrustCompliance />
      <FAQ />
      <DemoSection />
      <CTABand />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  );
}
