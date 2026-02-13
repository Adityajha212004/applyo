import { NextResponse } from "next/server"
import { auth0Config } from "@/lib/auth0"

export async function GET() {
  const loginUrl = new URL(`https://${auth0Config.domain}/authorize`)
  loginUrl.searchParams.append("client_id", auth0Config.clientId)
  loginUrl.searchParams.append("redirect_uri", auth0Config.redirectUri)
  loginUrl.searchParams.append("response_type", "code")
  loginUrl.searchParams.append("scope", "openid profile email")
  loginUrl.searchParams.append("state", Math.random().toString(36).substr(2, 9))

  return NextResponse.redirect(loginUrl.toString())
}
