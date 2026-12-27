import { useState } from "react";

import {
  UserPlus,
  Users,
  CheckCircle2,
  X,
} from "lucide-react";

import { Link } from "react-router-dom";

import StudentTable from "../components/StudentTable";
import StudentFilters from "../components/StudentFilters";
import EditStudentModal from "../components/EditStudentModal";

import {
  initialFilters,
  filterStudents,
  getUniqueDepartments,
  hasActiveFilters,
} from "../utils/studentFilters";

import "../styles/students.css";
import "../styles/forms.css";

function Students({ students, onUpdateStudent }) {
  const [filters, setFilters] = useState({
    ...initialFilters,
  });

  const [selectedStudent, setSelectedStudent] =
    useState(null);

  const [successMessage, setSuccessMessage] =
    useState("");

  // Filter student records

  const filteredStudents = filterStudents(
    students,
    filters
  );

  const departments = getUniqueDepartments(students);

  const activeFilters = hasActiveFilters(filters);

  // Search and filter handlers

  function handleFilterChange(updatedFilters) {
    setFilters(updatedFilters);
  }

  function handleClearFilters() {
    setFilters({ ...initialFilters });
  }

  // Open edit modal

  function handleEditStudent(student) {
    setSuccessMessage("");
    setSelectedStudent(student);
  }

  // Close edit modal

  function handleCloseModal() {
    setSelectedStudent(null);
  }

  // Update student information

  function handleUpdateStudent(studentId, studentData) {
    const result = onUpdateStudent(
      studentId,
      studentData
    );

    if (result.success) {
      setSuccessMessage(
        `${result.student.fullName}'s details have been updated successfully.`
      );
    }

    return result;
  }

  return (
    <section className="page">
      {/* Page heading */}

      <div className="section-heading">
        <h2>Manage Students</h2>

        <p>
          View and manage registered student records.
        </p>
      </div>

      {/* Success notification */}

      {successMessage && (
        <div
          className="success-message"
          role="status"
        >
          <CheckCircle2 size={22} />

          <span>{successMessage}</span>

          <button
            type="button"
            onClick={() => setSuccessMessage("")}
            aria-label="Dismiss notification"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Students toolbar */}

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

      {/* Search and filters */}

      <StudentFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        departments={departments}
      />

      {/* Filter results */}

      <div
        className="filter-results"
        role="status"
        aria-live="polite"
      >
        <p>
          Showing{" "}
          <strong>{filteredStudents.length}</strong>{" "}
          of <strong>{students.length}</strong>{" "}
          students
        </p>

        {activeFilters && (
          <span className="active-filter-label">
            Filters applied
          </span>
        )}
      </div>

      {/* Student records table */}

      <StudentTable
        students={filteredStudents}
        totalStudents={students.length}
        hasFilters={activeFilters}
        onClearFilters={handleClearFilters}
        onEditStudent={handleEditStudent}
      />

      {/* Edit student modal */}

      <EditStudentModal
        student={selectedStudent}
        isOpen={Boolean(selectedStudent)}
        onClose={handleCloseModal}
        onUpdateStudent={handleUpdateStudent}
      />
    </section>
  );
}

export default Students;