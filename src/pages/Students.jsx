import { useState } from "react";
import { UserPlus, Users } from "lucide-react";
import { Link } from "react-router-dom";

import StudentTable from "../components/StudentTable";
import StudentFilters from "../components/StudentFilters";

import {
  initialFilters,
  filterStudents,
  getUniqueDepartments,
  hasActiveFilters,
} from "../utils/studentFilters";

import "../styles/students.css";
import "../styles/forms.css";

function Students({ students }) {
  const [filters, setFilters] = useState({
    ...initialFilters,
  });

  const filteredStudents = filterStudents(
    students,
    filters
  );

  const departments = getUniqueDepartments(students);

  const activeFilters = hasActiveFilters(filters);

  function handleFilterChange(updatedFilters) {
    setFilters(updatedFilters);
  }

  function handleClearFilters() {
    setFilters({ ...initialFilters });
  }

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

      <StudentFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        departments={departments}
      />

      <div
        className="filter-results"
        role="status"
        aria-live="polite"
      >
        <p>
          Showing <strong>{filteredStudents.length}</strong>
          {" "}of <strong>{students.length}</strong>
          {" "}students
        </p>

        {activeFilters && (
          <span className="active-filter-label">
            Filters applied
          </span>
        )}
      </div>

      <StudentTable
        students={filteredStudents}
        totalStudents={students.length}
        hasFilters={activeFilters}
        onClearFilters={handleClearFilters}
      />
    </section>
  );
}

export default Students;