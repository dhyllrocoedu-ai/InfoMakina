import type { Href } from 'expo-router';

export const routes = {
  home: '/(tabs)' as Href,
  login: '/(auth)/login' as Href,
  register: '/(auth)/register' as Href,
  forgotPassword: '/(auth)/forgot-password' as Href,
  verifyEmail: '/(auth)/verify-email' as Href,
  changePassword: '/(tabs)/change-password' as Href,
  detail: (id: string) => `/detail/${id}` as Href,
};
