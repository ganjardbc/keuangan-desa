<template>
  <UiCard class="register-page">
    <Image :src="defaultLogo" alt="Image" class="w-44" />

    <div class="w-full md:max-w-md pt-2 space-y-6">
      <!-- Tab Selector -->
      <SelectButton
        v-model="isNewTenant"
        :options="typeOptions"
        option-label="label"
        option-value="value"
        :allow-empty="false"
        fluid
      />

      <form class="space-y-4" @submit.prevent="handleRegister">
        <!-- Nama Lengkap -->
        <UiFormGroup label="Nama Lengkap" variant="vertical">
          <InputText
            v-model="name"
            type="text"
            placeholder="Contoh: Budi Santoso"
            fluid
            :disabled="loading"
            required
          />
        </UiFormGroup>

        <!-- Email -->
        <UiFormGroup label="Alamat Email" variant="vertical">
          <InputText
            v-model="email"
            type="email"
            placeholder="name@example.com"
            fluid
            :disabled="loading"
            required
          />
        </UiFormGroup>

        <!-- Password -->
        <UiFormGroup label="Kata Sandi" variant="vertical">
          <InputGroup>
            <InputText
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Min. 6 karakter"
              fluid
              :disabled="loading"
              required
            />
            <InputGroupAddon>
              <Button
                type="button"
                :icon="showPassword ? 'pi pi-eye-slash' : 'pi pi-eye'"
                severity="secondary"
                variant="text"
                class="w-full"
                @click="showPassword = !showPassword"
              />
            </InputGroupAddon>
          </InputGroup>
        </UiFormGroup>

        <Divider />

        <!-- Buat Tenant Baru -->
        <div
          v-if="isNewTenant"
          class="space-y-4"
        >
          <p
            class="text-xs font-bold text-primary-600 uppercase tracking-wider"
          >
            Informasi Tenant Baru
          </p>
          <UiFormGroup label="Nama RT/RW/Desa/Tenant" variant="vertical">
            <InputText
              v-model="newTenantName"
              placeholder="Contoh: RT 05 RW 12 Sukamaju"
              fluid
              :disabled="loading"
              required
            />
          </UiFormGroup>
          <UiFormGroup label="Alamat (Opsional)" variant="vertical">
            <InputText
              v-model="newTenantAddress"
              placeholder="Contoh: Kecamatan Caringin, Bogor"
              fluid
              :disabled="loading"
            />
          </UiFormGroup>
        </div>

        <!-- Gabung Tenant -->
        <div v-else class="space-y-4">
          <p
            class="text-xs font-bold text-primary-600 uppercase tracking-wider"
          >
            Gabung Tenant Terdaftar
          </p>
          <UiFormGroup label="Kode Tenant / RW / Desa" variant="vertical">
            <InputText
              v-model="tenantCode"
              placeholder="Contoh: DS-SUKAMAJU"
              fluid
              :disabled="loading"
              required
            />
            <span class="text-[10px] text-slate-400">
              Mintalah Kode Tenant ini pada Bendahara atau Pengurus RW Anda.
            </span>
          </UiFormGroup>
        </div>

        <Button
          type="submit"
          :label="loading ? 'Sedang Mendaftar...' : 'Daftar'"
          :loading="loading"
          icon="pi pi-user-plus"
          class="w-full"
        />
      </form>

      <div class="text-base text-gray-500 dark:text-gray-400 text-center">
        Sudah punya akun?
        <router-link
          to="/"
          class="text-base text-blue-500 dark:text-blue-400 hover:underline"
        >
          Masuk di sini
        </router-link>
      </div>

      <div class="text-xs text-center text-gray-400 dark:text-gray-500">
        Version 1.0.0
      </div>
    </div>
  </UiCard>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import SelectButton from 'primevue/selectbutton'

import defaultLogo from '@/assets/insell-logo.png'

import { setAuth } from '@/helpers/auth.ts'
import { getErrorMessage } from '@/helpers/utils.ts'
import { showToast } from '@/helpers/toast.ts'
import { postRegister } from '@/modules/auth/services/api.ts'

import UiFormGroup from '@/components/UiFormGroup.vue'
import UiCard from '@/components/UiCard.vue'

import { PREFIX_ROUTE_PATH as PRP_LANDING } from '@/modules/landing/services/constants'

const router = useRouter()
const showPassword = ref(false)
const loading = ref(false)

const name = ref('')
const email = ref('')
const password = ref('')
const isNewTenant = ref(true)
const tenantCode = ref('')
const newTenantName = ref('')
const newTenantAddress = ref('')

const typeOptions = ref([
  { label: 'Buat Tenant Baru', value: true },
  { label: 'Gabung Tenant', value: false },
])

const handleRegister = async () => {
  if (!name.value || !email.value || !password.value) return
  if (isNewTenant.value && !newTenantName.value) return
  if (!isNewTenant.value && !tenantCode.value) return

  loading.value = true
  try {
    const payload: any = {
      name: name.value,
      email: email.value,
      password: password.value,
      isNewTenant: isNewTenant.value,
      tenantCode: isNewTenant.value ? undefined : tenantCode.value,
      newTenantName: isNewTenant.value ? newTenantName.value : undefined,
      newTenantAddress: isNewTenant.value
        ? newTenantAddress.value || undefined
        : undefined,
    }
    const { status, data } = await postRegister(payload)
    if (status === 201) {
      setAuth(data)
      router.push(PRP_LANDING)
      showToast({
        type: 'success',
        title: 'Registrasi Berhasil',
        message: 'Akun berhasil dibuat.',
      })
    }
  } catch (e) {
    showToast({
      type: 'error',
      title: 'Registrasi Gagal',
      message: getErrorMessage(e) || 'Terjadi kesalahan.',
    })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
@import 'tailwindcss';
@import '@/assets/styles/themes.css';

.register-page {
  @apply relative w-screen flex flex-col items-center h-screen overflow-y-auto py-8 px-6 rounded-none md:rounded-lg;
}
</style>
