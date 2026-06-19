const DEFAULT_FEATURE_FLAG = true

// Dashboard
import { PREFIX_ROUTE_PATH as PRP_DASHBOARD } from '@/modules/dashboard/services/constants'
import { PERMISSIONS as DASHBOARD_PERMISSIONS } from '@/modules/dashboard/services/rbac.ts'

// Overview
import { PREFIX_ROUTE_PATH as PRP_OVERVIEW } from '@/modules/overview/services/constants'
import { PERMISSIONS as OVERVIEW_PERMISSIONS } from '@/modules/overview/services/rbac.ts'

// Admin Management
import { PREFIX_ROUTE_PATH as PRP_TENANTS } from '@/modules/tenants/services/constants'
import { PERMISSIONS as TENANTS_PERMISSIONS } from '@/modules/tenants/services/rbac.ts'
import { PREFIX_ROUTE_PATH as PRP_USERS } from '@/modules/users/services/constants'
import { PERMISSIONS as USERS_PERMISSIONS } from '@/modules/users/services/rbac.ts'
import { PREFIX_ROUTE_PATH as PRP_ROLES } from '@/modules/roles/services/constants'
import { PERMISSIONS as ROLES_PERMISSIONS } from '@/modules/roles/services/rbac.ts'

// Tenant Specific Menus
import { PREFIX_ROUTE_PATH as PRP_TRANSACTIONS } from '@/modules/transactions/services/constants'
import { PERMISSIONS as TRANSACTIONS_PERMISSIONS } from '@/modules/transactions/services/rbac.ts'
import { PREFIX_ROUTE_PATH as PRP_WARGA } from '@/modules/warga/services/constants'
import { PERMISSIONS as WARGA_PERMISSIONS } from '@/modules/warga/services/rbac.ts'
import { PREFIX_ROUTE_PATH as PRP_REKAP_IURAN } from '@/modules/rekap-iuran/services/constants'
import { PERMISSIONS as REKAP_IURAN_PERMISSIONS } from '@/modules/rekap-iuran/services/rbac.ts'
import { PREFIX_ROUTE_PATH as PRP_KAS } from '@/modules/kas/services/constants'
import { PERMISSIONS as KAS_PERMISSIONS } from '@/modules/kas/services/rbac.ts'
import { PREFIX_ROUTE_PATH as PRP_PROJEK } from '@/modules/projek/services/constants'
import { PERMISSIONS as PROJEK_PERMISSIONS } from '@/modules/projek/services/rbac.ts'
import { PREFIX_ROUTE_PATH as PRP_IURAN } from '@/modules/iuran/services/constants'
import { PERMISSIONS as IURAN_PERMISSIONS } from '@/modules/iuran/services/rbac.ts'
import { PREFIX_ROUTE_PATH as PRP_KUITANSI } from '@/modules/kuitansi/services/constants'
import { PERMISSIONS as KUITANSI_PERMISSIONS } from '@/modules/kuitansi/services/rbac.ts'

// Log Audit
import { PREFIX_ROUTE_PATH as PRP_LOG_AUDIT } from '@/modules/log-audit/services/constants'
import { PERMISSIONS as LOG_AUDIT_PERMISSIONS } from '@/modules/log-audit/services/rbac.ts'

export default [
  // Dashboard
  {
    icon: 'pi pi-objects-column',
    label: 'Dashboard',
    featureFlag: DEFAULT_FEATURE_FLAG,
    permissions: DASHBOARD_PERMISSIONS,
    route: PRP_DASHBOARD,
  },

  // Overview
  {
    icon: 'pi pi-chart-line',
    label: 'Overview',
    featureFlag: DEFAULT_FEATURE_FLAG,
    permissions: OVERVIEW_PERMISSIONS,
    route: PRP_OVERVIEW,
  },

  // Super Admin Menus
  {
    icon: 'pi pi-shop',
    label: 'Kelola Tenant',
    featureFlag: DEFAULT_FEATURE_FLAG,
    permissions: TENANTS_PERMISSIONS,
    route: PRP_TENANTS,
  },
  {
    icon: 'pi pi-users',
    label: 'Kelola User',
    featureFlag: DEFAULT_FEATURE_FLAG,
    permissions: USERS_PERMISSIONS,
    route: PRP_USERS,
  },
  {
    icon: 'pi pi-key',
    label: 'Kelola Hak Akses',
    featureFlag: DEFAULT_FEATURE_FLAG,
    permissions: ROLES_PERMISSIONS,
    route: PRP_ROLES,
  },

  // Tenant Specific Menus
  {
    icon: 'pi pi-list',
    label: 'Kelola Transaksi',
    featureFlag: DEFAULT_FEATURE_FLAG,
    permissions: TRANSACTIONS_PERMISSIONS,
    route: PRP_TRANSACTIONS,
  },
  {
    icon: 'pi pi-users',
    label: 'Kelola Warga',
    featureFlag: DEFAULT_FEATURE_FLAG,
    permissions: WARGA_PERMISSIONS,
    route: PRP_WARGA,
  },
  {
    icon: 'pi pi-calendar',
    label: 'Rekap Iuran',
    featureFlag: DEFAULT_FEATURE_FLAG,
    permissions: REKAP_IURAN_PERMISSIONS,
    route: PRP_REKAP_IURAN,
  },
  {
    icon: 'pi pi-wallet',
    label: 'Kelola Kas',
    featureFlag: DEFAULT_FEATURE_FLAG,
    permissions: KAS_PERMISSIONS,
    route: PRP_KAS,
  },
  {
    icon: 'pi pi-chart-bar',
    label: 'Anggaran Kegiatan',
    featureFlag: DEFAULT_FEATURE_FLAG,
    permissions: PROJEK_PERMISSIONS,
    route: PRP_PROJEK,
  },
  {
    icon: 'pi pi-cog',
    label: 'Pengaturan Iuran',
    featureFlag: DEFAULT_FEATURE_FLAG,
    permissions: IURAN_PERMISSIONS,
    route: PRP_IURAN,
  },
  {
    icon: 'pi pi-file-edit',
    label: 'Format Kuitansi',
    featureFlag: DEFAULT_FEATURE_FLAG,
    permissions: KUITANSI_PERMISSIONS,
    route: PRP_KUITANSI,
  },

  // Shared Logs
  {
    icon: 'pi pi-history',
    label: 'Log Audit',
    featureFlag: DEFAULT_FEATURE_FLAG,
    permissions: LOG_AUDIT_PERMISSIONS,
    route: PRP_LOG_AUDIT,
  },
]
