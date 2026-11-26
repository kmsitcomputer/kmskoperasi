## §1. IDENTITAS PRODUK

**Nama:** KoperasiOS Vendor Cloud\
**Tagline:** Platform SaaS multi-vendor untuk koperasi Indonesia\
**Tanggal baseline:** 19 November 2026\
**Versi baseline:** 3.1 (locked)\
**Status:** seluruh keputusan di §2 mengikat; perubahan wajib lewat prosedur amendment.

Produk adalah **platform SaaS berlangganan**, bukan aplikasi jual lepas. Setiap koperasi menjadi tenant yang mendapatkan aplikasi, domain, branding, modul, kuota, dan katalog sendiri secara otomatis berdasarkan paket langganan.

---

## §2. KEPUTUSAN TERKUNCI (SUMBER KEBENARAN)

Agen **tidak boleh** mengubah atau mengabaikan keputusan berikut.

| ID       | Keputusan                                                                                  |
| -------- | ------------------------------------------------------------------------------------------ |
| **L-01** | Model SaaS berlangganan multi-vendor, fee implementasi sekali bayar                        |
| **L-02** | Opsi lisensi tahunan self-host hanya untuk enterprise                                      |
| **L-03** | Stack: Nuxt 4 + Go + PostgreSQL 16 + Redis 7, di VPS milik sendiri                         |
| **L-04** | Backend **modular monolith**, bukan microservices                                          |
| **L-05** | 3 aplikasi Nuxt: `landing` (SSR+cache), `staff` (SPA/PWA), `member` (PWA)                  |
| **L-06** | Semua browser memanggil **BFF Nitro same-origin**, cookie host-only                        |
| **L-07** | **Kernel ledger** dibangun lebih dulu sebelum modul finansial apa pun                      |
| **L-08** | Multi-tenant: **shared DB + Row-Level Security**                                           |
| **L-09** | Tenant = vendor dengan aplikasi, domain, branding, katalog sendiri                         |
| **L-10** | **Paket & harga tidak baku** — data dikelola owner platform                                |
| **L-11** | Katalog fitur terkunci di kode; mapping ke paket di database                               |
| **L-12** | Plan versioning + snapshot langganan; default kebijakan **grandfather**                    |
| **L-13** | **CMS landing page berbasis blok**, JSONB ter-schema, tanpa HTML bebas                     |
| **L-14** | Publikasi konten & harga: maker-checker + audit + rollback                                 |
| **L-15** | Checkout mengunci **snapshot harga**; nominal dihitung server                              |
| **L-16** | Wildcard TLS hanya untuk domain platform; tenant tidak wajib punya wildcard                |
| **L-17** | Custom domain wajib verifikasi DNS + approval admin platform                               |
| **L-18** | Caddy on-demand TLS dengan endpoint `ask` internal; domain tak dikenal ditolak             |
| **L-19** | Routing tenant: `/` anggota, `/staff` pengurus                                             |
| **L-20** | Admin platform full akses + 2FA + audit append-only + support mode                         |
| **L-21** | PPOB: **IAK** sebagai aggregator utama via API resmi                                       |
| **L-22** | Adapter PPOB multi-vendor; sekunder disiapkan failover                                     |
| **L-23** | **Offline-first untuk POS & kolektor**; PPOB online-required                               |
| **L-24** | AI: satu adapter OpenAI-compatible + registry auto-discovery                               |
| **L-25** | AI hanya menulis saran; manusia yang memposting; embedding **dipin**                       |
| **L-26** | **MinIO tidak dipasang** di MVP; local volume + Storage Port + restic → R2/B2              |
| **L-27** | Redis dipisah: core `noeviction`, cache `allkeys-lru`                                      |
| **L-28** | Error tracking SaaS, bukan self-host berat                                                 |
| **L-29** | Semua POST finansial wajib **Idempotency-Key**                                             |
| **L-30** | **OpenAPI 3.1 spec-first** sebagai sumber kontrak tunggal                                  |
| **L-31** | Deployment **Docker Compose terisolasi** di VPS                                            |
| **L-32** | Hanya Caddy publish port 80/443; layanan lain tanpa port publik                            |
| **L-33** | Image dibangun di CI, dipin ke **digest**, VPS hanya menarik                               |
| **L-34** | Isolasi antar-layanan = kontainer+jaringan; antar-tenant = RLS, bukan kontainer per tenant |

