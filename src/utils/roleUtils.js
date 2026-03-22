// Utilitaires pour la gestion des rôles et redirections

export const USER_ROLES = {
  ADMIN: 'admin',
  CLIENT: 'client',
  GUIDE: 'guide',
  DRIVER: 'driver'
};

export const getRoleRedirectPath = (user) => {
  if (!user || !user.role) {
    return '/dashboard'; // Par défaut
  }

  switch (user.role) {
    case USER_ROLES.ADMIN:
      return '/admin';
    case USER_ROLES.GUIDE:
    case USER_ROLES.DRIVER:
      return '/dashboard'; // Dashboard employé
    case USER_ROLES.CLIENT:
    default:
      return '/dashboard'; // Dashboard client
  }
};

export const isAdmin = (user) => {
  return user && user.role === USER_ROLES.ADMIN;
};

export const isEmployee = (user) => {
  return user && (user.role === USER_ROLES.GUIDE || user.role === USER_ROLES.DRIVER);
};

export const isClient = (user) => {
  return user && user.role === USER_ROLES.CLIENT;
};

export const getRoleDisplayName = (role) => {
  switch (role) {
    case USER_ROLES.ADMIN:
      return 'Administrateur';
    case USER_ROLES.GUIDE:
      return 'Guide';
    case USER_ROLES.DRIVER:
      return 'Chauffeur';
    case USER_ROLES.CLIENT:
    default:
      return 'Client';
  }
};

export const canAccessRoute = (user, route) => {
  if (!user) return false;

  // Routes admin uniquement
  const adminRoutes = ['/admin'];
  if (adminRoutes.some(adminRoute => route.startsWith(adminRoute))) {
    return isAdmin(user);
  }

  // Routes protégées (nécessitent authentification)
  const protectedRoutes = ['/dashboard', '/profile', '/bookings'];
  return protectedRoutes.some(protectedRoute => route.startsWith(protectedRoute));
};

export const redirectBasedOnRole = (user, navigate) => {
  const redirectPath = getRoleRedirectPath(user);
  console.log(`🔄 Redirecting ${user.role} to ${redirectPath}`);
  navigate(redirectPath, { replace: true });
};
