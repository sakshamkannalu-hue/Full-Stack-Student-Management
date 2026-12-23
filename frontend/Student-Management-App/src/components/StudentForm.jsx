import React from "react";
import { useEffect, useState } from "react";
import { UserPlus, Save, X } from "lucide-react";

const initialForm = { name: "", email: "", phone: "", age: "", course: "", gender: "" };

export default function StudentForm({ onSubmit, editingStudent, onCancel }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(editingStudent ? { ...editingStudent, age: String(editingStudent.age) } : initialForm);
    setErrors({});
  }, [editingStudent]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Student name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email address";
    if (!/^[6-9]\d{9}$/.test(form.phone)) next.phone = "Enter a valid 10-digit Indian mobile number";
    if (!form.age || Number(form.age) < 16 || Number(form.age) > 60) next.age = "Age must be between 16 and 60";
    if (!form.course) next.course = "Please select a course";
    if (!form.gender) next.gender = "Please select gender";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;
    onSubmit({ ...form, name: form.name.trim(), email: form.email.trim(), age: Number(form.age) });
    setForm(initialForm);
    setErrors({});
  }

  return (
    <section className="panel form-panel">
      <div className="section-heading">
        <div className="heading-icon">{editingStudent ? <Save size={21} /> : <UserPlus size={21} />}</div>
        <div><h2>{editingStudent ? "Edit Student" : "Register New Student"}</h2><p>{editingStudent ? "Update student information" : "Enter student details to register"}</p></div>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group"><label htmlFor="name">Full Name *</label><input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Enter full name" />{errors.name && <small className="error">{errors.name}</small>}</div>
          <div className="form-group"><label htmlFor="email">Email Address *</label><input id="email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="student@example.com" />{errors.email && <small className="error">{errors.email}</small>}</div>
          <div className="form-group"><label htmlFor="phone">Phone Number *</label><input id="phone" type="tel" name="phone" maxLength={10} value={form.phone} onChange={handleChange} placeholder="10-digit mobile number" />{errors.phone && <small className="error">{errors.phone}</small>}</div>
          <div className="form-group"><label htmlFor="age">Age *</label><input id="age" type="number" name="age" min="16" max="60" value={form.age} onChange={handleChange} placeholder="Enter age" />{errors.age && <small className="error">{errors.age}</small>}</div>
          <div className="form-group"><label htmlFor="course">Course *</label><select id="course" name="course" value={form.course} onChange={handleChange}><option value="">Select Course</option><option>Information Technology</option><option>Computer Engineering</option><option>Computer Science</option><option>Electronics Engineering</option><option>Mechanical Engineering</option><option>Civil Engineering</option><option>Artificial Intelligence</option></select>{errors.course && <small className="error">{errors.course}</small>}</div>
          <div className="form-group"><label htmlFor="gender">Gender *</label><select id="gender" name="gender" value={form.gender} onChange={handleChange}><option value="">Select Gender</option><option>Male</option><option>Female</option><option>Other</option></select>{errors.gender && <small className="error">{errors.gender}</small>}</div>
        </div>
        <div className="form-actions">
          {editingStudent && <button type="button" className="btn btn-secondary" onClick={onCancel}><X size={17} /> Cancel</button>}
          <button type="submit" className="btn btn-primary">{editingStudent ? <Save size={17} /> : <UserPlus size={17} />}{editingStudent ? "Update Student" : "Register Student"}</button>
        </div>
      </form>
    </section>
  );
}
