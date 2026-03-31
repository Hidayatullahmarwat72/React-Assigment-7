import React from "react";
import DashboardLayout from "./DashboardLayout";
import DashboardCard from "./DashboardCard";
import "./App.css";

function App() {
  return (
    <DashboardLayout>
      <div className="grid">
        
        <DashboardCard
          title="Total Users"
          value="1204"
          description="Active users this month"
        >
          Live users tracking
        </DashboardCard>

        <DashboardCard
          title="Revenue"
          value="$3,200"
          description="Last 30 days income"
        >
          Updated daily
        </DashboardCard>

        <DashboardCard
          title="Projects"
          value="48"
          description="Completed projects"
        >
          Success rate: 92%
        </DashboardCard>

        <DashboardCard
          title="Active Sessions"
          value="312"
          description="Current online users"
        >
          Real-time data
        </DashboardCard>

      </div>
    </DashboardLayout>
  );
}

export default App;