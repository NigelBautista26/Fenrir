// e2e/utils/envUsers.ts

// --- Roles ---
export const UserRoles = {
  StandardUser: "standardUser",
} as const;

export type UserRole = typeof UserRoles[keyof typeof UserRoles];

// --- Required credentials ---
export type UserCred = {
  username: string;
  password: string;
};

export type UsersByRole = Record<UserRole, UserCred>;

// --- Environment selection (defaults to "dev") ---
const ENV = process.env.NODE_ENV ?? "dev";

// --- Env var fallbacks (safe defaults if not provided) ---
const DEV_EMAIL = process.env.DASH_EMAIL ?? "nigel@atlast.co";
const DEV_PASSWORD = process.env.DASH_PASSWORD ?? "Qwerty04261988!";
const LOCAL_EMAIL = process.env.DASH_EMAIL ?? "local.user@example.com";
const LOCAL_PASSWORD = process.env.DASH_PASSWORD ?? "password123";

// --- Environment-specific users ---
export const devUsers: UsersByRole = {
  [UserRoles.StandardUser]: {
    username: DEV_EMAIL,
    password: DEV_PASSWORD,
  },
};

export const localUsers: UsersByRole = {
  [UserRoles.StandardUser]: {
    username: LOCAL_EMAIL,
    password: LOCAL_PASSWORD,
  },
};

// --- Export the active environment's users map ---
export const envUsers: UsersByRole = ENV === "dev" ? devUsers : localUsers;
