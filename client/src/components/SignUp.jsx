import { useState } from "react"
import { apiSignup } from "../api"

export default function SignUp() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  })
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setMessage("")

    try {
      const res = await apiSignup(form)
      if (res.error) {
        setError(res.error)
      } else {
        setMessage("Account created! You can now sign in.")
        setForm({ name: "", email: "", password: "" })
      }
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section
      style={{
        maxWidth: 480,
        margin: "80px auto",
        padding: 24,
        background: "#ffffff",
        borderRadius: 12,
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      <h2 style={{ marginBottom: 16, color: "#1e3a8a" }}>Sign Up</h2>

      <form
        onSubmit={handleSubmit}
        style={{ display: "grid", gap: 12, textAlign: "left" }}
      >
        <label>
          Name
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            style={{ width: "100%", padding: 8, marginTop: 4 }}
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            style={{ width: "100%", padding: 8, marginTop: 4 }}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            style={{ width: "100%", padding: 8, marginTop: 4 }}
            required
          />
        </label>

        <button
          type="submit"
          style={{
            marginTop: 8,
            padding: "10px 16px",
            background: "#1e3a8a",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Create account
        </button>
      </form>

      {message && (
        <p style={{ marginTop: 12, color: "#16a34a" }}>{message}</p>
      )}
      {error && <p style={{ marginTop: 12, color: "#dc2626" }}>{error}</p>}
    </section>
  )
}
