
import React, { useEffect, useMemo, useState } from "react";
import { Users, UserPlus, GraduationCap, ClipboardList } from "lucide-react";
import Navbar from "./components/Navbar.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";

const API_URL = "https://full-stack-student-management-production.up.railway.app/api/students";

export default function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch students from MySQL through the backend API
  async function fetchStudents() {
    try {
      setError("");
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch students");
      }

      const data = await response.json();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  // Search students
  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return students;

    return students.filter((student) =>
      [student.name, student.email, student.phone, student.course].some(
        (value) => String(value ?? "").toLowerCase().includes(query)
      )
    );
  }, [students, search]);

  // Register or update student
  async function handleSubmit(studentData) {
    try {
      const url = editingStudent
        ? `${API_URL}/${editingStudent.id}`
        : API_URL;

      const method = editingStudent ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(studentData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || result.error || "Operation failed");
      }

      window.alert(
        editingStudent
          ? "Student updated successfully!"
          : "Student registered successfully!"
      );

      setEditingStudent(null);
      await fetchStudents();
    } catch (err) {
      window.alert(err.message);
    }
  }

  // Delete student
  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || result.error || "Delete failed");
      }

      if (editingStudent?.id === id) {
        setEditingStudent(null);
      }

      window.alert("Student deleted successfully!");
      await fetchStudents();
    } catch (err) {
      window.alert(err.message);
    }
  }

  function handleEdit(student) {
    setEditingStudent(student);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const maleCount = students.filter(
    (student) => student.gender === "Male"
  ).length;

  const femaleCount = students.filter(
    (student) => student.gender === "Female"
  ).length;

  const courseCount = new Set(
    students.map((student) => student.course)
  ).size;

  return (
    <div className="app">
      <Navbar />

      <main className="container">
        <div className="welcome-section">
          <div>
            <span className="eyebrow">STUDENT ADMINISTRATION</span>
            <h1>Student Management Dashboard</h1>
            <p>Register, organize and manage your students in one place.</p>
          </div>
          <div className="welcome-icon">
            <GraduationCap size={42} />
          </div>
        </div>

        <div className="stats-grid">
          <StatCard icon={<Users size={23} />} label="Total Students" value={students.length} color="purple" />
          <StatCard icon={<UserPlus size={23} />} label="Male Students" value={maleCount} color="blue" />
          <StatCard icon={<GraduationCap size={23} />} label="Female Students" value={femaleCount} color="pink" />
          <StatCard icon={<ClipboardList size={23} />} label="Courses" value={courseCount} color="orange" />
        </div>

        {loading && <p>Loading students...</p>}

        {error && <p style={{ color: "red" }}>{error}</p>}

        <StudentForm
          onSubmit={handleSubmit}
          editingStudent={editingStudent}
          onCancel={() => setEditingStudent(null)}
        />

        <StudentList
          students={filteredStudents}
          search={search}
          setSearch={setSearch}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <footer className="footer">
          <p>© {new Date().getFullYear()} EduManage | Student Registration & Management System</p>
          <span>Built with React.js</span>
        </footer>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div>
        <span>{label}</span>
        <h2>{value}</h2>
      </div>
    </div>
  );
}
