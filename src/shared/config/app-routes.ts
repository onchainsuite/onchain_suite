export const publicRoutes = {
  HOME: "/",
} as const;

export const AUTH_ROUTES = {
  LOGIN: "/auth/signin",
  REGISTER: "/auth/signup",
  FORGOT_PASSWORD: "/auth/forgot-password",
  RESET_PASSWORD: "/auth/reset-password",
  VERIFY_ACCOUNT: "/auth/verify-account",
  ONBOARDING: "/onboarding",
} as const;

export const PRIVATE_ROUTES = {
  HOME: "/home",
  CAMPAIGNS: "/campaigns",
  NEW_CAMPAIGN: "/campaigns/new",
  CAMPAIGN: (id: string | number) => `/campaigns/${id}`,
  EDIT_CAMPAIGN: (id: string | number) => `/campaigns/${id}/edit`,
  AUTOMATIONS: "/automations",
  NEW_AUTOMATION: "/automations/new",
  AUTOMATION: (id: string | number) => `/automations/${id}` as const,
  EDIT_AUTOMATION: (id: string | number) => `/automations/${id}/edit` as const,
  AUDIENCE: "/audience",
  SEGMENTS: "/audience/segments",
  NEW_SEGMENT: "/audience/segments/new",
  COMMUNITY: "/community",
  SEGMENT: (id: string | number) => `/audience/segments/${id}` as const,
  EDIT_SEGMENT: (id: string | number) =>
    `/audience/segments/${id}/edit` as const,
  ANALYTICS: "/analytics",
  ADVANCED_ANALYTICS: "/analytics/advanced",
  BILLING: "/billing",
  NOTIFICATIONS: "/notifications",
  PROFILE: "/profile",
  SETTINGS: "/settings",
} as const;
