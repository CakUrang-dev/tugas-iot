import {
    Auth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
    User
} from 'firebase/auth';

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}

/**
 * Get user-friendly error message from Firebase error code
 */
export function getErrorMessage(error: any): string {
  const code = error?.code || '';
  
  const errorMessages: Record<string, string> = {
    'auth/email-already-in-use': 'This email is already registered',
    'auth/invalid-email': 'Invalid email address',
    'auth/weak-password': 'Password is too weak (min 6 characters)',
    'auth/user-not-found': 'No account found with this email',
    'auth/wrong-password': 'Incorrect password',
    'auth/too-many-requests': 'Too many failed attempts. Try again later',
    'auth/account-exists-with-different-credential': 'Account already exists',
    'auth/operation-not-allowed': 'Operation not allowed. Please contact support',
    'auth/network-request-failed': 'Network error. Check your connection',
  };

  return errorMessages[code] || error?.message || 'An error occurred. Please try again.';
}

/**
 * Register a new user with email and password
 */
export async function registerUser(
  auth: Auth,
  email: string,
  password: string,
  displayName?: string
): Promise<User> {
  try {
    // Validate inputs
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    // Create user account
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    
    // Update profile with display name if provided
    if (displayName && displayName.trim()) {
      await updateProfile(userCredential.user, { displayName });
    }
    
    console.log('User registered:', userCredential.user.email);
    return userCredential.user;
  } catch (error: any) {
    console.error('Registration error:', error);
    throw new Error(getErrorMessage(error));
  }
}

/**
 * Login user with email and password
 */
export async function loginUser(
  auth: Auth,
  email: string,
  password: string
): Promise<User> {
  try {
    // Validate inputs
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    // Sign in user
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log('User logged in:', userCredential.user.email);
    return userCredential.user;
  } catch (error: any) {
    console.error('Login error:', error);
    throw new Error(getErrorMessage(error));
  }
}

/**
 * Logout current user
 */
export async function logoutUser(auth: Auth): Promise<void> {
  try {
    await signOut(auth);
    console.log('User logged out');
  } catch (error: any) {
    console.error('Logout error:', error);
    throw new Error(getErrorMessage(error));
  }
}

/**
 * Get current authenticated user
 */
export function getCurrentUser(auth: Auth): AuthUser | null {
  const user = auth.currentUser;
  if (user) {
    return {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
    };
  }
  return null;
}

/**
 * Update user profile information
 */
export async function updateUserProfile(
  auth: Auth,
  updates: { displayName?: string; photoURL?: string }
): Promise<void> {
  try {
    if (auth.currentUser) {
      await updateProfile(auth.currentUser, updates);
      console.log('Profile updated');
    }
  } catch (error: any) {
    console.error('Profile update error:', error);
    throw new Error(getErrorMessage(error));
  }
}
