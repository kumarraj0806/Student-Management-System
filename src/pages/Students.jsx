import { UserPlus, Users } from "lucide-react";
import { Link } from "react-router-dom";

import StudentTable from "../components/StudentTable";

import "../styles/students.css";
import "../styles/forms.css";

function Students({ students }) {
  return (
    <section className="page">
      <div className="section-heading">
        <h2>Manage Students</h2>
        <p>View and manage registered student records.</p>
      </div>

      <div className="students-toolbar">
        <div className="students-toolbar-title">
          <div className="students-toolbar-icon">
            <Users size={24} />
          </div>

          <div>
            <h3>Student Records</h3>

            <p>
              {students.length} registered{" "}
              {students.length === 1
                ? "student"
                : "students"}
            </p>
          </div>
        </div>

        <Link
          to="/register"
          className="btn-primary"
        >
          <UserPlus size={18} />
          Add Student
        </Link>
      </div>

      <StudentTable students={students} />
    </section>
  );
}

export default Students;