import { Users } from "lucide-react";

function Students() {
  return (
    <section className="page">
      <div className="section-heading">
        <h2>Manage Students</h2>
        <p>View, search, edit and manage student records.</p>
      </div>

      <div className="empty-state">
        <Users size={48} />
        <h3>No student records</h3>
        <p>Registered student details will appear here.</p>
      </div>
    </section>
  );
}

export default Students;