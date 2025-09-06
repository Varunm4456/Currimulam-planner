import React, { useState } from "react";

export default function StudentForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    course: "",
    year: "",
    subjects: "",
    weekly_hours: "",
  });
  const [error, setError] = useState("");

  // Simple validation example
  const validate = () => {
    if (
      !formData.name.trim() ||
      !formData.dob.trim() ||
      !formData.course.trim() ||
      !formData.year.trim() ||
      !formData.weekly_hours.trim()
    ) {
      setError("Please fill all required fields.");
      return false;
    }
    if (isNaN(formData.weekly_hours) || formData.weekly_hours <= 0) {
      setError("Weekly hours must be a positive number.");
      return false;
    }
    setError("");
    return true;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // For subjects, we expect a comma separated list -> convert to array
    const dataToSubmit = {
      ...formData,
      subjects: formData.subjects.split(",").map((s) => s.trim()),
      weekly_hours: Number(formData.weekly_hours),
    };

    onSubmit(dataToSubmit);
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.title}>Student Information</h2>

        {error && <div style={styles.error}>{error}</div>}

        <label style={styles.label} htmlFor="name">
          Full Name<span style={{ color: "red" }}> *</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="John Doe"
          style={styles.input}
          required
        />

        <label style={styles.label} htmlFor="dob">
          Date of Birth<span style={{ color: "red" }}> *</span>
        </label>
        <input
          type="date"
          id="dob"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <label style={styles.label} htmlFor="course">
          Course<span style={{ color: "red" }}> *</span>
        </label>
        <input
          type="text"
          id="course"
          name="course"
          value={formData.course}
          onChange={handleChange}
          placeholder="e.g. Computer Science"
          style={styles.input}
          required
        />

        <label style={styles.label} htmlFor="year">
          Year<span style={{ color: "red" }}> *</span>
        </label>
        <input
          type="number"
          id="year"
          name="year"
          value={formData.year}
          onChange={handleChange}
          placeholder="e.g. 3"
          style={styles.input}
          min="1"
          max="10"
          required
        />

        <label style={styles.label} htmlFor="subjects">
          Subjects (comma separated)
        </label>
        <input
          type="text"
          id="subjects"
          name="subjects"
          value={formData.subjects}
          onChange={handleChange}
          placeholder="Math, Physics, Chemistry"
          style={styles.input}
        />

        <label style={styles.label} htmlFor="weekly_hours">
          Weekly Study Hours<span style={{ color: "red" }}> *</span>
        </label>
        <input
          type="number"
          id="weekly_hours"
          name="weekly_hours"
          value={formData.weekly_hours}
          onChange={handleChange}
          placeholder="e.g. 20"
          style={styles.input}
          min="1"
          max="168"
          required
        />

        <button type="submit" style={styles.button}>
          Generate Curriculum
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #2196f3 0%, #21cbf3 100%)",
    padding: "2rem",
  },
  form: {
    backgroundColor: "#fff",
    padding: "2.5rem 3rem",
    borderRadius: "14px",
    boxShadow: "0 12px 40px rgba(33, 203, 243, 0.3)",
    maxWidth: "400px",
    width: "100%",
    display: "flex",
    flexDirection: "column",
  },
  title: {
    marginBottom: "2rem",
    fontWeight: "700",
    fontSize: "2rem",
    color: "#0d47a1",
    textAlign: "center",
  },
  label: {
    marginBottom: "0.5rem",
    fontWeight: "600",
    color: "#0d47a1",
  },
  input: {
    padding: "0.75rem 1rem",
    marginBottom: "1.25rem",
    borderRadius: "8px",
    border: "1.5px solid #90caf9",
    fontSize: "1rem",
    outline: "none",
    transition: "border-color 0.3s ease",
  },
  button: {
    backgroundColor: "#1976d2",
    color: "#fff",
    padding: "0.85rem",
    fontWeight: "700",
    fontSize: "1.1rem",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
  error: {
    color: "#d32f2f",
    marginBottom: "1rem",
    fontWeight: "600",
    textAlign: "center",
  },
};
