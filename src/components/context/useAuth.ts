import { useContext } from 'react';
import { Ctx } from './authContext';

export const useAuth = () => {
  const value = useContext(Ctx);
  if (!value) throw new Error('useAuth must be used within AuthProvider');
  return value;
};
