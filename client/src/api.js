const API_BASE = import.meta.env.VITE_API_BASE

if (!API_BASE) {
  console.error("VITE_API_BASE is not defined")
}

// ---------- AUTH ----------
export async function apiSignup(user) {
  const res = await fetch(`${API_BASE}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  })

  const data = await res.json()
  if (!res.ok) {
    throw new Error(data.error || "Signup failed")
  }
  return data
}

export async function apiSignin(credentials) {
  const res = await fetch(`${API_BASE}/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
    credentials: "include",
  })

  const data = await res.json()
  if (!res.ok) {
    throw new Error(data.error || "Signin failed")
  }
  return data
}

export async function apiSignout() {
  await fetch(`${API_BASE}/auth/signout`, {
    method: "GET",
    credentials: "include",
  })
}

// ---------- CONTACT ----------
export async function apiCreateContact(contact) {
  const res = await fetch(`${API_BASE}/api/contacts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(contact),
  })

  const data = await res.json()
  if (!res.ok) {
    throw new Error(data.error || "Could not submit contact")
  }
  return data
}
