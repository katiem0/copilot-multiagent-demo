import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    ...(mode === 'diagnosis' && { include: ['src/components/RegistrationForm.diagnosis.tsx'] }),
  },
}))
