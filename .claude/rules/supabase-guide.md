---
applyTo: '**'
---

# GUIA ESSENCIAL – @nuxtjs/supabase (Nuxt 4)

Este arquivo é um guia de referência para uso do módulo @nuxtjs/supabase.
Sempre siga as decisões e instruções do desenvolvedor do projeto.

## 1) Instalação

```bash
npx nuxi@latest module add supabase
```

```ts
export default defineNuxtConfig({
  modules: ['@nuxtjs/supabase'],
})
```

## 2) Variáveis de ambiente (v2+ / JWT Signing Keys)

```env
SUPABASE_URL="https://example.supabase.co"

# v2+: publishable key (não mais anon key)
SUPABASE_KEY="<your_publishable_key>"

# Bypass RLS no servidor (admin):
SUPABASE_SECRET_KEY="<your_secret_key>"

# Legado DEPRECATED – não use:
# SUPABASE_SERVICE_KEY="<service_role_key>"
```

Pode usar `NUXT_PUBLIC_` para runtimeConfig:
`NUXT_PUBLIC_SUPABASE_URL`, `NUXT_PUBLIC_SUPABASE_KEY`

## 3) Configuração recomendada do módulo

```ts
export default defineNuxtConfig({
  modules: ['@nuxtjs/supabase'],

  supabase: {
    useSsrCookies: true,
    redirect: true,
    redirectOptions: {
      login: '/login',
      callback: '/confirm',
      include: undefined,
      exclude: [],
      saveRedirectToCookie: false,
    },
    cookieOptions: {
      maxAge: 60 * 60 * 8,
      sameSite: 'lax',
      secure: true,
    },
    // cookiePrefix: 'sb-{project-id}-auth-token'
    // types: './app/types/database.types.ts'
    // clientOptions: {}
  }
})
```

**IMPORTANTE sobre useSsrCookies:**
Quando `useSsrCookies = true`, NÃO é possível customizar:
flowType, autoRefreshToken, detectSessionInUrl, persistSession, storage.
Se precisar disso, use `useSsrCookies = false` (perde SSR automático).

## 4) Breaking Change (v2)

`useSupabaseUser()` NÃO retorna mais o User completo.
Agora retorna JWT Claims (`auth.getClaims`).
Se precisar do User completo: use `supabase.auth.getUser()`

## 5) Autenticação (PKCE – fluxo padrão)

O módulo exige duas páginas: `/login` e `/confirm`.

Configure no Supabase Dashboard:
Authentication > URL Configuration > Redirect URLs → incluir URL do `/confirm`

### 5.1) Página /login (OTP por email)

```ts
const supabase = useSupabaseClient()
const email = ref('')

async function signInWithOtp() {
  await supabase.auth.signInWithOtp({
    email: email.value,
    options: {
      emailRedirectTo: 'http://localhost:3000/confirm'
    }
  })
}
```

### 5.2) Página /confirm

```ts
const user = useSupabaseUser()

watch(user, () => {
  if (user.value) {
    navigateTo('/')
  }
}, { immediate: true })
```

### 5.3) Redirecionar para rota original (cookie)

Ative: `saveRedirectToCookie: true`

```ts
const user = useSupabaseUser()
const redirectInfo = useSupabaseCookieRedirect()

watch(user, () => {
  if (user.value) {
    const path = redirectInfo.pluck()
    navigateTo(path || '/')
  }
}, { immediate: true })
```

## 6) Reset de senha

**Etapa 1 – Solicitar reset:**
```ts
supabase.auth.resetPasswordForEmail(email, {
  redirectTo: 'https://example.com/password/update'
})
```

**Etapa 2 – Atualizar senha:**
```ts
supabase.auth.updateUser({ password: newPassword })
```

## 7) Composables principais (client)

- `useSupabaseClient()` → cliente Supabase (supabase-js)
- `useSupabaseSession()` → sessão reativa
- `useSupabaseUser()` → JWT claims (v2)
- `useSupabaseCookieRedirect()` → controle manual de redirect

## 8) Middleware de auth (quando redirect = false)

```ts
export default defineNuxtRouteMiddleware(() => {
  const session = useSupabaseSession()
  if (!session.value) navigateTo('/login')
})
```

Em páginas protegidas: `definePageMeta({ middleware: 'auth' })`

## 9) Server (Nitro) – uso no backend

**IMPORTANTE:** Em SSR com useFetch, sempre enviar cookies:
`headers: useRequestHeaders(['cookie'])`

- `serverSupabaseClient(event)` → respeita RLS
- `serverSupabaseServiceRole(event)` → bypass RLS (usa SUPABASE_SECRET_KEY)
- `serverSupabaseUser(event)` → user no servidor

## 10) TypeScript – tipos do banco

Local padrão: `app/types/database.types.ts`

```bash
# Remoto:
supabase gen types --lang=typescript --project-id PROJECT_ID > app/types/database.types.ts

# Local:
supabase gen types --lang=typescript --local > app/types/database.types.ts
```

## 12) Checklist final

- SUPABASE_KEY = publishable key (v2+)
- SUPABASE_SECRET_KEY apenas no servidor
- Redirect URLs configuradas no dashboard
- useSsrCookies true para SSR
- useSupabaseUser retorna CLAIMS, não User
