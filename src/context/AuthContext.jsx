import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getUser } from '../data/users';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Restore session from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('learnova_user');
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch {
      localStorage.removeItem('learnova_user');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(async (email, password, rememberMe = false) => {
    setError(null);
    setIsLoading(true);
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800));
    const found = getUser(email, password);
    if (!found) {
      setIsLoading(false);
      const err = 'Invalid email or password. Please try again.';
      setError(err);
      throw new Error(err);
    }
    const { password: _pw, ...safeUser } = found;
    setUser(safeUser);
    if (rememberMe) {
      localStorage.setItem('learnova_user', JSON.stringify(safeUser));
    } else {
      sessionStorage.setItem('learnova_user', JSON.stringify(safeUser));
    }
    setIsLoading(false);
    return safeUser;
  }, []);

  const register = useCallback(async (data) => {
    setError(null);
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    // Mock registration — just auto-login as student
    const newUser = {
      id: 'u_new',
      name: data.name,
      email: data.email,
      role: data.role || 'student',
      initials: data.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2),
      bio: '',
      joined: new Date().toISOString().split('T')[0],
      status: 'active',
      enrolledCourses: [],
      completedCourses: [],
      certificates: [],
      streak: 0,
      totalHours: 0,
    };
    setUser(newUser);
    localStorage.setItem('learnova_user', JSON.stringify(newUser));
    setIsLoading(false);
    return newUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setError(null);
    localStorage.removeItem('learnova_user');
    sessionStorage.removeItem('learnova_user');
  }, []);

  const updateUser = useCallback((updates) => {
    setUser((prev) => {
      const updated = { ...prev, ...updates };
      localStorage.setItem('learnova_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const value = {
    user,
    isLoading,
    error,
    isAuthenticated: !!user,
    isStudent: user?.role === 'student',
    isInstructor: user?.role === 'instructor',
    isAdmin: user?.role === 'admin',
    login,
    register,
    logout,
    updateUser,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export default AuthContext;
