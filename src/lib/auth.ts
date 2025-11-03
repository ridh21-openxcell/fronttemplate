export type UserRole = "user" | "admin"

const TOKEN_KEY = "app_token"
const ROLE_KEY = "app_role"

export function getToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY)
}

export function isAuthenticated(): boolean {
  return Boolean(getToken())
}

export function getRole(): UserRole | null {
  const role = localStorage.getItem(ROLE_KEY)
  return role === "admin" || role === "user" ? role : null
}

export function setRole(role: UserRole): void {
  localStorage.setItem(ROLE_KEY, role)
}

export function clearRole(): void {
  localStorage.removeItem(ROLE_KEY)
}

export function mockLogin(role: UserRole = "user"): { token: string; role: UserRole } {
  const token = "mock.jwt.token"
  setToken(token)
  setRole(role)
  return { token, role }
}

export function logout(): void {
  clearToken()
  clearRole()
}

