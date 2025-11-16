import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      alert("Contact Saved!");
      console.log(data);

    } catch (err) {
      console.error(err);
      alert("Error saving contact");
    }
  };

  return (
    <section style={{ maxWidth: 600, margin: "40px auto" }}>
      <h2>Contact Me</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <input name="firstname" placeholder="First Name" onChange={handleChange} />
        <input name="lastname" placeholder="Last Name" onChange={handleChange} />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} />

        <button type="submit" style={{ padding: "10px", background: "blue", color: "white" }}>
          Submit
        </button>
      </form>
    </section>
  );
}