---

## §3. ARSITEKTUR UTAMA

```
text
```

`CADDY  ├─ TLS wildcard *.platform.id (DNS-01)  ├─ TLS on-demand custom domain (ask endpoint internal)  └─ rate limit edge      │      ├─ platform.id           → NUXT LANDING (SSR + cache)      ├─ admin.platform.id     → NUXT STAFF (mode platform admin)      ├─ api.platform.id       → GO API (publik + webhook)      └─ *.platform.id / custom → tenant              ├─ /         → NUXT MEMBER (PWA)              └─ /staff    → NUXT STAFF (SPA/PWA, POS & kolektor offline)                     │ same-origin /api/* via Nitro BFF                     ▼ GO API — modular monolith (Chi, OpenAPI spec-first)   RBAC → tenant resolver → RLS → LEDGER KERNEL → outbox                     │      ┌──────────────┼───────────────┬──────────────┐      ▼              ▼               ▼              ▼ PostgreSQL 16    Redis core      Redis cache    Local volume ledger + RLS     queue + sesi    allkeys-lru    dokumen/media                     │                     ▼ GO WORKER (Asynq, concurrency 6)   outbox · reminder · dunning · PPOB poll/refund · rekonsiliasi   DNS checker · CMS purge · report · AI jobs                     │      ┌──────────────┼───────────────┬──────────────┐      ▼              ▼               ▼              ▼ IAK PPOB         VA / QRIS       WhatsApp       AI API primer           payment hub     notifikasi     OpenAI-compatible`

### 3.1 Struktur repo

```
text
```

`├─ apps/ │  ├─ landing/          # Nuxt SSR + cache rute │  ├─ staff/            # Nuxt SPA/PWA (pengurus + POS + kolektor) │  ├─ member/           # Nuxt PWA (anggota) │  └─ bff/              # Nitro server (proxy same-origin) ├─ services/ │  ├─ api/              # Go HTTP (Chi) │  └─ worker/           # Go Asynq (image sama, perintah berbeda) ├─ internal/ │  ├─ platform/         # kernel teknis bersama (lihat §4) │  └─ modules/          # modul bisnis (lihat §5) ├─ api/openapi/ │  └─ openapi.yaml      # sumber kontrak tunggal (L-30) ├─ db/ │  ├─ migrations/       # goose, forward-only │  └─ seeds/ ├─ deploy/ │  ├─ docker-compose.yml │  ├─ Caddyfile │  ├─ postgres.conf │  ├─ redis-core.conf │  └─ redis-cache.conf ├─ scripts/ │  ├─ import-gate.sh    # gate impor dari code.qwen.ai │  └─ restore-drill.sh ├─ docs/ │  ├─ QWEN.md           # file ini │  ├─ baseline-v3.1.md │  └─ ADR/ └─ Makefile              # lint, test, gate, dev, mock`

---

## §4. PLATFORM KERNEL (shared, tidak boleh disentuh modul bisnis)

`internal/platform/` berisi:

| Paket         | Fungsi                                            |
| ------------- | ------------------------------------------------- |
| `config`      | konfigurasi terpusat, env-based                   |
| `db`          | pool pgx, migrasi, `SET LOCAL app.tenant_id`      |
| `redis`       | dua pool: core (noeviction) + cache (allkeys-lru) |
| `httpx`       | middleware, error envelope, CORS same-origin      |
| `ids`         | UUIDv7                                            |
| `money`       | `int64` rupiah, helper format                     |
| `decimal`     | `shopspring/decimal`, HALF-UP                     |
| `auth`        | sesi, refresh rotation, CSRF, 2FA                 |
| `tenant`      | resolver host→tenant, context                     |
| `rls`         | penegakan `tenant_id` di semua tx                 |
| `rbac`        | permission `<module>:<resource>:<action>`         |
| `entitlement` | baca plan_version + feature flag + kuota          |
| `outbox`      | event outbox, dipublish setelah commit            |
| `audit`       | append-only, pelaku + alasan                      |
| `storage`     | Storage Port (local volume sekarang)              |
| `idempotency` | simpan & cek `Idempotency-Key`                    |
| `errs`        | kode error standar (lihat §9)                     |

