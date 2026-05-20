import React, { createContext, useCallback, useContext, useState } from 'react';

const AuthContext = createContext();

const AUTH_STORAGE_KEY = 'sagar_admin_auth';
const AUTH_CREDENTIALS_STORAGE_KEY = 'sagar_admin_credentials';
const DEFAULT_ADMIN_CREDENTIALS = {
  email: 'admin@sagardecorative.com',
  password: 'admin123',
};
const DEFAULT_ADMIN_USER = {
  id: 'local-dev-user',
  name: 'Sagar',
  email: DEFAULT_ADMIN_CREDENTIALS.email,
  role: 'admin',
};

const emptySession = {
  user: null,
  isAuthenticated: false,
};

const readStoredCredentials = () => {
  if (typeof window === 'undefined') {
    return DEFAULT_ADMIN_CREDENTIALS;
  }

  try {
    const rawCredentials = window.localStorage.getItem(AUTH_CREDENTIALS_STORAGE_KEY);
    if (!rawCredentials) {
      return DEFAULT_ADMIN_CREDENTIALS;
    }

    const parsedCredentials = JSON.parse(rawCredentials);
    if (!parsedCredentials?.email || !parsedCredentials?.password) {
      return DEFAULT_ADMIN_CREDENTIALS;
    }

    return {
      email: parsedCredentials.email,
      password: parsedCredentials.password,
    };
  } catch (error) {
    console.error('Failed to read stored credentials:', error);
    return DEFAULT_ADMIN_CREDENTIALS;
  }
};

const writeStoredCredentials = (credentials) => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(AUTH_CREDENTIALS_STORAGE_KEY, JSON.stringify(credentials));
  } catch (error) {
    console.error('Failed to persist credentials:', error);
  }
};

const readStoredSession = () => {
  if (typeof window === 'undefined') {
    return emptySession;
  }

  try {
    const rawSession = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!rawSession) {
      return emptySession;
    }

    const parsedSession = JSON.parse(rawSession);
    if (!parsedSession?.isAuthenticated || !parsedSession?.user) {
      return emptySession;
    }

    return {
      user: parsedSession.user,
      isAuthenticated: true,
    };
  } catch (error) {
    console.error('Failed to read auth session:', error);
    return emptySession;
  }
};

const writeStoredSession = (session) => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    if (session.isAuthenticated && session.user) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
      return;
    }

    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to persist auth session:', error);
  }
};

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(() => readStoredSession());
  const [credentials, setCredentials] = useState(() => readStoredCredentials());
  const [isLoadingAuth, setIsLoadingAuth] = useState(false);
  const [isLoadingPublicSettings, setIsLoadingPublicSettings] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [authChecked, setAuthChecked] = useState(true);
  const [appPublicSettings, setAppPublicSettings] = useState({});
  const { user, isAuthenticated } = session;

  const updateSession = useCallback((nextSession) => {
    setSession(nextSession);
    writeStoredSession(nextSession);
  }, []);

  const checkAppState = useCallback(async () => {
    // Mock successful check
    return true;
  }, []);

  const checkUserAuth = useCallback(async () => {
    setIsLoadingAuth(true);
    setAuthError(null);

    try {
      const storedSession = readStoredSession();
      updateSession(storedSession);
      setAuthChecked(true);
      return storedSession.isAuthenticated;
    } finally {
      setIsLoadingAuth(false);
    }
  }, [updateSession]);

  const login = useCallback(async ({ email, password }) => {
    setIsLoadingAuth(true);
    setAuthError(null);

    const normalizedEmail = email?.trim().toLowerCase() ?? '';
    const normalizedPassword = password?.trim() ?? '';

    try {
      if (
        normalizedEmail === credentials.email.toLowerCase() &&
        normalizedPassword === credentials.password
      ) {
        updateSession({
          user: {
            ...DEFAULT_ADMIN_USER,
            email: credentials.email,
          },
          isAuthenticated: true,
        });
        setAuthChecked(true);
        return { success: true };
      }

      updateSession(emptySession);
      return {
        success: false,
        error: 'Invalid email or password.',
      };
    } finally {
      setIsLoadingAuth(false);
    }
  }, [credentials, updateSession]);

  const changePassword = useCallback(async ({ oldPassword, newPassword, confirmPassword }) => {
    setIsLoadingAuth(true);
    setAuthError(null);

    const normalizedOldPassword = oldPassword?.trim() ?? '';
    const normalizedNewPassword = newPassword?.trim() ?? '';
    const normalizedConfirmPassword = confirmPassword?.trim() ?? '';

    try {
      if (!normalizedOldPassword || !normalizedNewPassword || !normalizedConfirmPassword) {
        return { success: false, error: 'All password fields are required.' };
      }

      if (normalizedOldPassword !== credentials.password) {
        return { success: false, error: 'Old password is incorrect.' };
      }

      if (normalizedNewPassword.length < 6) {
        return { success: false, error: 'New password must be at least 6 characters.' };
      }

      if (normalizedNewPassword !== normalizedConfirmPassword) {
        return { success: false, error: 'New password and confirm password do not match.' };
      }

      if (normalizedNewPassword === normalizedOldPassword) {
        return { success: false, error: 'New password must be different from old password.' };
      }

      const nextCredentials = {
        ...credentials,
        password: normalizedNewPassword,
      };

      setCredentials(nextCredentials);
      writeStoredCredentials(nextCredentials);

      return { success: true };
    } finally {
      setIsLoadingAuth(false);
    }
  }, [credentials]);

  const logout = useCallback(() => {
    updateSession(emptySession);
    setAuthError(null);
    setAuthChecked(true);
  }, [updateSession]);

  const navigateToLogin = useCallback(() => {
    if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
      window.location.assign('/login');
    }
  }, []);

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated, 
      isLoadingAuth,
      isLoadingPublicSettings,
      authError,
      appPublicSettings,
      authChecked,
      login,
      changePassword,
      logout,
      navigateToLogin,
      checkUserAuth,
      checkAppState,
      devCredentials: credentials,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
