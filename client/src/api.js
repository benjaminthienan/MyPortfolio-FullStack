// src/api.js
const API_BASE =
  import.meta.env.VITE_API_BASE || "http://localhost:3000"

// ---------- AUTH ----------
export async function apiSignup(user) {
  const res = await fetch(`${API_BASE}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  })
  return res.json()
}

export const createUser = async (userData) => {
  try {
    const res = await fetch("http://localhost:3000/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData)
    })

    return await res.json()
  } catch (err) {
    return { error: err.message }
  }
}

export async function apiSignin(credentials) {
  const res = await fetch(`${API_BASE}/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
    credentials: "include", // send cookies
  })

  const data = await res.json()
  if (!res.ok) {
    throw new Error(data.error || "Signin failed")
  }
  return data // { token, user }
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
