import { useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { Link } from "react-router-dom";

import StudentForm from "../components/StudentForm";
import "../styles/forms.css";

function RegisterStudent({ onAddStudent }) {
  const [message, setMessage] = useState("");

  function handleRegistration(studentData) {
    setMessage("");

    const result = onAddStudent(studentData);

    if (result.success) {
      setMessage(
        `${studentData.fullName} has been registered successfully.`
      );
    }

    return result;
  }

  return (
    <section className="page">
      <div className="section-heading">
        <h2>Register Student</h2>
        <p>Add a new student to the management system.</p>
      </div>

      {message && (
        <div className="success-message" role="status">
          <CheckCircle2 size={22} />

          <span>{message}</span>

          <Link
            to="/students"
            className="success-link"
          >
            View Students
          </Link>

          <button
            type="button"
            onClick={() => setMessage("")}
            aria-label="Dismiss message"
          >
            <X size={18} />
          </button>
        </div>
      )}

      <StudentForm onSubmit={handleRegistration} />
    </section>
  );
}

export default RegisterStudent;