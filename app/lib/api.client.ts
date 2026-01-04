 


// app/lib/api.client.ts
export async function apiFetchClient<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const token = localStorage.getItem("accessToken")

  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(options?.headers || {}),
    },
  })

  const json = await res.json()

  if (!res.ok) {
    throw new Error(json.message || "API Error")
  }

  return json
}
