 
import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'http://localhost:8080/api/students'

function App() {
  const [students, setStudents] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [course, setCourse] = useState('')
  const [editId, setEditId] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const fetchStudents = async () => {
    try {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('Failed to fetch students')
      const data = await response.json()
      setStudents(data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()

    const student = { name, email, course }

    try {
      const response = await fetch(
        editId ? `${API_URL}/${editId}` : API_URL,
        {
          method: editId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(student)
        }
      )

      if (!response.ok) throw new Error('Operation failed')

      setName('')
      setEmail('')
      setCourse('')
      setEditId(null)
      fetchStudents()
    } catch (error) {
      alert('Something went wrong: ' + error.message)
    }
  }

  const handleEdit = (student) => {
    setEditId(student.id)
    setName(student.name)
    setEmail(student.email)
    setCourse(student.course)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) {
      return
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) throw new Error('Delete failed')

      if (editId === id) {
        setEditId(null)
        setName('')
        setEmail('')
        setCourse('')
      }

      fetchStudents()
    } catch (error) {
      alert(error.message)
    }
  }

  const cancelEdit = () => {
    setEditId(null)
    setName('')
    setEmail('')
    setCourse('')
  }

  const totalCourses = new Set(
    students.map((student) => student.course.trim().toLowerCase())
  ).size

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  )

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2 className="logo">SMS.</h2>

        <p className="menu-title">MENU</p>

        <a href="#dashboard" className="nav-link active">
          <span>▦</span> Dashboard
        </a>

        <a href="#students" className="nav-link">
          <span>♙</span> Students
        </a>

        <a href="#add-student" className="nav-link">
          <span>＋</span> Add Student
        </a>

        <div className="sidebar-footer">
          <p>Student Management</p>
          <small>Admin Dashboard</small>
        </div>
      </aside>

      <main className="main-content" id="dashboard">

        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to Student Management System</p>
          </div>

          <div className="admin-profile">
            <span className="admin-avatar">A</span>
            <span>Admin</span>
          </div>
        </header>

        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon blue">♙</div>
            <div>
              <p>Total Students</p>
              <h2>{students.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">▤</div>
            <div>
              <p>Total Courses</p>
              <h2>{totalCourses}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">✓</div>
            <div>
              <p>System Status</p>
              <h2 className="online-text">Active</h2>
            </div>
          </div>

        </section>

        <section className="form-card" id="add-student">
          <div className="section-heading">
            <h2>{editId ? 'Update Student' : 'Add New Student'}</h2>
            <p>Enter student details below</p>
          </div>

          <form onSubmit={handleSubmit} className="student-form">

            <div className="form-group">
              <label>Student Name</label>
              <input
                type="text"
                placeholder="Enter student name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Course</label>
              <input
                type="text"
                placeholder="Enter course name"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="primary-btn">
                {editId ? 'Update Student' : '＋ Add Student'}
              </button>

              {editId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={cancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>

          </form>
        </section>

        <section className="table-card" id="students">

          <div className="table-heading">
            <div>
              <h2>Student List</h2>
              <p>Manage all registered students</p>
            </div>

            <input
              className="search-input"
              type="search"
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>#{student.id}</td>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>
                        <span className="course-badge">
                          {student.course}
                        </span>
                      </td>
                      <td>
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(student)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(student.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="empty-message">
                      No students found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="table-footer">
            Showing {filteredStudents.length} of {students.length} students
          </p>

        </section>

        <footer className="footer">
          Student Management System © 2027
        </footer>

      </main>
    </div>
  )
}

export default App
