import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding multi-tenant RBAC database...');

  // Clean existing data in reverse dependency order
  await prisma.auditLog.deleteMany();
  await prisma.pembayaranIuran.deleteMany();
  await prisma.transaction.deleteMany();
  await prisma.proyekKegiatan.deleteMany();
  await prisma.kasAccount.deleteMany();
  await prisma.iuranBulanan.deleteMany();
  await prisma.jenisIuran.deleteMany();
  await prisma.warga.deleteMany();
  await prisma.user.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.tenant.deleteMany();

  // 1. Create Tenant (SaaS Organization)
  const tenant = await prisma.tenant.create({
    data: {
      name: 'Desa Sukamaju (RT 03 / RW 04)',
      code: 'DS-SUKAMAJU',
      address: 'Kecamatan Caringin, Bogor',
      waReceiptTemplate: [
        `🧾 *KUITANSI PEMBAYARAN IURAN*`,
        `━━━━━━━━━━━━━━━━━━━━━`,
        `👤 *Nama Warga  :* {nama}`,
        `🏠 *No. Rumah   :* {houseNumber}`,
        `📅 *Periode     :* {periode}`,
        `━━━━━━━━━━━━━━━━━━━━━`,
        `📋 *Jenis Iuran :* {jenisIuran}`,
        `💰 *Jumlah Bayar:* {jumlah}`,
        `📆 *Tgl Bayar   :* {tglBayar}`,
        `━━━━━━━━━━━━━━━━━━━━━`,
        `✅ _Pembayaran ini sah dan telah dicatat dalam sistem keuangan RT/RW._`,
        `_Terima kasih atas partisipasi Bapak/Ibu._ 🙏`
      ].join('\n'),
      pdfHeaderTemplate: 'Desa Sukamaju (RT 03 / RW 04)\nKecamatan Caringin, Bogor',
    },
  });
  console.log('Tenant created:', tenant.name);

  // 2. Create Roles
  const roleSuperAdmin = await prisma.role.create({
    data: { name: 'SUPER_ADMIN', description: 'Super Administrator dengan akses penuh lintas tenant' },
  });
  const roleBendahara = await prisma.role.create({
    data: { name: 'BENDAHARA', description: 'Hak akses penuh mengelola keuangan dan data warga' },
  });
  const roleRT = await prisma.role.create({
    data: { name: 'KETUA_RT', description: 'Hak akses peninjauan data kas dan warga' },
  });
  const roleWarga = await prisma.role.create({
    data: { name: 'WARGA', description: 'Hak akses publik melihat laporan kas' },
  });
  const roleSekretaris = await prisma.role.create({
    data: { name: 'SEKRETARIS_RT', description: 'Membantu Bendahara mengelola administrasi surat' },
  });
  const roleRW = await prisma.role.create({
    data: { name: 'KETUA_RW', description: 'Hak akses peninjauan laporan kas tingkat RW' },
  });
  console.log('Roles created.');

  // 3. Create Permissions
  // All RBAC permissions from apps/web/src/modules/*/services/rbac.ts
  const permissions = [
  // Dashboard (non-admin / warga only)
    { name: 'dashboard.view', description: 'Melihat halaman dashboard (khusus warga)' },
    { name: 'reports.view', description: 'Melihat halaman laporan' },
    { name: 'report:export', description: 'Mengunduh laporan PDF/Excel' },

    // Overview (admin-level roles only)
    { name: 'overview.view', description: 'Melihat halaman overview ringkasan keuangan (admin)' },

    // Transactions
    { name: 'transactions.read', description: 'Melihat riwayat transaksi' },
    { name: 'transactions.create', description: 'Membuat transaksi baru' },
    { name: 'transactions.update', description: 'Mengubah data transaksi' },
    { name: 'transactions.delete', description: 'Menghapus transaksi' },

    // Kas (Cash Accounts)
    { name: 'kas.read', description: 'Melihat data akun kas' },
    { name: 'kas.create', description: 'Membuat akun kas baru' },
    { name: 'kas.update', description: 'Mengubah data akun kas' },
    { name: 'kas.delete', description: 'Menghapus akun kas' },

    // Warga (Residents)
    { name: 'warga.read', description: 'Melihat data warga' },
    { name: 'warga.create', description: 'Menambahkan data warga baru' },
    { name: 'warga.update', description: 'Mengubah data warga' },
    { name: 'warga.delete', description: 'Menghapus data warga' },

    // Iuran (Fees/Dues)
    { name: 'iuran.read', description: 'Melihat data iuran' },
    { name: 'iuran.create', description: 'Membuat jenis iuran baru' },
    { name: 'iuran.update', description: 'Mengubah data iuran' },
    { name: 'iuran.delete', description: 'Menghapus data iuran' },

    // Rekap Iuran
    { name: 'rekap-iuran.read', description: 'Melihat rekapitulasi iuran' },
    { name: 'rekap-iuran.create', description: 'Membuat rekap iuran' },
    { name: 'rekap-iuran.update', description: 'Mengubah rekap iuran' },
    { name: 'rekap-iuran.delete', description: 'Menghapus rekap iuran' },

    // Kuitansi (Receipts)
    { name: 'kuitansi.read', description: 'Melihat kuitansi' },
    { name: 'kuitansi.create', description: 'Membuat kuitansi baru' },
    { name: 'kuitansi.update', description: 'Mengubah kuitansi' },
    { name: 'kuitansi.delete', description: 'Menghapus kuitansi' },

    // Projek (Projects)
    { name: 'projek.read', description: 'Melihat data proyek kegiatan' },
    { name: 'projek.create', description: 'Membuat proyek kegiatan baru' },
    { name: 'projek.update', description: 'Mengubah data proyek kegiatan' },
    { name: 'projek.delete', description: 'Menghapus proyek kegiatan' },

    // Log Audit
    { name: 'log-audit.read', description: 'Melihat log audit' },
    { name: 'log-audit.create', description: 'Membuat log audit' },
    { name: 'log-audit.update', description: 'Mengubah log audit' },
    { name: 'log-audit.delete', description: 'Menghapus log audit' },

    // Notification
    { name: 'notification.read', description: 'Melihat notifikasi' },
    { name: 'notification.update', description: 'Mengubah status notifikasi' },

    // Profile
    { name: 'profile.read', description: 'Melihat profil pengguna' },
    { name: 'profile.create', description: 'Membuat profil pengguna' },
    { name: 'profile.update', description: 'Mengubah profil pengguna' },
    { name: 'profile.delete', description: 'Menghapus profil pengguna' },

    // Settings
    { name: 'settings.profile.read', description: 'Melihat pengaturan profil' },
    { name: 'settings.profile.update', description: 'Mengubah pengaturan profil' },
    { name: 'settings.password.update', description: 'Mengubah kata sandi' },
    { name: 'settings.email.update', description: 'Mengubah alamat email' },
    { name: 'settings.account.deactivate', description: 'Menonaktifkan akun' },
    { name: 'settings.site.update', description: 'Mengubah pengaturan situs (tema, bahasa, timezone)' },

    // Admin: Roles/RBAC Management
    { name: 'admin:rbac', description: 'Mengelola role dan permission (RBAC)' },

    // Admin: Tenant Management
    { name: 'admin:tenants', description: 'Mengelola data tenant' },

    // Admin: User Management
    { name: 'admin:users', description: 'Mengelola data pengguna' },
  ];

  const createdPermissions: Record<string, { id: string; name: string }> = {};
  for (const perm of permissions) {
    const p = await prisma.permission.create({ data: perm });
    createdPermissions[p.name] = p;
  }
  console.log(`Permissions created: ${Object.keys(createdPermissions).length} total.`);

  // 4. Map Permissions to Roles
  // Helper to assign permissions to a role by name
  const assignPermissions = async (roleId: string, permNames: string[]) => {
    for (const name of permNames) {
      const perm = createdPermissions[name];
      if (perm) {
        await prisma.rolePermission.create({
          data: { roleId, permissionId: perm.id },
        });
      }
    }
  };

  // All permission names for convenience
  const allPermNames = Object.keys(createdPermissions);

  // SUPER_ADMIN: gets ALL permissions
  await assignPermissions(roleSuperAdmin.id, allPermNames);

  // BENDAHARA: full access to finance, warga, iuran, projek, kas, kuitansi, rekap, + self-service
  // Gets overview.view (admin page) but NOT dashboard.view (warga-only page)
  await assignPermissions(roleBendahara.id, [
    'overview.view', 'reports.view', 'report:export',
    'transactions.read', 'transactions.create', 'transactions.update', 'transactions.delete',
    'kas.read', 'kas.create', 'kas.update', 'kas.delete',
    'warga.read', 'warga.create', 'warga.update', 'warga.delete',
    'iuran.read', 'iuran.create', 'iuran.update', 'iuran.delete',
    'rekap-iuran.read', 'rekap-iuran.create', 'rekap-iuran.update', 'rekap-iuran.delete',
    'kuitansi.read', 'kuitansi.create', 'kuitansi.update', 'kuitansi.delete',
    'projek.read', 'projek.create', 'projek.update', 'projek.delete',
    'log-audit.read',
    'notification.read', 'notification.update',
    'profile.read', 'profile.update',
    'settings.profile.read', 'settings.profile.update',
    'settings.password.update', 'settings.email.update',
    'settings.site.update', 'settings.account.deactivate',
  ]);

  // KETUA_RT: read-only access + report export
  // Gets overview.view (admin page) but NOT dashboard.view (warga-only page)
  await assignPermissions(roleRT.id, [
    'overview.view', 'reports.view', 'report:export',
    'transactions.read',
    'kas.read',
    'warga.read',
    'iuran.read',
    'rekap-iuran.read',
    'kuitansi.read',
    'projek.read',
    'log-audit.read',
    'notification.read', 'notification.update',
    'profile.read', 'profile.update',
    'settings.profile.read', 'settings.profile.update',
    'settings.password.update', 'settings.email.update',
    'settings.site.update', 'settings.account.deactivate',
  ]);

  // SEKRETARIS_RT: read + limited write (warga, iuran, kuitansi)
  // Gets overview.view (admin page) but NOT dashboard.view (warga-only page)
  await assignPermissions(roleSekretaris.id, [
    'overview.view', 'reports.view', 'report:export',
    'transactions.read',
    'kas.read',
    'warga.read', 'warga.create', 'warga.update',
    'iuran.read', 'iuran.create', 'iuran.update',
    'rekap-iuran.read', 'rekap-iuran.create', 'rekap-iuran.update',
    'kuitansi.read', 'kuitansi.create', 'kuitansi.update',
    'projek.read',
    'log-audit.read',
    'notification.read', 'notification.update',
    'profile.read', 'profile.update',
    'settings.profile.read', 'settings.profile.update',
    'settings.password.update', 'settings.email.update',
    'settings.site.update', 'settings.account.deactivate',
  ]);

  // KETUA_RW: read-only + report export (higher-level oversight)
  // Gets overview.view (admin page) but NOT dashboard.view (warga-only page)
  await assignPermissions(roleRW.id, [
    'overview.view', 'reports.view', 'report:export',
    'transactions.read',
    'kas.read',
    'warga.read',
    'iuran.read',
    'rekap-iuran.read',
    'kuitansi.read',
    'projek.read',
    'log-audit.read',
    'notification.read', 'notification.update',
    'profile.read', 'profile.update',
    'settings.profile.read', 'settings.profile.update',
    'settings.password.update', 'settings.email.update',
    'settings.site.update', 'settings.account.deactivate',
  ]);

  // WARGA: minimal self-service access
  // Gets dashboard.view (warga-only page) but NOT overview.view (admin page)
  await assignPermissions(roleWarga.id, [
    'dashboard.view', 'reports.view',
    'transactions.read',
    'iuran.read',
    'rekap-iuran.read',
    'kuitansi.read',
    'notification.read', 'notification.update',
    'profile.read', 'profile.update',
    'settings.profile.read', 'settings.profile.update',
    'settings.password.update', 'settings.email.update',
    'settings.site.update', 'settings.account.deactivate',
  ]);

  console.log('RolePermissions mapped.');

  // 5. Create Users
  const hashedSuperPassword = await bcrypt.hash('superadmin123', 10);
  await prisma.user.create({
    data: {
      email: 'superadmin@kaskita.com',
      password: hashedSuperPassword,
      name: 'Super Admin',
      roleId: roleSuperAdmin.id,
      tenantId: tenant.id,
    },
  });

  const hashedPassword = await bcrypt.hash('bendahara123', 10);
  const bendahara = await prisma.user.create({
    data: {
      email: 'bendahara@kaskita.com',
      password: hashedPassword,
      name: 'Budi (Bendahara)',
      roleId: roleBendahara.id,
      tenantId: tenant.id,
    },
  });

  const hashedRtPassword = await bcrypt.hash('rt123', 10);
  await prisma.user.create({
    data: {
      email: 'rt@kaskita.com',
      password: hashedRtPassword,
      name: 'Pak RT Joko',
      roleId: roleRT.id,
      tenantId: tenant.id,
    },
  });

  const hashedSekPassword = await bcrypt.hash('sekretaris123', 10);
  await prisma.user.create({
    data: {
      email: 'sekretaris@kaskita.com',
      password: hashedSekPassword,
      name: 'Santi (Sekretaris)',
      roleId: roleSekretaris.id,
      tenantId: tenant.id,
    },
  });

  const hashedRwPassword = await bcrypt.hash('rw123', 10);
  await prisma.user.create({
    data: {
      email: 'rw@kaskita.com',
      password: hashedRwPassword,
      name: 'Pak RW Bambang',
      roleId: roleRW.id,
      tenantId: tenant.id,
    },
  });

  const hashedWargaPassword = await bcrypt.hash('warga123', 10);
  await prisma.user.create({
    data: {
      email: 'warga@kaskita.com',
      password: hashedWargaPassword,
      name: 'Rian Warga',
      roleId: roleWarga.id,
      tenantId: tenant.id,
    },
  });
  console.log('Users created.');

  // 6. Create Kas Account
  const kasAccount = await prisma.kasAccount.create({
    data: {
      name: 'Kas Tunai Bendahara',
      balance: 5100000,
      tenantId: tenant.id,
    },
  });
  console.log('Kas Account created.');

  // 7. Create Warga (Residents)
  const warga1 = await prisma.warga.create({
    data: { name: 'Budi Santoso', houseNumber: 'A-12', status: 'sudah_bayar', tenantId: tenant.id },
  });
  const warga2 = await prisma.warga.create({
    data: { name: 'Siti Aminah', houseNumber: 'A-14', status: 'sudah_bayar', tenantId: tenant.id },
  });
  const warga3 = await prisma.warga.create({
    data: { name: 'Joko Widodo', houseNumber: 'B-01', status: 'belum_bayar', tenantId: tenant.id },
  });
  const warga4 = await prisma.warga.create({
    data: { name: 'Dewi Lestari', houseNumber: 'B-02', status: 'menunggak', tenantId: tenant.id },
  });
  const warga5 = await prisma.warga.create({
    data: { name: 'Rian Hidayat', houseNumber: 'C-05', status: 'sudah_bayar', tenantId: tenant.id },
  });
  console.log('Warga records created.');

  // 8. Create Transactions
  await prisma.transaction.createMany({
    data: [
      {
        type: 'pemasukan',
        title: 'Iuran Sampah & Keamanan Blok A',
        amount: 1500000,
        category: 'Iuran Warga',
        date: '2026-05-24',
        kasAccountId: kasAccount.id,
        createdById: bendahara.id,
        tenantId: tenant.id,
      },
      {
        type: 'pengeluaran',
        title: 'Perbaikan Lampu Jalan RT 03',
        amount: 350000,
        category: 'Fasilitas Umum',
        date: '2026-05-22',
        kasAccountId: kasAccount.id,
        createdById: bendahara.id,
        tenantId: tenant.id,
      },
      {
        type: 'pemasukan',
        title: 'Sumbangan Donatur Pembangunan Gapura',
        amount: 5000000,
        category: 'Donasi',
        date: '2026-05-20',
        kasAccountId: kasAccount.id,
        createdById: bendahara.id,
        tenantId: tenant.id,
      },
      {
        type: 'pengeluaran',
        title: 'Gaji Petugas Kebersihan & Keamanan',
        amount: 1200000,
        category: 'Operasional',
        date: '2026-05-18',
        kasAccountId: kasAccount.id,
        createdById: bendahara.id,
        tenantId: tenant.id,
      },
      {
        type: 'pemasukan',
        title: 'Sewa Aula untuk Rapat Warga',
        amount: 500000,
        category: 'Penyewaan',
        date: '2026-05-15',
        kasAccountId: kasAccount.id,
        createdById: bendahara.id,
        tenantId: tenant.id,
      },
    ],
  });

  console.log('Transactions created.');
  console.log('Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
