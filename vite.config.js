import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// O build da Vercel injeta metadados de git como VITE_VERCEL_* (mensagem do commit,
// autor, SHA…) e o envPrefix os inlineava no bundle público: a mensagem de todo
// commit ia inteira a qualquer visitante (medido 2026-12-14 no bundle de produção).
// O app não lê nenhuma delas; removemos antes de o Vite carregar o ambiente.
for (const chave of Object.keys(process.env)) {
  if (chave.startsWith('VITE_VERCEL_')) delete process.env[chave]
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  server: {
    port: 5173,
    open: false,
    host: true
  }
})
