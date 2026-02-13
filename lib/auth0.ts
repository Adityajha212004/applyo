// Auth0 client configuration
export const auth0Config = {
  domain: process.env.NEXT_PUBLIC_AUTH0_DOMAIN!,
  clientId: process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID!,
  clientSecret: process.env.AUTH0_CLIENT_SECRET!,
  baseURL: process.env.AUTH0_BASE_URL || "http://localhost:3000",
  redirectUri: `${process.env.AUTH0_BASE_URL || "http://localhost:3000"}/api/auth/callback`,
  postLogoutRedirectUri: process.env.AUTH0_BASE_URL || "http://localhost:3000",
}

export const auth0ManagementConfig = {
  domain: process.env.NEXT_PUBLIC_AUTH0_DOMAIN!,
  clientId: process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID!,
  clientSecret: process.env.AUTH0_CLIENT_SECRET!,
}