**Aturan keras untuk `platform/`:**

- Boleh dipakai semua modul.
- **Tidak boleh** meng-import modul bisnis.
- Perubahan butuh review Tech Lead + akuntan domain.

---

## §5. MODUL BISNIS & BATAS DEPENDENSI

### 5.1 Daftar modul

```
text
```

`internal/modules/ ├─ ledger/        # KERNEL: jurnal immutable, saldo, periode ├─ identity/      # user, sesi, 2FA, peran ├─ tenant/        # tenant, provisioning, kuota, branding ├─ plan/          # katalog fitur, paket, versi harga, kupon ├─ cms/           # halaman, versi, blok, media, SEO ├─ checkout/      # session, snapshot harga, payment ├─ billing/       # subscription, invoice, dunning ├─ domain/        # subdomain, custom domain, DNS, TLS ├─ membership/    # anggota, eKYC, kartu QR ├─ savings/       # produk simpanan, setor/tarik, hold ├─ lending/       # LOS, jadwal angsuran, kolektibilitas ├─ shu/           # alokasi AD/ART, distribusi ├─ rat/           # agenda, absensi, berita acara ├─ retail/        # POS, stok, pembelian, opname ├─ ppob/          # adapter IAK, state machine, deposit ├─ payment/       # VA/QRIS, webhook, rekonsiliasi ├─ market/        # katalog multi-vendor, etalase ├─ notify/        # WhatsApp, email, template ├─ report/        # SAK EP, CALK, ekspor └─ ai/            # registry model, bookkeeper, RAG`

### 5.2 Struktur wajib tiap modul

```
text
```

`modules/<nama>/ ├─ domain/     # entitas, value object, aturan, error sentinel ├─ app/        # usecase (orkestrasi) ├─ ports/      # interface yang boleh dipakai modul lain ├─ repo/       # akses DB (sqlc/pgx), privat ├─ http/       # handler tipis └─ events/     # event & consumer`

### 5.3 Aturan batas (ditegakkan oleh `depguard`)

1. Modul **tidak boleh** import `repo` atau `domain` internal modul lain.
2. Komunikasi hanya lewat **`ports/`** (interface) atau **outbox event**.
3. `ledger` adalah shared kernel; modul finansial bergantung pada `ledger.ports.Ledger`.
4. Tidak ada panggilan HTTP antar modul di dalam proses.
5. Transaksi DB tidak boleh melintasi batas modul kecuali lewat kernel ledger.
6. Efek samping lintas modul (notif, provisioning, purge cache) **async via outbox**.
7. Read model lintas modul hanya lewat view/report eksplisit.

### 5.4 Contoh port yang diizinkan

```
go
```

`// modules/ledger/ports/ledger.go type Ledger interface {     Post(ctx context.Context, tx pgx.Tx, e Entry) (uuid.UUID, error)     AssertPeriodOpen(ctx context.Context, tx pgx.Tx, date time.Time) error     AssertBalance(tx pgx.Tx, accountID uuid.UUID, min int64) error }  // modules/savings/ports/savings.go type Savings interface {     Hold(ctx, tx, accountID, amount) error     ReleaseHold(ctx, tx, accountID, amount) error     DebitHeld(ctx, tx, accountID, amount) error }  // modules/plan/ports/entitlement.go type Entitlement interface {     Check(ctx, tenantID, key) (bool, error)     Quota(ctx, tenantID, key) (int64, error)     PlanVersion(ctx, tenantID) (*PlanVersion, error) }`

`ppob` memakai `savings.Hold` dan `ledger.Post`, **bukan** menyentuh tabel simpanan/jurnal langsung.

---

## §6. ATURAN EMAS (WAJIB DITEGAKKAN)

