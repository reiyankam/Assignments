
import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addStudent,
  updateStudent,
  deleteStudent,
  markAttendance,
  saveAttendance,
} from "./features/students/studentSlice";
import {
  LayoutDashboard, Users, ClipboardCheck, Search, Plus,
  Pencil, Trash2, Check, X, CalendarDays, TrendingUp,
  UserCheck, UserX, GraduationCap, Menu, Download
} from "lucide-react";
import "./App.css";

function App() {
  const dispatch = useDispatch();
  const students = useSelector((state) => state.students.students);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", roll: "", course: "BCA" });
  const [notice, setNotice] = useState("");

  const present = students.filter((s) => s.present).length;
  const absent = students.length - present;
  const attendanceRate = students.length
    ? Math.round((present / students.length) * 100)
    : 0;

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.roll.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        (filter === "Present" && student.present) ||
        (filter === "Absent" && !student.present);

      return matchesSearch && matchesFilter;
    });
  }, [students, search, filter]);

  const openAddForm = () => {
    setEditing(null);
    setForm({ name: "", roll: "", course: "BCA" });
    setShowForm(true);
  };

  const openEditForm = (student) => {
    setEditing(student);
    setForm({
      name: student.name,
      roll: student.roll,
      course: student.course,
    });
    setShowForm(true);
  };

  const submitForm = (e) => {
    e.preventDefault();

    if (editing) {
      dispatch(updateStudent({ id: editing.id, ...form }));
      setNotice("Student details updated.");
    } else {
      const duplicate = students.some(
        (s) => s.roll.toLowerCase() === form.roll.trim().toLowerCase()
      );
      if (duplicate) {
        setNotice("This roll number already exists.");
        return;
      }
      dispatch(addStudent({
        name: form.name.trim(),
        roll: form.roll.trim(),
        course: form.course,
      }));
      setNotice("Student added successfully.");
    }

    setShowForm(false);
  };

  const removeStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      dispatch(deleteStudent(id));
      setNotice("Student deleted.");
    }
  };

  const saveToday = () => {
    dispatch(saveAttendance());
    setNotice("Today's attendance has been saved.");
  };

  const exportCSV = () => {
    const rows = [
      ["Name", "Roll Number", "Course", "Today's Status", "Classes Attended", "Total Classes", "Attendance %"],
      ...students.map((s) => [
        s.name, s.roll, s.course, s.present ? "Present" : "Absent",
        s.attended, s.total,
        s.total ? `${Math.round((s.attended / s.total) * 100)}%` : "0%",
      ]),
    ];

    const csv = rows.map((row) =>
      row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
    ).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "attendance-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
  });

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <a href="#dashboard" className="brand">
          <span className="brand-icon"><GraduationCap size={24} /></span>
          <span>Attend<span>Ease</span></span>
        </a>

        <p className="menu-label">WORKSPACE</p>
        <a href="#dashboard" className="side-link active"><LayoutDashboard size={18} /> Dashboard</a>
        <a href="#students" className="side-link"><Users size={18} /> Students</a>
        <a href="#attendance" className="side-link"><ClipboardCheck size={18} /> Attendance</a>

        <div className="sidebar-bottom">
          <div className="profile-avatar">AD</div>
          <div><strong>Administrator</strong><small>Attendance Manager</small></div>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div>
            <span className="welcome-label">ACADEMIC MANAGEMENT</span>
            <h1>Attendance Dashboard</h1>
          </div>
          <div className="topbar-right">
            <div className="date-display"><CalendarDays size={17} /> {today}</div>
            <div className="admin-avatar">AD</div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>YOUR CLASSROOM, ORGANIZED</span>
            <h2>Good day, Administrator! 👋</h2>
            <p>Manage your students and keep track of classroom attendance.</p>
          </div>
          <div className="banner-icon"><GraduationCap size={70} /></div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple"><Users size={21} /></div>
            <span>Total Students</span>
            <strong>{students.length}</strong>
            <small>Registered students</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon green"><UserCheck size={21} /></div>
            <span>Present Today</span>
            <strong>{present}</strong>
            <small>Marked as present</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon red"><UserX size={21} /></div>
            <span>Absent Today</span>
            <strong>{absent}</strong>
            <small>Marked as absent</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon orange"><TrendingUp size={21} /></div>
            <span>Attendance Rate</span>
            <strong>{attendanceRate}%</strong>
            <small>Today's attendance</small>
          </div>
        </section>

        <section className="attendance-panel" id="attendance">
          <div className="panel-heading">
            <div>
              <span className="section-label">DAILY RECORD</span>
              <h2>Mark Attendance</h2>
              <p>Update the attendance status for each student.</p>
            </div>
            <button className="save-button" onClick={saveToday}><Check size={17} /> Save Today's Attendance</button>
          </div>

          <div className="attendance-progress">
            <div className="progress-text"><span>Today's attendance</span><strong>{attendanceRate}%</strong></div>
            <div className="progress-track"><div style={{ width: `${attendanceRate}%` }} /></div>
            <div className="progress-legend"><span><i className="present-dot" /> Present: {present}</span><span><i className="absent-dot" /> Absent: {absent}</span></div>
          </div>

          <div className="table-toolbar" id="students">
            <div className="search-field"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by student name or roll no..." /></div>
            <div className="toolbar-actions">
              <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option>All</option><option>Present</option><option>Absent</option>
              </select>
              <button className="export-button" onClick={exportCSV}><Download size={16} /> Export</button>
              <button className="add-student-button" onClick={openAddForm}><Plus size={17} /> Add Student</button>
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>STUDENT</th><th>ROLL NUMBER</th><th>COURSE</th><th>ATTENDANCE</th><th>STATUS TODAY</th><th>ACTIONS</th></tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => {
                  const rate = student.total
                    ? Math.round((student.attended / student.total) * 100)
                    : 0;
                  return (
                    <tr key={student.id}>
                      <td><div className="student-cell"><div className="student-avatar">{student.name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase()}</div><strong>{student.name}</strong></div></td>
                      <td><span className="roll-number">{student.roll}</span></td>
                      <td>{student.course}</td>
                      <td><div className="attendance-cell"><strong>{rate}%</strong><div className="mini-progress"><span style={{ width: `${rate}%` }} /></div></div></td>
                      <td><button className={student.present ? "status present" : "status absent"} onClick={() => dispatch(markAttendance({ id: student.id, present: !student.present }))}><span />{student.present ? "Present" : "Absent"}</button></td>
                      <td><div className="action-buttons"><button title="Edit student" onClick={() => openEditForm(student)}><Pencil size={16} /></button><button title="Delete student" onClick={() => removeStudent(student.id)}><Trash2 size={16} /></button></div></td>
                    </tr>
                  );
                })}
                {filteredStudents.length === 0 && <tr><td colSpan="6" className="no-results">No students found.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="table-footer">Showing {filteredStudents.length} of {students.length} students</div>
        </section>

        <footer className="dashboard-footer">© 2026 AttendEase · Student Attendance Management System</footer>
      </main>

      {showForm && (
        <div className="modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) setShowForm(false); }}>
          <form className="student-modal" onSubmit={submitForm}>
            <div className="modal-heading"><div><span className="section-label">STUDENT RECORD</span><h2>{editing ? "Edit Student" : "Add New Student"}</h2></div><button type="button" onClick={() => setShowForm(false)}><X /></button></div>
            <label>Full Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Enter student name" /></label>
            <label>Roll Number<input required value={form.roll} onChange={(e) => setForm({ ...form, roll: e.target.value })} placeholder="e.g. BCA007" /></label>
            <label>Course<select value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })}><option>BCA</option><option>BBA</option><option>BSc</option><option>MCA</option><option>Other</option></select></label>
            <div className="modal-actions"><button type="button" className="cancel-button" onClick={() => setShowForm(false)}>Cancel</button><button className="add-student-button" type="submit">{editing ? "Save Changes" : "Add Student"}</button></div>
          </form>
        </div>
      )}

      {notice && <div className="notice"><Check size={17} /> {notice}<button onClick={() => setNotice("")}><X size={16} /></button></div>}
    </div>
  );
}

export default App;
