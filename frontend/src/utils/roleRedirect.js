export const getDashboardPathByRole = (role) => {
  switch (role) {
    case 'donor':
      return '/donor/dashboard';
    case 'ngo':
      return '/ngo/dashboard';
    case 'beneficiary':
      return '/beneficiary/dashboard';
    case 'admin':
      return '/admin/dashboard';
    default:
      return '/';
  }
};
