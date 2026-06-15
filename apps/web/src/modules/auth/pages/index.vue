<template>
  <UiCard class="login-page">
    <Image :src="defaultLogo" alt="Image" class="w-44" />

    <Form
      v-slot="$form"
      :resolver="resolver"
      :initial-values="initialValues"
      class="flex flex-col gap-4 w-full pt-2"
      @submit="onFormSubmit"
    >
      <UiFormGroup label="Email" variant="vertical">
        <InputText
          name="email"
          type="email"
          placeholder=""
          fluid
          :disabled="loading"
        />
        <Message
          v-if="$form.email?.invalid"
          severity="error"
          size="small"
          variant="simple"
        >
          {{ $form.email.error?.message }}
        </Message>
      </UiFormGroup>
      <UiFormGroup label="Password" variant="vertical">
        <InputGroup>
          <InputText
            name="password"
            :type="showPassword ? 'text' : 'password'"
            placeholder=""
            fluid
            :disabled="loading"
          />
          <InputGroupAddon>
            <Button
              :icon="showPassword ? 'pi pi-eye-slash' : 'pi pi-eye'"
              severity="secondary"
              variant="text"
              class="w-full"
              @click="showPassword = !showPassword"
            />
          </InputGroupAddon>
        </InputGroup>
        <Message
          v-if="$form.password?.invalid"
          severity="error"
          size="small"
          variant="simple"
        >
          {{ $form.password.error?.message }}
        </Message>
      </UiFormGroup>
      <div class="w-full flex">
        <Button
          type="submit"
          severity="primary"
          label="Login"
          class="w-full"
          :loading="loading"
        />
      </div>

      <div class="text-base text-gray-500 dark:text-gray-400 text-center">
        Don't have an account?
        <router-link
          to="/register"
          class="text-base text-blue-500 dark:text-blue-400 hover:underline"
        >
          Register
        </router-link>
      </div>

      <div class="text-xs text-center text-gray-400 dark:text-gray-500">
        Version 1.0.0
      </div>
    </Form>
  </UiCard>

  <!-- Floating Button for Mock Accounts -->
  <Button
    type="button"
    class="!fixed !bottom-6 !right-6 !z-50 !flex !items-center !justify-center !w-14 !h-14 !rounded-full !bg-gradient-to-tr !from-violet-600 !to-indigo-500 !text-white !shadow-xl !shadow-indigo-500/30 hover:!scale-110 active:!scale-95 !transition-all !duration-300 !cursor-pointer !border-none focus:!outline-none"
    title="Akun Demo (Testing)"
    @click="showMockAccounts = true"
  >
    <i class="pi pi-users text-xl"></i>
  </Button>

  <!-- Dialog for Mock Accounts -->
  <Dialog
    v-model:visible="showMockAccounts"
    header="Pilih Akun Demo"
    modal
    :draggable="false"
    class="w-full max-w-md bg-white border border-slate-200 rounded-2xl text-slate-900 mx-4"
  >
    <div class="space-y-3 pt-2">
      <p class="text-xs text-gray-500 mb-4 leading-relaxed">
        Silakan pilih salah satu akun demo di bawah ini untuk mengisi formulir
        login secara otomatis.
      </p>

      <div class="space-y-2">
        <Button
          v-for="account in mockAccounts"
          :key="account.email"
          type="button"
          class="bg-dark! hover:bg-dark! border-dark! w-full! text-left! !flex !items-center !justify-between"
          @click="fillMockData(account.email, account.password)"
        >
          <div class="space-y-0.5">
            <span class="text-gray-900 dark:text-white! font-semibold text-sm">
              {{ account.name }}
            </span>
            <p class="text-[10px] text-gray-900 dark:text-white! font-mono">
              {{ account.email }}
            </p>
          </div>
          <Tag
            :value="account.role"
            :severity="account.severity"
            class="text-[9px]"
          />
        </Button>
      </div>
    </div>
  </Dialog>
</template>

<script lang="ts" setup>
import type { LoginPayload } from '@/modules/auth/services/types.ts'

import { ref } from 'vue'
import { zodResolver } from '@primevue/forms/resolvers/zod'
import { useRouter } from 'vue-router'
import { z } from 'zod'

import defaultLogo from '@/assets/insell-logo.png'

import { setAuth } from '@/helpers/auth.ts'
import { getErrorMessage } from '@/helpers/utils.ts'
import { showToast } from '@/helpers/toast.ts'
import { postLogin } from '@/modules/auth/services/api.ts'

import UiFormGroup from '@/components/UiFormGroup.vue'
import UiCard from '@/components/UiCard.vue'

import { PREFIX_ROUTE_PATH as PRP_LANDING } from '@/modules/landing/services/constants'

const router = useRouter()
const initialValues = ref({
  email: '',
  password: '',
})
const showPassword = ref(false)
const loading = ref(false)

const resolver = ref(
  zodResolver(
    z.object({
      email: z
        .string()
        .email({ message: 'Please enter a valid email address.' })
        .min(1, { message: 'Email is required.' }),
      password: z.string().min(1, { message: 'Password is required.' }),
    }),
  ),
)

const onFormSubmit = async ({
  valid,
  values,
}: {
  valid: boolean
  values: any
}) => {
  if (valid) {
    loading.value = true

    try {
      const payload: LoginPayload = {
        email: values.email,
        pass: values.password,
      }
      const { status, data } = await postLogin(payload)
      if (status === 201) {
        setAuth(data)

        router.push(PRP_LANDING)
        showToast({
          type: 'success',
          title: 'Login Success',
        })
      }
    } catch (error) {
      showToast({
        type: 'error',
        title: 'Login Failed.',
        message: getErrorMessage(error) || 'There was an error.',
      })
    } finally {
      loading.value = false
    }
  }
}

const showMockAccounts = ref(false)

const mockAccounts = [
  {
    name: 'Super Admin',
    email: 'superadmin@kaskita.com',
    password: 'superadmin123',
    role: 'SUPER ADMIN',
    severity: 'danger' as const,
  },
  {
    name: 'Bendahara Budi',
    email: 'bendahara@kaskita.com',
    password: 'bendahara123',
    role: 'BENDAHARA',
    severity: 'success' as const,
  },
  {
    name: 'Pak RT Joko',
    email: 'rt@kaskita.com',
    password: 'rt123',
    role: 'KETUA RT',
    severity: 'warn' as const,
  },
  {
    name: 'Santi (Sekretaris)',
    email: 'sekretaris@kaskita.com',
    password: 'sekretaris123',
    role: 'SEKRETARIS RT',
    severity: 'info' as const,
  },
  {
    name: 'Pak RW Bambang',
    email: 'rw@kaskita.com',
    password: 'rw123',
    role: 'KETUA RW',
    severity: 'warn' as const,
  },
  {
    name: 'Warga Rian',
    email: 'warga@kaskita.com',
    password: 'warga123',
    role: 'WARGA',
    severity: 'secondary' as const,
  },
]

// Quick login fill
const fillMockData = (mockEmail: string, mockPass: string) => {
  initialValues.value = {
    email: mockEmail,
    password: mockPass,
  }
  showMockAccounts.value = false
}
</script>
<style scoped>
@import 'tailwindcss';
@import '@/assets/styles/themes.css';

.login-page {
  @apply relative w-100 flex flex-col items-center justify-center m-4 py-8;
}
</style>
