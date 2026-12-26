import {
  Users,
  UserPlus,
  BookOpen,
  GraduationCap,
} from "lucide-react";

import StatCard from "../components/StatCard";

function Dashboard() {
  return (
    <section className="dashboard">
      <div className="section-heading">
        <h2>Dashboard Overview</h2>
        <p>Monitor and manage student information.</p>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Students"
          value={0}
          icon={Users}
          color="#2563eb"
        />

        <StatCard
          title="New Registrations"
          value={0}
          icon={UserPlus}
          color="#16a34a"
        />

        <StatCard
          title="Departments"
          value={0}
          icon={BookOpen}
          color="#9333ea"
        />

        <StatCard
          title="Academic Years"
          value={0}
          icon={GraduationCap}
          color="#ea580c"
        />
      </div>

      <div className="recent-section">
        <h3>Recent Registrations</h3>

        <div className="empty-state">
          <Users size={42} />
          <h3>No recent registrations</h3>
          <p>Newly registered students will appear here.</p>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;