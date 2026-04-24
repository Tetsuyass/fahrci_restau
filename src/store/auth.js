import { ref } from "vue"

export const isLoggedIn = ref(false)
export const currentUser = ref(null)
export const loginError = ref('')

// Identifiants autorisés (à remplacer par un appel API plus tard)
const VALID_CREDENTIALS = [
    { username: "admin", password: "admin" },
    { username: "staff", password: "fahrci2024" },
]

export function login(username, password) {
    loginError.value = ''

    const match = VALID_CREDENTIALS.find(
        c => c.username === username && c.password === password
    )

    if (match) {
        isLoggedIn.value = true
        currentUser.value = username
        sessionStorage.setItem('auth_user', username)
        return true
    } else {
        loginError.value = 'Identifiants incorrects. Les portes restent fermées.'
        return false
    }
}

export function logout() {
    isLoggedIn.value = false
    currentUser.value = null
    sessionStorage.removeItem('auth_user')
}

// Restaurer la session si elle existe (rechargement de page)
const savedUser = sessionStorage.getItem('auth_user')
if (savedUser) {
    isLoggedIn.value = true
    currentUser.value = savedUser
}