1. Semua perubahan uang melewati **satu transaksi DB**: baris bisnis + jurnal + saldo + outbox.
2. Jurnal **immutable**; Σdebit = Σkredit dipaksakan **constraint trigger DEFERRABLE**.
3. `UNIQUE (tenant_id, source_type, source_id)` mencegah jurnal ganda.
4. Semua tabel bisnis punya `tenant_id NOT NULL` + RLS; request atur `SET LOCAL app.tenant_id`.
5. Panggilan HTTP ke vendor (IAK, gateway, AI) **di luar transaksi DB**.
6. Worker idempotent; event punya `event_id`; consumer mencatat `processed_events`.
7. Antar modul bicara lewat **port atau event**, bukan repo modul lain.
8. Domain tidak dikenal → **404**, tanpa fallback ke tenant lain.
9. Entitlement ditegakkan **di server**; UI hanya menampilkan.
10. AI tidak pernah menulis langsung ke ledger.
11. POST finansial wajib **`Idempotency-Key`**.
12. Uang = `int64` rupiah. **Dilarang `float64` untuk uang**.
13. Bunga pakai `shopspring/decimal`, HALF-UP, sisa pembulatan ke angsuran terakhir.
14. Migrasi yang sudah applied **dilarang diubah**.
15. OpenAPI adalah kontrak; jangan ubah tanpa persetujuan.

---

## §7. ALUR BISNIS UTAMA

### 7.1 Akuisisi: Landing → Checkout → Tenant

```
text
```

`Visitor → landing page (CMS blok)    → pilih paket → server hitung dari plan_version aktif    → snapshot di checkout_session (harga, pajak, diskon, setup fee)    → invoice pertama dibuat dengan nominal terkunci    → bayar via gateway (QRIS/VA/kartu)    → webhook validasi nominal cocok snapshot    → tenant PROVISIONING → pipeline 8 langkah:        1. tenant row + RLS        2. seed COA SAK EP + periode buku        3. seed peran & permission        4. seed produk simpanan/pinjaman        5. aktifkan feature flag sesuai paket        6. alokasi kuota & kredit AI        7. subdomain otomatis + TLS wildcard platform        8. invoice + sambutan WhatsApp    → tenant TRIAL → ACTIVE    → owner dapat akses dashboard`

### 7.2 Custom domain (butuh approval)

```
text
```

`Mitra ajukan domain → admin approve → sistem tampilkan instruksi DNS:   _koperasios-verify.<domain>  TXT   kosp-verify=<token>   <domain>                      CNAME connect.koperasios.id    atau A record ke IP VPS → worker DNS checker berkala → TXT + CNAME/A cocok → VERIFIED → Caddy on-demand TLS dengan ask endpoint → TLS_ISSUING → domain terdaftar di tenant_domains → ACTIVE → aplikasi tenant dapat diakses via domain tersebut`

**Aturan keras:** endpoint `ask` **tidak boleh** publik; hanya menerima domain yang ada di `tenant_domains` dengan status `VERIFIED`/`ACTIVE`.

### 7.3 Setoran simpanan

```
text
```

`HTTP handler (savings/http)   → savings/app.Deposit       → idempotency check       → tenant context (RLS)       → savings/repo.LockAccount [FOR UPDATE]       → ledger.AssertPeriodOpen       → savings/repo.InsertTxn       → ledger.Post [Dr Kas / Cr Simpanan]       → savings/repo.AddBalance       → outbox.Emit savings.deposit.created.v1   → COMMIT (satu tx)       → worker async: notif WhatsApp + struk PDF`

### 7.4 PPOB dengan potong simpanan

```
text
```

`ppob/app.Execute   → entitlement.Check("module.ppob")   → savings.Hold + ppob deposit hold [tx 1]   → insert ppob_transaction PENDING [tx 1]   → COMMIT   → HTTP ke IAK [DI LUAR TX]   → callback/poll → ppob/app.Finalize       → savings.DebitHeld / ReleaseHold       → ledger.Post [Dr Simpanan / Cr Deposito PPOB + Cr Pendapatan Admin]       → outbox.Emit ppob.transaction.finalized.v1   → COMMIT`

State machine: `PENDING → QUERYING → SUCCESS | FAILED | MANUAL_REVIEW`. 120s timeout → QUERYING. 24 jam belum final → MANUAL_REVIEW.

