import { useState } from "react"
import { apiCreateContact } from "../api"
import { useAuth } from "../context/AuthContext"   

export default function Contact() {
  const { isAdmin } = useAuth()                   

  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    contactNumber: "",
    message: "",
  })

  const [status, setStatus] = useState("")
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus("")
    setError("")

    try {
      await apiCreateContact({
        firstname: form.firstname,
        lastname: form.lastname,
        email: form.email,
        message: form.message,
        contactNumber: form.contactNumber,
      })

      setStatus("Thank you for reaching out! Your message has been sent.")
      setForm({
        firstname: "",
        lastname: "",
        email: "",
        contactNumber: "",
        message: "",
      })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section
      style={{
        maxWidth: 720,
        margin: "60px auto",
        padding: 24,
        background: "#ffffff",
        borderRadius: 12,
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      <h2 style={{ fontSize: "2rem", marginBottom: 16, color: "#1e3a8a" }}>
        Contact Me
      </h2>

      <div style={{ marginBottom: 20, color: "#475569" }}>
        <p>Email: benjamin.nguyen@example.com</p>
        <p>Location: Toronto, ON, Canada</p>
      </div>

      {isAdmin ? (
        <form
          onSubmit={handleSubmit}
          style={{
            display: "grid",
            gap: 12,
            textAlign: "left",
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            <label style={{ flex: 1 }}>
              First Name
              <input
                name="firstname"
                value={form.firstname}
                onChange={handleChange}
                style={{ width: "100%", padding: 8, marginTop: 4 }}
                required
              />
            </label>

            <label style={{ flex: 1 }}>
              Last Name
              <input
                name="lastname"
                value={form.lastname}
                onChange={handleChange}
                style={{ width: "100%", padding: 8, marginTop: 4 }}
                required
              />
            </label>
          </div>

          <label>
            Contact Number
            <input
              name="contactNumber"
              value={form.contactNumber}
              onChange={handleChange}
              style={{ width: "100%", padding: 8, marginTop: 4 }}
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
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={4}
              style={{ width: "100%", padding: 8, marginTop: 4, resize: "vertical" }}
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
            Send message
          </button>
        </form>
      ) : (
        <p style={{ marginTop: 20, color: "#64748b" }}>
          You can view my contact info, but only admins can submit messages.
        </p>
      )}

      {status && (
        <p style={{ marginTop: 12, color: "#16a34a" }}>{status}</p>
      )}
      {error && <p style={{ marginTop: 12, color: "#dc2626" }}>{error}</p>}
    </section>
  )
}
