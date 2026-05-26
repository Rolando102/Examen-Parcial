import type { Assignment, Attempt, Exam, User } from '../components/types';
import {
  loadAssignments,
  loadAttempts,
  loadExams,
  loadUsers,
  saveAssignments,
  saveAttempts,
  saveExams,
  saveUsers,
  setCurrentUser as persistCurrentUser,
} from '../components/utils/localStorageHelpers';

type LegacyUser = User & {
  password?: string;
  fullName?: string;
  documentNumber?: string;
  specialty?: string;
  isCommittee?: boolean;
};

export const storage = {
  getExams: (): Exam[] => loadExams(),
  saveExams,

  getAttempts: (): Attempt[] => loadAttempts(),
  saveAttempts,

  getAssignments: (): Assignment[] => loadAssignments(),
  saveAssignments,

  addUser: (user: LegacyUser) => {
    const users = loadUsers();
    users.unshift(user as User);
    saveUsers(users);
  },

  getUserByDocument: (documentNumber: string): LegacyUser | undefined => {
    const normalized = documentNumber.trim();
    return loadUsers().find((user) => {
      const legacyDoc = (user as LegacyUser).documentNumber;
      return user.id === normalized || legacyDoc === normalized;
    }) as LegacyUser | undefined;
  },

  getCurrentUser: () => {
    if (typeof localStorage === 'undefined') {
      return null;
    }

    try {
      const raw = localStorage.getItem('current_user');
      return raw ? (JSON.parse(raw) as User | null) : null;
    } catch {
      return null;
    }
  },

  setCurrentUser: (user: LegacyUser | null) => {
    persistCurrentUser(user as User | null);
  },

  getUserAttempts: (userId: string): Attempt[] =>
    loadAttempts().filter((attempt) => attempt.userId === userId),

  getUserCertificates: (userId: string): Attempt[] =>
    loadAttempts().filter((attempt) => attempt.userId === userId && attempt.passed),

  getCertificates: (): Attempt[] => loadAttempts().filter((attempt) => attempt.passed),
};

export default storage;