### 7.5 POS offline (kolektor sama polanya)

```
text
```

`Kasir transaksi tanpa sinyal   → Dexie outbox lokal   → saat online: batch sync ke server   → server authoritative, idempotency check   → konflik → antrean exception supervisor   → resolusi manual: pilih server-side atau client-side`

**Aturan:** PPOB **tidak pernah offline-required**. Hanya POS & kolektor.

### 7.6 AI Bookkeeper

```
text
```

`Foto/suara/teks → OCR/STT lokal (concurrency 1)   → LLM dengan JSON schema + validasi Go   → confidence <75% → wajib tinjau manual   → akun valid, periode terbuka, debit=kredit, nominal wajar, tidak duplikat   → draft masuk AI Inbox   → manusia approve → ledger.Post`

**Aturan keras:** AI **tidak pernah auto-post**.

### 7.7 Checkout & versi paket

```
text
```

`checkout_session menyimpan snapshot:   plan_version_id, harga, pajak, diskon, setup fee, total Masa berlaku: 60 menit Webhook validasi:   - nominal cocok snapshot → lanjut provisioning   - nominal tidak cocok → PAYMENT_MISMATCH, tahan, audit, admin review`

**Aturan:** harga tidak boleh datang dari client.

---

## §8. KONTRAK ENGINEERING

### 8.1 API

- **OpenAPI 3.1**, spec-first → generate server (oapi-codegen/Chi) + client (openapi-fetch).
- Header wajib: `X-Tenant-ID`, `X-CSRF-Token`, `Idempotency-Key` (POST finansial).
- Sukses: `{ data, meta }`. Gagal: `{ error: { code, message, details, request_id } }`.
- Pagination: cursor-based.
- Webhook: HMAC + timestamp tolerance + dedup `event_id`.

### 8.2 Kode error standar

```
text
```

`VALIDATION_FAILED(400)      UNAUTHORIZED(401)         FORBIDDEN(403) NOT_FOUND(404)              CONFLICT(409)             IDEMPOTENCY_REPLAY(409) LOAN_STATE_INVALID(409)     INSUFFICIENT_BALANCE(422) PERIOD_CLOSED(422) PPOB_DEPOSIT_INSUFFICIENT(422)  QUOTA_EXCEEDED(422) FEATURE_NOT_ENTITLED(402)   TENANT_SUSPENDED(402) PAYMENT_MISMATCH(409)       DOMAIN_NOT_VERIFIED(409) RATE_LIMITED(429)           INTERNAL(500)`

### 8.3 Database

- ID: **UUIDv7**.
- Uang: `BIGINT` rupiah (jangan float).
- Bunga: `shopspring/decimal`, HALF-UP.
- Migrasi: **goose**, forward-only, expand→migrate→contract.
- Naming: `snake_case`, tabel plural, prefix `idx_`, `uq_`, `ck_`, `trg_`.
- Waktu: `TIMESTAMPTZ` UTC.
- Ledger: append-only, tanpa UPDATE/DELETE.
- Audit: append-only, pelaku + alasan untuk aksi sensitif.

### 8.4 Event

Format: `<module>.<entity>.<action>.v1`

Event inti:

```
text
```

`tenant.provisioned.v1         subscription.activated.v1 checkout.session.paid.v1      cms.page.published.v1 plan.version.published.v1     domain.activated.v1 savings.deposit.created.v1    lending.loan.disbursed.v1 ppob.transaction.finalized.v1 billing.invoice.paid.v1`

### 8.5 RBAC

Format: `<module>:<resource>:<action>`

Peran tenant: OWNER, ADMIN, TELLER, KASIR, KOLEKTOR, AKUNTAN, PENGAWAS, ANGGOTA.

Peran platform: OWNER_PLATFORM, ADMIN_OPERASIONAL, EDITOR_KONTEN, FINANCE, SUPPORT, AUDITOR.

**Maker-checker wajib** untuk: publikasi harga, pengurangan fitur paket, arsip paket berpengguna aktif, migrasi paksa pelanggan, override harga tenant, refund, suspend tenant, force verify domain, tutup buku, transaksi di atas ambang.

