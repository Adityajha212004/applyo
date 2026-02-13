import { NextResponse } from "next/server"

export async function GET() {
  const response = NextResponse.redirect(
    `https://${process.env.NEXT_PUBLIC_AUTH0_DOMAIN}/v2/logout?client_id=${process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID}&returnTo=${process.env.AUTH0_BASE_URL || "http://localhost:3000"}`,
  )

  response.cookies.delete("auth0_token")
  response.cookies.delete("auth0_user")

  return response
}
