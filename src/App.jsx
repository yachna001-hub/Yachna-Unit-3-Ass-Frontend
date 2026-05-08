import { useState } from "react";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [dark, setDark] = useState(false);

  // ✅ ADDED (NEW FLOW ONLY)
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: ""
  });

  const marks = [
    { subject: "Mathematics", score: 30, total: 40 },
    { subject: "Cloud Computer", score: 35, total: 40 },
    { subject: "Data Structure", score: 32, total: 40 },
    { subject: "Intractive Frontend", score: 30, total: 40 },
    { subject: "Design Thinking", score: 40, total: 40 },
    { subject: "Advance Communication", score: 39, total: 40 },
  ];

  return (
    <div className={dark ? "app dark" : "app"}>

      {/* ADDED WELCOME STEP */}
      {step === 1 && (
        <div className="card" style={{ textAlign: "center" }}>
          <h1>Welcome to the Student Dashboard</h1>
          <button onClick={() => setStep(2)}>Continue</button>
        </div>
      )}

      {/* ADDED FORM STEP */}
      {step === 2 && (
        <div className="card">
          <h2>Profile Form</h2>

          <input
            placeholder="Name"
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <input
            placeholder="Email"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <input
            placeholder="College"
            onChange={(e) =>
              setFormData({ ...formData, college: e.target.value })
            }
          />

          <button
            onClick={() => {
              setUserData(formData);
              setPage("dashboard");
            }}
          >
            Submit
          </button>
        </div>
      )}
      {/* ADDED FINAL PROFILE STEP */}
      {step === 3 && (
        <div className="cards">
          <div className="card">
            <h2>Final Profile</h2>

            <p>Name: {formData.name}</p>
            <p>Email: {formData.email}</p>
            <p>College: {formData.college}</p>

            <button onClick={() => setStep(1)}>Restart</button>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">🎓 EduDash</h2>

        <ul>
          <li
            className={page === "dashboard" ? "active" : ""}
            onClick={() => setPage("dashboard")}
          >
            Dashboard
          </li>

          <li
            className={page === "attendance" ? "active" : ""}
            onClick={() => setPage("attendance")}
          >
            Attendance
          </li>

          <li
            className={page === "marks" ? "active" : ""}
            onClick={() => setPage("marks")}
          >
            Marks
          </li>

          <li
            className={page === "profile" ? "active" : ""}
            onClick={() => setPage("profile")}
          >
            Profile
          </li>
        </ul>
      </aside>

      {/* Main */}
      <main className="main">
        <div className="topbar">
          <h1 className="heading">Student Dashboard</h1>

          <button onClick={() => setDark(!dark)}>
            {dark ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

        {page === "dashboard" && (
          <>
            <div className="cards">
              <div className="card">
                <h3>Attendance</h3>
                <p> First Semester - 89%</p>
                <p> Second Semester - 93%</p>
              </div>

              <div className="card">
                <h3>Subjects</h3>
                <p>6</p>
              </div>

              <div className="card">
                <h3>Assignments</h3>
                <p> 3 Pending</p>
                <p> 5 Compeleted</p>
              </div>

              <div className="card">
                <h3>CGPA</h3>
                <p> First Semester - 8.25</p>
                <p> Second Semester - 9.11</p>
              </div>
            </div>

            <div className="card">
              <h2>Latest Notices</h2>
              <p>•Exams of End Term of Second Semester Are Starting from 20 May</p>
              <p>• AI Assignment due next Monday</p>
              <p>• Lab Viva this week</p>
            </div>

            <div className="card">
              <h2>Date Sheet</h2>
              <p>📘 13 May - Wednesday - Creative Writing</p>
              <p>💻 15 May - Friday - Cloud Computer</p>
              <p>🤖 18 May - Monday - Data Structure</p>
              <p>📖20 May - Wednesday - Mathematics</p>
              <p>📊 22 May - Friday - Design Thinking</p>
              <p>📊 26 May - Monday -Intractive Frontend</p>
            </div>
          </>
        )}

        {page === "attendance" && (
          <div>
            <h2>Attendance Details</h2>

            <div className="cards">
              <div className="card">
                <h2>Mathematics</h2>
                <p>Total Lectures: 40</p>
                <p>Attended Lectures: 32</p>
                <p>Percentage: 91%</p>
                <p style={{ marginBottom: "20px" }}></p>
                <h3>Assigements</h3>
                <p> Pending - 00</p>
                <p> Compeleted - 02</p>
              </div>

              <div className="card">
                <h2>Cloud Computer</h2>
                <p>Total Lectures: 35</p>
                <p>Attended Lectures: 34</p>
                <p>Percentage: 98%</p>
                <p style={{ marginBottom: "20px" }}></p>
                <h3>Assigements</h3>
                <p> Pending - 01</p>
                <p> Compeleted - 01</p>
              </div>

              <div className="card">
                <h2>Data Structure</h2>
                <p>Total Lectures: 30</p>
                <p>Attended Lectures: 27</p>
                <p>Percentage: 90%</p>
                <p style={{ marginBottom: "20px" }}></p>
                <h3>Assigements</h3>
                <p> Pending - 00</p>
                <p> Compeleted - 02</p>
              </div>

              <div className="card">
                <h2>Intractive Frontend</h2>
                <p>Total Lectures: 28</p>
                <p>Attended Lectures: 21</p>
                <p>Percentage: 93%</p>
                <p style={{ marginBottom: "20px" }}></p>
                <h3>Assigements</h3>
                <p> Pending - 01</p>
                <p> Compeleted - 01</p>
              </div>

              <div className="card">
                <h2>Design Thinking</h2>
                <p>Total Lectures: 32</p>
                <p>Attended Lectures: 29</p>
                <p>Percentage: 91%</p>
                <p style={{ marginBottom: "20px" }}></p>
                <h3>Assigements</h3>
                <p> Pending - 01</p>
                <p> Compeleted - 01</p>
              </div>

              <div className="card">
                <h2>Advance Communication</h2>
                <p>Total Lectures: 38</p>
                <p>Attended Lectures: 35</p>
                <p>Percentage: 95%</p>
                <p style={{ marginBottom: "20px" }}></p>
                <h3>Assigements</h3>
                <p> Pending - 01</p>
                <p> Compeleted - 01</p>
              </div>
            </div>
          </div>
        )}

        {/* Marks */}
        {page === "marks" && (
          <div className="card">
            <h2>Marks Table</h2>

            <table>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Marks</th>
                  <th>total</th>
                </tr>
              </thead>

              <tbody>
                {marks.map((item, index) => (
                  <tr key={index}>
                    <td>{item.subject}</td>
                    <td>{item.score}</td>
                    <td>{item.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {page === "profile" && (
          <div className="cards">
            <div className="card">
              <h2>Profile Image</h2>

              <img
                src="https://i.pravatar.cc/200?img=12"
                alt="profile"
                style={{
                  width: "150px",
                  height: "150px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  marginTop: "10px"
                }}
              />
            </div>

            <div className="card">
              <h2>Self Details</h2>
              <p>Name: Yachna</p>
              <p>Addess: Palwal,Harayana</p>
              <p>Email: yachna@gmail.com</p>
              <p>Phone: 9867XXXXXX</p>
            </div>

            <div className="card">
              <h2>College Details</h2>
              <p>Mode: Student</p>
              <p>Course: BCA (AI & DS)</p>
              <p>Section: C</p>
              <p>Roll No: 2501060XXX</p>
              <p>Email: 2501060XXX@krmu.edu.in</p>
              <p>Semester: 2nd</p>
              <p>Year: 1st</p>
              <p>Session: 2025 - 2028</p>
              <p>College: KR Mangalam University</p>
              <p>Location: Gurugram</p>
            </div>

            <div className="card">
              <h2>Skills</h2>
              <p>React JS</p>
              <p>JavaScript</p>
              <p>Python</p>
              <p>HTML / CSS</p>
              <p>DSA Basics</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}