import { createContext, createElement, useState } from 'react';
import type { User } from '../types';
import { getCurrentUser, loadAssignments, loadAttempts, loadUsers, saveAssignments, saveAttempts, saveUsers, setCurrentUser, simpleHash } from '../utils/localStorageHelpers';

export type AuthCtx = {
  user: User | null;
  usersCount: number;
  register: (data: { id: string; name: string; email: string; password: string }) => { ok: boolean; msg?: string };
  login: (idOrEmail: string, password: string) => { ok: boolean; msg?: string };
  logout: () => void;
  deleteUser: (id: string) => { ok: boolean; msg?: string };
};

export const Ctx = createContext<AuthCtx | null>(null);

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => getCurrentUser());
  const [usersCount, setUsersCount] = useState<number>(() => loadUsers().length);

  const register: AuthCtx['register'] = ({ id, name, email, password }) => {
    id = id.trim();
    name = name.trim();
    email = email.trim().toLowerCase();

    if (!id || !name || !email || !password) return { ok: false, msg: 'Completa todos los campos.' };
    if (password.length < 6) return { ok: false, msg: 'La contraseña debe tener al menos 6 caracteres.' };

    const rows = loadUsers();
    if (rows.find(u => u.id === id || u.email === email)) {
      return { ok: false, msg: 'Ya existe un usuario con ese ID o email.' };
    }

    const newUser: User = {
      id,
      name,
      email,
      passwordHash: simpleHash(password),
      createdAt: new Date().toISOString(),
    };

    rows.unshift(newUser);
    saveUsers(rows);
    setUsersCount(rows.length);
    setCurrentUser(newUser);
    setUser(newUser);

    return { ok: true };
  };

  const login: AuthCtx['login'] = (idOrEmail, password) => {
    const rows = loadUsers();
    const target = rows.find(u => u.id === idOrEmail.trim() || u.email === idOrEmail.trim().toLowerCase());

    if (!target) return { ok: false, msg: 'Usuario no encontrado.' };
    if (target.passwordHash !== simpleHash(password)) return { ok: false, msg: 'Contraseña incorrecta.' };

    setCurrentUser(target);
    setUser(target);

    return { ok: true };
  };

  const logout = () => {
    setCurrentUser(null);
    setUser(null);
  };

  const deleteUser: AuthCtx['deleteUser'] = (id) => {
    const rows = loadUsers();
    const target = rows.find(u => u.id === id);

    if (!target) return { ok: false, msg: 'Usuario no encontrado.' };

    const nextRows = rows.filter(u => u.id !== id);
    saveUsers(nextRows);
    saveAssignments(loadAssignments().filter(a => a.userId !== id));
    saveAttempts(loadAttempts().filter(a => a.userId !== id));
    setUsersCount(nextRows.length);

    if (user?.id === id) {
      setCurrentUser(null);
      setUser(null);
    }

    return { ok: true };
  };

  return createElement(
    Ctx.Provider,
    { value: { user, usersCount, register, login, logout, deleteUser } },
    children,
  );
}
