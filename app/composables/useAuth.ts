import { ref } from 'vue'
import { useSupabaseClient } from '#imports'
import { navigateTo } from '#imports'

export function useAuth() {
  const supabase = useSupabaseClient()
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function login(email: string, password: string) {
    loading.value = true
    error.value = null

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (authError) {
      error.value = authError.message
      loading.value = false
      return
    }

    loading.value = false
    navigateTo('/')
  }

  async function logout() {
    loading.value = true
    await supabase.auth.signOut()
    loading.value = false
    navigateTo('/login')
  }

  return {
    loading,
    error,
    login,
    logout,
  }
}
