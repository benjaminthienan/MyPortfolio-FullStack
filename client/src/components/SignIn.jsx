import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function SignIn() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ email: "", password: "" })
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    try {
      await login(form.email, form.password)
      navigate("/") // back to Home after login
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section
      style={{
        maxWidth: 420,
        margin: "80px auto",
        padding: 24,
        background: "#ffffff",
        borderRadius: 12,
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      <h2 style={{ marginBottom: 16, color: "#1e3a8a" }}>Sign In</h2>

      <form
        onSubmit={handleSubmit}
        style={{ display: "grid", gap: 12, textAlign: "left" }}
      >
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
          Sign in
        </button>
      </form>

      {error && <p style={{ marginTop: 12, color: "#dc2626" }}>{error}</p>}
    </section>
  )
}
