# MORE Ecossistema — Painel do Gestor

Aplicação de gestão de metas e acompanhamento de vendas para o ecossistema MORE.
Dashboard para gestores acompanharem KPIs, vendas, análises e ranking de equipe.

---

## Stack Técnica

| Tecnologia | Versão | Função |
|---|---|---|
| **Nuxt** | 4.3.0 | Framework fullstack (SSR + file-based routing) |
| **Vue** | 3.5.27 | Reatividade e componentes |
| **TypeScript** | — | Tipagem em todo o projeto |
| **Tailwind CSS** | via @nuxtjs/tailwindcss 6.14 | Estilização utility-first com design tokens customizados |
| **Heroicons** | @heroicons/vue 2.x | Biblioteca de ícones (outline 24px) |
| **Supabase** | @nuxtjs/supabase 2.x | Autenticação, banco de dados, APIs |

---

## Estrutura de Pastas

```
MORE-ECOSSISTEMA/
├── app/
│   ├── assets/css/main.css          # CSS global
│   ├── components/                   # 19 componentes de UI
│   ├── composables/                  # Lógica reativa (useAuth)
│   ├── layouts/default.vue           # Layout com sidebar
│   ├── pages/                        # 4 páginas (index, login, confirm, teste)
│   └── app.vue                       # Shell do app (NuxtLayout + NuxtPage)
├── public/                           # Arquivos estáticos
├── .claude/rules/                    # Guias de arquitetura e Supabase
├── .env                              # Variáveis de ambiente (Supabase)
├── nuxt.config.ts                    # Configuração do Nuxt + módulos
├── tailwind.config.ts                # Design tokens (cores, fontes, sombras)
└── tsconfig.json                     # TypeScript
```

---

## Configuração

### nuxt.config.ts

- **Módulos:** `@nuxtjs/tailwindcss`, `@nuxtjs/supabase`
- **Fontes:** Google Fonts (Inter 300–700) via `app.head.link`
- **CSS global:** `~/assets/css/main.css`
- **Supabase:** redirect habilitado com login em `/login`, callback em `/confirm`

### tailwind.config.ts

- **Dark mode:** class-based
- **Fonte padrão:** Inter (sans, display, body)
- **Cores customizadas:**
  - `primary` (#1e3a8a), `secondary` (#3b82f6)
  - `background-light/dark`, `surface-light/dark`, `border-light/dark`
  - Semânticas: `success`, `warning`, `error`, `info`
  - KPI: `kpi-orange-bg`, `kpi-red-bg`, `kpi-blue-bg`
- **Border radius:** 0.5rem (default), 0.75rem (xl), 1rem (2xl)
- **Shadow:** `soft` customizado

### .env

```
SUPABASE_URL=<url do projeto>
SUPABASE_KEY=<publishable key>
```

---

## Design System — Componentes

### Base (UI primitivos)
| Componente | Descrição |
|---|---|
| `BaseIcon` | Renderiza Heroicons com tamanho customizável |
| `BaseButton` | Botão com variantes (primary/secondary/ghost) e tamanhos (sm/md/lg) |
| `BaseInput` | Input com ícone à esquerda, v-model, tipos customizáveis |
| `BaseSelect` | Select estilizado com ícone chevron |
| `BaseBadge` | Badge de status (success/warning/error/info) |

### Navegação e Layout
| Componente | Descrição |
|---|---|
| `AppSidebar` | Sidebar fixa (w-64) com header, navegação com destaque ativo, e logout |
| `AppBreadcrumb` | Breadcrumb com ícones e separadores |
| `SectionHeader` | Cabeçalho de seção com ícone + título |
| `FilterChip` | Chip de filtro removível com estado ativo |

### Dados e Gráficos
| Componente | Descrição |
|---|---|
| `KpiCard` | Card de KPI com 4 variantes de cor, ícone, trend |
| `DataTable` | Tabela com zebra stripe, slots para células customizadas |
| `ChartBar` | Mini gráfico de barras com badge de variação |
| `ChartDonut` | Gráfico circular SVG com porcentagem central |
| `ChartProgress` | Barra de progresso horizontal com label e 6 opções de cor |

### Feedback
| Componente | Descrição |
|---|---|
| `ToastNotification` | Toast com ícone automático por variante + botão fechar |
| `ModalDialog` | Modal com Teleport, backdrop blur, transição fade |

### Formulários
| Componente | Descrição |
|---|---|
| `LoginForm` | Formulário de login com email, senha (toggle olhinho), erro, loading |

---

## Páginas

| Rota | Arquivo | Layout | Descrição |
|---|---|---|---|
| `/` | `index.vue` | default (sidebar) | Dashboard principal |
| `/login` | `login.vue` | false (sem sidebar) | Tela de login com duas colunas |
| `/confirm` | `confirm.vue` | false (sem sidebar) | Callback de autenticação Supabase |
| `/teste` | `teste.vue` | default (sidebar) | Showcase de todos os componentes |

---

## Composables

### useAuth (`app/composables/useAuth.ts`)

```ts
const { login, logout, loading, error } = useAuth()
```

| Função | Descrição |
|---|---|
| `login(email, password)` | Autentica via `signInWithPassword` → redireciona para `/` |
| `logout()` | Encerra sessão via `signOut` → redireciona para `/login` |
| `loading` | `Ref<boolean>` — estado de carregamento |
| `error` | `Ref<string \| null>` — mensagem de erro da autenticação |

---

## Layout

### default.vue (`app/layouts/default.vue`)

Layout padrão para páginas autenticadas:
- `AppSidebar` fixo à esquerda (264px)
- Área `main` com `ml-64 p-8`
- Background: `bg-background-light` / `dark:bg-background-dark`

Páginas `/login` e `/confirm` usam `definePageMeta({ layout: false })`.

---

## Supabase — Autenticação

### Fluxo de autenticação

1. Usuário não autenticado acessa qualquer rota → **redireciona para `/login`**
2. Preenche email + senha → `useAuth().login()` → `signInWithPassword`
3. Sucesso → redireciona para `/`
4. Erro → exibe mensagem no formulário

### Configuração no nuxt.config.ts

```ts
supabase: {
  redirect: true,
  redirectOptions: {
    login: '/login',
    callback: '/confirm',
    exclude: ['/login', '/confirm'],
  },
}
```

### Rotas excluídas do redirect
- `/login` — página de autenticação
- `/confirm` — callback de confirmação (assiste `useSupabaseUser` e redireciona quando autenticado)

---

## Próximos Passos

- [ ] Criar páginas de metas, análises, equipe e configurações
- [ ] Implementar dashboard com KPIs reais do Supabase
- [ ] Fluxo de "Esqueceu a senha" (resetPasswordForEmail)
- [ ] Middleware de auth customizado (se necessário)
- [ ] Tipos TypeScript do banco (`supabase gen types`)
- [ ] Server API routes (`server/api/`)
- [ ] Responsividade do sidebar (mobile hamburger menu)
- [ ] Dark mode toggle
