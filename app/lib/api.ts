// import { getAuthToken } from "./auth"

// export async function apiFetch<T>(
//   url: string,
//   options: RequestInit = {}
// ): Promise<T> {
//   const token = getAuthToken()

//   const res = await fetch(url, {
//     ...options,
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${token}`,
//       ...options.headers,
//     },
//   })

//   if (!res.ok) {
//     const err = await res.json()
//     throw new Error(err.message || "API Error")
//   }

//   return res.json()
// }

// export async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
//   const res = await fetch(url, {
//     ...options,
//     headers: {
//       "Content-Type": "application/json",
//       ...(options?.headers || {}),
//     },
//     cache: "no-store",
//   })

//   const contentType = res.headers.get("content-type")

//   if (!contentType?.includes("application/json")) {
//     const text = await res.text()
//     throw new Error(`API did not return JSON: ${text.slice(0, 120)}`)
//   }

//   const data = await res.json()

//   if (!res.ok) {
//     throw new Error(data?.message || "API Error")
//   }

//   return data
// }


export async function apiFetch(
  url: string,
  options: RequestInit = {}
) {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("accessToken")
      : null;

  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}
