import React from "react";
import { Pencil, Trash2, Mail, Phone, GraduationCap } from "lucide-react";

export default function StudentCard({ student, onEdit, onDelete }) {
  const initials = student.name.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div className="student-row">
      <div className="student-profile"><div className="avatar">{initials}</div><div><h3>{student.name}</h3><span className="student-id">ID: {student.id}</span></div></div>
      <div className="student-info"><span className="mobile-label">Email</span><p><Mail size={15} /> {student.email}</p></div>
      <div className="student-info"><span className="mobile-label">Phone</span><p><Phone size={15} /> {student.phone}</p></div>
      <div className="student-info"><span className="mobile-label">Course</span><p><GraduationCap size={16} /> {student.course}</p></div>
      <div className="student-actions">
        <button className="action-btn edit-btn" onClick={() => onEdit(student)} title="Edit student" aria-label={`Edit ${student.name}`}><Pencil size={17} /></button>
        <button className="action-btn delete-btn" onClick={() => onDelete(student.id)} title="Delete student" aria-label={`Delete ${student.name}`}><Trash2 size={17} /></button>
      </div>
    </div>
  );
}
