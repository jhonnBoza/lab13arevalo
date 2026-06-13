import bcrypt from 'bcryptjs';

export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
};

// In-memory store — reemplazar con DB real en producción
const users: User[] = [];

export async function createUser(name: string, email: string, password: string): Promise<User> {
  const passwordHash = await bcrypt.hash(password, 12);
  const user: User = { id: crypto.randomUUID(), name, email, passwordHash };
  users.push(user);
  return user;
}

export function findUserByEmail(email: string): User | undefined {
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
