import { getServerSession } from "next-auth/next"
import { authOptions } from "./auth-config"

export async function getServerAuthSession() {
  return await getServerSession(authOptions)
}