### 8.6 Definition of Done

1. Kode sesuai kontrak OpenAPI.
2. Migrasi aman dan backward-compatible.
3. Unit test domain lulus.
4. Integration test dengan PostgreSQL/Redis asli lulus (testcontainers).
5. Audit log tersedia.
6. Error code konsisten.
7. Idempotency diuji.
8. Dokumentasi alur diperbarui.
9. Tidak ada kebocoran lintas tenant (uji isolasi lulus).
10. Acceptance criteria tugas terpenuhi.

---

## §9. PAKET & ENTITLEMENT (DATA, BUKAN KODE)

### 9.1 Struktur

```
text
```

`plans → plan_versions → subscriptions.plan_version_id (snapshot)`

### 9.2 Katalog fitur (kunci di kode, tidak boleh diedit admin)

```
text
```

`module.membership        module.savings            module.loan module.ledger            module.shu_rat            module.ppob module.pos               module.marketplace        module.ai module.offline           module.api domain.custom branding.logo            branding.full             branding.pwa support.priority`

Admin hanya memilih aktif/nonaktif dan batas nilai per paket. Penambahan fitur baru = rilis kode + ADR.

### 9.3 Kebijakan perubahan harga

| Kebijakan               | Perilaku                                  |
| ----------------------- | ----------------------------------------- |
| `grandfather` (default) | pelanggan lama terkunci pada versi lama   |
| `next_renewal`          | versi baru berlaku saat perpanjangan      |
| `immediate`             | berlaku segera, wajib notifikasi + alasan |
| `opt_in`                | pelanggan memilih sendiri                 |

**Pratinjau dampak wajib** sebelum publikasi: jumlah tenant terdampak, perubahan MRR, fitur yang hilang.

### 9.4 Aturan paket

- Paket berpengguna aktif **dilarang dihapus**, hanya diarsipkan.
- Override harga per tenant butuh alasan + persetujuan.
- Paket privat: tidak tampil di landing, hanya lewat tautan khusus.
- Visibilitas: `public` | `private` | `archived`.

---

## §10. CMS LANDING PAGE

### 10.1 Prinsip

- Konten = JSONB tervalidasi schema, **bukan HTML bebas**.
- Tiap jenis blok punya schema Zod/JSON Schema di kode.
- Renderer memetakan `block.type` → komponen Vue.
- Blok baru butuh developer; isi dan susunan tidak.
- Tiap perubahan = versi baru, bukan menimpa versi terpublikasi.

### 10.2 Blok inti

`hero`, `stats`, `problem`, `feature_grid`, `module_tabs`, `unit_business`, `demo`, `pricing_table`, `feature_matrix`, `testimonial`, `faq`, `cta_band`, `trust_compliance`, `contact`, `rich_text`, `legal`, `announcement_bar`, `logo_strip`.

### 10.3 Blok khusus

- **`pricing_table`** membaca paket aktif dari DB, tidak menyimpan harga sendiri.
- **`feature_matrix`** otomatis dari entitlement paket.

### 10.4 Status versi halaman

```
text
```

`DRAFT → IN_REVIEW → SCHEDULED → PUBLISHED → ARCHIVED`

### 10.5 Aturan

- Halaman terakhir yang terpublikasi **tidak boleh dihapus**.
- Preview butuh token.
- Publikasi memicu purge cache.
- Rollback tersedia untuk semua versi.
- Alt text gambar wajib sebelum publish.

---

## §11. DOMAIN & PROVISIONING

### 11.1 Status domain

```
text
```

`NONE → REQUESTED → ADMIN_REVIEW → DNS_PENDING → VERIFIED → TLS_ISSUING → ACTIVE → FAILED / DISABLED`

### 11.2 Status tenant

```
text
```

`PENDING_PAYMENT → PROVISIONING → TRIAL → ACTIVE → GRACE(7 hari) → SUSPENDED(read-only 14 hari) → CHURNED(export 90 hari → purge)`

### 11.3 Pipeline provisioning (8 langkah)

