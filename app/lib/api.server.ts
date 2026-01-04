 

// app/lib/api.server.ts
import { cookies } from "next/headers"

export async function apiFetchServer<T>(url: string): Promise<T> {
  const cookieStore = cookies()
  const token = (await cookieStore).get("accessToken")?.value

  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    cache: "no-store",
  })

  const contentType = res.headers.get("content-type")

  if (!contentType?.includes("application/json")) {
    const text = await res.text()
    throw new Error(text) // backend error 그대로 দেখাবে
  }

  const json = await res.json()

  if (!res.ok) {
    throw new Error(json.message || "API Error")
  }

  return json
}
