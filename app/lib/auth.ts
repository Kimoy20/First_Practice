export type AuthRole = "patient" | "doctor";

export type AuthSession = {
  role: AuthRole;
  email: string;
  name: string;
  createdAt: number;
};

export type RegisteredUser = {
  role: AuthRole;
  email: string;
  name: string;
  password: string;
  createdAt: number;
};

const AUTH_STORAGE_KEY = "mpm_auth_session_v1";
const USERS_STORAGE_KEY = "mpm_users_v1";

export function getSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthSession;
  } catch {
    return null;
  }
}

export function setSession(session: AuthSession) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
}

export function clearSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(AUTH_STORAGE_KEY);
}

export function getRegisteredUsers(): RegisteredUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) return [];
    const users = JSON.parse(raw) as RegisteredUser[];
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
}

export function saveRegisteredUsers(users: RegisteredUser[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

export function registerUser(
  input: Omit<RegisteredUser, "createdAt">,
): RegisteredUser {
  const users = getRegisteredUsers();
  const email = input.email.trim().toLowerCase();

  if (
    users.some((u) => u.email.toLowerCase() === email && u.role === input.role)
  ) {
    throw new Error("USER_EXISTS");
  }

  const user: RegisteredUser = {
    ...input,
    email,
    createdAt: Date.now(),
  };

  saveRegisteredUsers([user, ...users]);
  return user;
}

export function requireRole(role: AuthRole): AuthSession {
  const session = getSession();
  if (!session || session.role !== role) {
    throw new Error("UNAUTHORIZED");
  }
  return session;
}

export function isPublicRoute(pathname: string): boolean {
  return pathname.startsWith("/login");
}

export function isClientPortalRoute(pathname: string): boolean {
  return pathname.startsWith("/client");
}