1. Tenant row + RLS
2. Seed COA SAK EP + periode buku
3. Seed peran & permission
4. Seed produk simpanan/pinjaman
5. Aktifkan feature flag sesuai paket
6. Alokasi kuota & kredit AI
7. Subdomain + TLS wildcard platform
8. Invoice + sambutan WhatsApp

**Target:** tenant baru siap < 3 menit.

### 11.4 Gerbang rilis domain

- Custom domain hanya untuk paket ber-entitlement.
- TXT/CNAME terverifikasi.
- TLS hanya untuk domain sah.
- Domain tak dikenal ditolak, tanpa fallback.
- Endpoint `ask` hanya untuk domain terdaftar.

---

## §12. LARANGAN KERAS

Agen **tidak boleh**:

1. Menulis langsung ke `journal_entries` / `journal_lines` / `account_balances`.
2. Memakai `float64` / `float32` untuk jumlah uang.
3. Menambah `ports:` pada layanan selain Caddy di Compose.
4. Memakai tag image `latest`.
5. Mengakses database produksi atau secret asli.
6. Mengarang endpoint/signature IAK, gateway, WhatsApp, AI.
7. Menulis HTML bebas ke konten CMS.
8. Melemahkan atau menghapus test agar build lulus.
9. Mengubah migrasi yang sudah applied.
10. Menonaktifkan RLS, idempotency, atau constraint untuk alasan apa pun.
11. Melakukan panggilan HTTP vendor di dalam transaksi DB.
12. Mount `docker.sock` ke layanan aplikasi.
13. Membuat transaksi DB lintas modul tanpa lewat kernel ledger.
14. Mengganti embedding model tanpa prosedur re-embed resmi.
15. Mengirim data PII (NIK, nomor HP, rekening) ke API eksternal tanpa redaksi.
16. Re-arsitektur tanpa ADR amendment.

---

## §13. TEMPLATE PROMPT UNTUK CODE.QWEN.AI

### 13.1 Prompt task standar

```
text
```

`Peran: penulis kode. Bukan arsitek.  Konteks terlampir: - docs/QWEN.md (wajib dipatuhi) - docs/baseline-v3.1.md - api/openapi/openapi.yaml (operationId terkait) - skema tabel terkait - golden module: internal/modules/savings (pola wajib) - versi dependensi dari go.mod / package.json  Tiket: <ID> — <judul> Modul: <nama modul> Lingkup path yang boleh disentuh: - internal/modules/<modul>/... - api/openapi/openapi.yaml (hanya operasi terkait) - db/migrations/<timestamp>_... (migrasi baru, bukan yang applied)  Acceptance criteria: 1. <terukur 1> 2. <terukur 2> 3. ...  Acceptance test yang sudah ada: - <daftar test>  Larangan (rincian dari §12 QWEN.md): - jangan import repo/domain internal modul lain - jangan lemahkan/hapus test - jangan pakai float untuk uang - jangan sentuh migrasi applied - jangan mengarang API vendor  Output wajib: 1) daftar file lengkap dengan isi penuh 2) versi dependensi yang dipakai 3) asumsi yang diambil (daftar eksplisit) 4) TODO / yang belum dikerjakan 5) cara menjalankan test 6) pernyataan: tidak menyentuh modul di luar lingkup tiket`

### 13.2 Prompt audit (agen lokal di VS Code)

```
text
```

`Peran: auditor & perbaikan. Jangan menambah fitur. Jangan re-arsitektur.  Baca: - docs/QWEN.md - docs/baseline-v3.1.md - api/openapi/openapi.yaml - golden module: internal/modules/savings - tiket & acceptance test  Tahap 1 (baca saja, jangan edit): - daftar pelanggaran aturan §6 (aturan emas) - celah invariant (ledger, RLS, idempotency, uang) - test yang kurang atau lemah - risiko konkurensi Output: laporan, tanpa edit.  Tahap 2 (setelah disetujui manusia): - perbaiki hanya temuan yang disetujui - tambah test yang hilang - jalankan: make gate - jangan melemahkan test agar lulus - bila butuh perubahan struktur: usulkan ADR, berhenti.`

---

## §14. URUTAN IMPLEMENTASI YANG DIKUNCI

