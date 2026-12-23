import React from "react";
import { Search, Users } from "lucide-react";
import StudentCard from "./StudentCard.jsx";

export default function StudentList({ students, search, setSearch, onEdit, onDelete }) {
  return (
    <section className="panel list-panel">
      <div className="list-heading"><div><h2>Registered Students</h2><p>Manage all your registered students</p></div><span className="count-badge"><Users size={15} />{students.length} Students</span></div>
      <div className="search-box"><Search size={19} /><input aria-label="Search students" placeholder="Search by name, email, phone or course..." value={search} onChange={(event) => setSearch(event.target.value)} /></div>
      {students.length > 0 ? <div className="student-list">{students.map((student) => <StudentCard key={student.id} student={student} onEdit={onEdit} onDelete={onDelete} />)}</div> : <div className="empty-state"><Users size={42} /><h3>No students found</h3><p>Register a new student or try another search.</p></div>}
    </section>
  );
}
