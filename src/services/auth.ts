import { Storage } from "@ionic/storage"

type User = { username: string; password: string }

const storage = new Storage()
let ready = false
const ensure = async () => {
  if (!ready) {
    await storage.create()
    ready = true
  }
}

const USERS_KEY = "users"
const SESSION_KEY = "session_user"

export const registerUser = async (username: string, password: string) => {
  await ensure()
  const users: User[] = (await storage.get(USERS_KEY)) || []

  if (users.some((u) => u.username === username)) {
    throw new Error(`El usuario ya existe`)
  }

  users.push({ username, password })
  await storage.set(USERS_KEY, users)
  return { username }
}

export const loginUser = async (username: string, password: string) => {
  await ensure()
  const users: User[] = (await storage.get(USERS_KEY)) || []
  const found = users.find(
    (u) => u.username === username && u.password === password
  )
  if (!found) throw new Error(`Credenciales inválidas`)
  await storage.set(SESSION_KEY, { username })
  return { username }
}

export const getSession = async () => {
  await ensure()
  return storage.get(SESSION_KEY)
}

export const logout = async () => {
  await ensure()
  return storage.remove(SESSION_KEY)
}