Jangan dibalik:

1. **Kernel ledger** sebelum modul finansial apa pun.
2. **OpenAPI** sebelum frontend.
3. **Katalog fitur + entitlement** sebelum checkout.
4. **Versioning + snapshot** sebelum harga dapat diubah bebas.
5. **Staging + backup + restore drill** sebelum pilot.
6. **BFF same-origin** sebelum custom domain.
7. **Wildcard platform** sebelum onboarding massal.
8. **Sandbox IAK lulus** sebelum PPOB produksi.
9. **Ledger stabil** sebelum AI Bookkeeper.
10. **Data historis cukup** sebelum ML produksi.

---

## §15. GERBANG TERIMA PER FASE

| Fase | Gerbang                                                                                                            |
| ---- | ------------------------------------------------------------------------------------------------------------------ |
| R0   | property test ledger 1000 tx · isolasi tenant lulus · deploy idempotent · restore RPO≤5m/RTO≤1j · k6 p95 write <1s |
| R1   | 5 pilot tutup buku · Neraca balance · PHU SAK EP · Σangsuran = pokok+bunga · SHU cocok manual                      |
| R2   | paket baru dibuat owner · versioning + snapshot · grandfather terbukti · webhook menolak nominal tidak cocok       |
| R3   | admin susun halaman tanpa developer · preview/diff/rollback · jadwal tayang · purge cache · sitemap                |
| R4   | provisioning <3 menit · paket merambat · subdomain wildcard · tanpa kebocoran lintas tenant · audit                |
| R5   | custom domain hanya paket ber-entitlement · TXT/CNAME · TLS hanya domain sah                                       |
| R6   | sandbox IAK 200 tx sukses ≥98% · nol dobel charge · recon H+1 Rp0 · POS sync tanpa duplikat                        |
| R7   | acceptance saran jurnal >80% · tanpa auto-post · PII lulus uji kebocoran · embedding dipin                         |

---

## §16. ARTEFAK YANG HARUS ADA

Agen boleh bekerja **hanya setelah** artefak berikut ada:

| Prioritas | Artefak                                                                                             |
| --------- | --------------------------------------------------------------------------------------------------- |
| 1         | `feature_catalog` + seed                                                                            |
| 2         | Skema DB: `plans`, `plan_versions`, `subscriptions`, `checkout_sessions`, `cms_*`, `tenant_domains` |
| 3         | `openapi.yaml` v0 (auth, tenant, plans, checkout, ledger, cms)                                      |
| 4         | Kernel ledger + constraint trigger + property test                                                  |
| 5         | Paket deploy VPS (compose, Caddyfile, pg/redis conf)                                                |
| 6         | Skrip backup/restore + runbook                                                                      |
| 7         | Skrip k6 baseline                                                                                   |
| 8         | Backlog Sprint 1–2                                                                                  |

---

## §17. METRIK & ATURAN BERHENTI

| Metrik                                           | Ambang sehat |
| ------------------------------------------------ | ------------ |
| Draf web lulus import-gate tanpa perbaikan besar | >60%         |
| Defect finansial lolos ke staging                | **0**        |
| Waktu review per tiket                           | <45 menit    |
| Cakupan test domain                              | ≥80%         |
| Pelanggaran batas modul                          | 0            |

**Aturan berhenti:** bila satu defect finansial lolos, hentikan penambahan fitur sampai invariant dan gerbang diperbaiki.

---

## §18. REFERENSI ARTEFAK

Saat bekerja, agen wajib merujuk ke:

| Kebutuhan          | Lokasi                                          |
| ------------------ | ----------------------------------------------- |
| Keputusan terkunci | `docs/baseline-v3.1.md`                         |
| Kontrak API        | `api/openapi/openapi.yaml`                      |
| Skema DB           | `db/migrations/`                                |
| Pola modul         | `internal/modules/savings/` (golden module)     |
| Versi dependensi   | `go.mod`, `package.json`, `pnpm-lock.yaml`      |
| Aturan lint        | `.golangci.yml`, `depguard.yaml`                |
| Deploy             | `deploy/docker-compose.yml`, `deploy/Caddyfile` |
