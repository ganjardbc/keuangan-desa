<template>
  <div class="ui-sidebar-outlet">
    <div class="ui-sidebar-outlet__toggle">
      <div v-if="!isMobile" class="flex-1 overflow-hidden flex flex-col">
        <div class="text-xs text-right truncate">
          {{ merchant?.name || '-' }}
        </div>
        <div class="text-[10px] text-gray-400 text-right truncate">
          {{ activeOutlet?.code || '-' }}
        </div>
      </div>

      <Avatar
        :image="activeOutlet?.logo"
        :label="activeOutlet?.logo ? undefined : activeOutlet?.name?.charAt(0)"
        size="small"
        shape="square"
        :icon="activeOutlet?.logo ? undefined : 'pi pi-store'"
        class="ui-sidebar-outlet__avatar"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/modules/auth/stores/index.ts'
import { getMerchant, getListOutlet, getOutlet } from '@/helpers/auth.ts'
import { getUploadSignedUrl } from '@/services/uploads'

defineProps({
  isCollapsed: {
    type: Boolean,
    default: false,
  },
})

// Device type
const authStore = useAuthStore()
const { deviceType } = storeToRefs(authStore)

const isMobile = computed(() => deviceType.value === 'mobile')

// Personal info
const merchant = computed(() => getMerchant())

const listOutlet = ref(getListOutlet())
const activeOutlet = ref<any>(getOutlet())

const hydrateOutletLogos = async () => {
  try {
    if (activeOutlet.value?.logo_upload_id) {
      const activeResponse = await getUploadSignedUrl(
        activeOutlet.value.logo_upload_id,
      )
      activeOutlet.value.logo =
        activeResponse?.data?.data?.url || activeOutlet.value.logo
    }

    const refreshedList = await Promise.all(
      (listOutlet.value || []).map(async (item: any) => {
        const uploadId = item?.outlet?.logo_upload_id
        if (!uploadId) return item

        try {
          const response = await getUploadSignedUrl(uploadId)
          return {
            ...item,
            outlet: {
              ...item.outlet,
              logo: response?.data?.data?.url || item?.outlet?.logo,
            },
          }
        } catch {
          return item
        }
      }),
    )

    listOutlet.value = refreshedList
  } catch {
    // Keep original local auth values if re-signing fails.
  }
}

onMounted(() => {
  hydrateOutletLogos()
})
</script>
<style>
@import 'tailwindcss';
@import '@/assets/styles/themes.css';

.ui-sidebar-outlet {
  @apply relative;
}

.ui-sidebar-outlet__toggle {
  @apply flex items-center gap-2 p-2 rounded-lg;
}

.ui-sidebar-outlet__toggle--dark {
  @apply hover:bg-gray-50 dark:hover:bg-[#27272a] cursor-pointer;
}

.ui-sidebar-outlet__popper.p-popover {
  margin-right: 8px;
}

.ui-sidebar-outlet__popper.p-popover:before,
.ui-sidebar-outlet__popper.p-popover:after {
  @apply hidden;
}

.ui-sidebar-outlet__avatar {
  @apply rounded-md overflow-hidden;
}

.ui-sidebar-outlet__avatar img {
  object-fit: cover !important;
}
</style>
