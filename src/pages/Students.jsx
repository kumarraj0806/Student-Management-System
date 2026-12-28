
import { useState } from "react";

import {
  UserPlus,
  Users,
} from "lucide-react";

import { Link } from "react-router-dom";

import StudentTable from "../components/StudentTable";
import StudentFilters from "../components/StudentFilters";
import EditStudentModal from "../components/EditStudentModal";
import DeleteStudentModal from "../components/DeleteStudentModal";

import {
  initialFilters,
  filterStudents,
  getUniqueDepartments,
  hasActiveFilters,
} from "../utils/studentFilters";

import "../styles/students.css";
import "../styles/forms.css";

function Students({
  students,
  onUpdateStudent,
  onDeleteStudent,
}) {
  const [filters, setFilters] = useState({
    ...initialFilters,
  });

  const [selectedStudent, setSelectedStudent] =
    useState(null);

  const [studentToDelete, setStudentToDelete] =
    useState(null);

  // Filter student records
  const filteredStudents = filterStudents(
    students,
    filters
  );

  const departments =
    getUniqueDepartments(students);

  const activeFilters =
    hasActiveFilters(filters);

  // Handle filter changes
  function handleFilterChange(updatedFilters) {
    setFilters(updatedFilters);
  }

  // Reset all filters
  function handleClearFilters() {
    setFilters({
      ...initialFilters,
    });
  }

  // Open edit modal
  function handleEditStudent(student) {
    setSelectedStudent(student);
  }

  // Close edit modal
  function handleCloseModal() {
    setSelectedStudent(null);
  }

  // Open delete confirmation modal
  function handleDeleteClick(student) {
    setStudentToDelete(student);
  }

  // Close delete confirmation modal
  function handleCloseDeleteModal() {
    setStudentToDelete(null);
  }

  return (
    <section className="page">
      <div className="section-heading">
        <h2>Manage Students</h2>

        <p>
          View and manage registered student records.
        </p>
      </div>

      {/* Student records toolbar */}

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
          <strong>{filteredStudents.length}</strong>
          {" "}of{" "}
          <strong>{students.length}</strong>
          {" "}students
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
        onDeleteStudent={handleDeleteClick}
      />

      {/* Edit student modal */}

      <EditStudentModal
        student={selectedStudent}
        isOpen={Boolean(selectedStudent)}
        onClose={handleCloseModal}
        onUpdateStudent={onUpdateStudent}
      />

      {/* Delete confirmation modal */}

      <DeleteStudentModal
        student={studentToDelete}
        isOpen={Boolean(studentToDelete)}
        onClose={handleCloseDeleteModal}
        onDeleteStudent={onDeleteStudent}
      />
    </section>
  );
}

export default Students;
