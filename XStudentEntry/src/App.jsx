import { useState } from 'react'
import './App.css'

export default function App() {
  const [form, setForm] = useState({ name: "", age: "", grade: "" });
  const [errors, setErrors] = useState({});
  const [students, setStudents] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: "" }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = "Name is required";
    const ageNum = Number(form.age);
    if (!form.age) er.age = "Age is required";
    else if (Number.isNaN(ageNum) || ageNum < 3 || ageNum > 25)
      er.age = "Age must be between 3 and 25";
    if (!form.grade) er.grade = "Select a grade";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStudents((s) => [
      ...s,
      { id: Date.now(), name: form.name.trim(), age: Number(form.age), grade: form.grade },
    ]);
    setForm({ name: "", age: "", grade: "" });
  };

  const removeStudent = (id) => {
    setStudents((s) => s.filter((x) => x.id !== id));
  };

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Student Entry Form</h1>
        <p className="sub">Add students and review the list below.</p>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="e.g. MS Dhoni"
              value={form.name}
              onChange={handleChange}
              aria-invalid={!!errors.name}
              aria-describedby="name-err"
            />
            {errors.name && (
              <span id="name-err" className="err">
                {errors.name}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              name="age"
              type="number"
              placeholder="e.g. 14"
              value={form.age}
              onChange={handleChange}
              min={3}
              max={25}
              aria-invalid={!!errors.age}
              aria-describedby="age-err"
            />
            {errors.age && (
              <span id="age-err" className="err">
                {errors.age}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="grade">Grade</label>
            <select
              id="grade"
              name="grade"
              value={form.grade}
              onChange={handleChange}
              aria-invalid={!!errors.grade}
              aria-describedby="grade-err"
            >
              <option value="">Select grade</option>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((g) => (
                <option key={g} value={g}>{`Class ${g}`}</option>
              ))}
            </select>
            {errors.grade && (
              <span id="grade-err" className="err">
                {errors.grade}
              </span>
            )}
          </div>

          <div className="actions">
            <button type="submit" className="btn primary">
              Add Student
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => setForm({ name: "", age: "", grade: "" })}
            >
              Clear
            </button>
          </div>
        </form>

        <div className="table-wrap">
          {students.length === 0 ? (
            <div className="empty">No students added yet.</div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th style={{ width: "45%" }}>Name</th>
                  <th style={{ width: "15%" }}>Age</th>
                  <th style={{ width: "20%" }}>Grade</th>
                  <th style={{ width: "20%" }} />
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>{s.age}</td>
                    <td>{`Class ${s.grade}`}</td>
                    <td>
                      <button
                        className="btn danger"
                        onClick={() => removeStudent(s.id)}
                        aria-label={`Remove ${s.name}`}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

