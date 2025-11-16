import { useState } from "react";

export default function Education() {
  const [education, setEducation] = useState({
    title: "",
    firstname: "",
    lastname: "",
    email: "",
    completion: "",
    description: ""
  });

  const handleChange = (e) => {
    setEducation({ ...education, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/api/qualifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(education),
      });

      alert("Education Saved!");
    } catch (err) {
      alert("Error saving education");
    }
  };

  return (
    <section style={{ maxWidth: 600, margin: "40px auto" }}>
      <h2>Add Education</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <input name="title" placeholder="Title" onChange={handleChange} />
        <input name="firstname" placeholder="First Name" onChange={handleChange} />
        <input name="lastname" placeholder="Last Name" onChange={handleChange} />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} />
        <input name="completion" type="date" onChange={handleChange} />
        <textarea name="description" placeholder="Description" onChange={handleChange}></textarea>

        <button type="submit" style={{ padding: "10px", background: "blue", color: "white" }}>
          Save
        </button>
      </form>
    </section>
  );
}