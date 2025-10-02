import React from 'react';
import Sidebar from '../components/Sidebar.jsx';
import StudentStatistic from '../components/widgets/StudentStatistic.jsx';
import ClassProgress from '../components/widgets/ClassProgress.jsx';
import Activities from '../components/widgets/Activities.jsx';
import Attendance from '../components/widgets/Attendance.jsx';
import StaffRoom from '../components/widgets/StaffRoom.jsx';
import Documents from '../components/widgets/Documents.jsx';
import Topbar from '../components/Topbar.jsx';

const colors = {
  primary: '#62cdb2',
  secondary: '#d9f6ee',
  tertiary: '#424645',
  background: '#e1f1ee',
  secondaryContainer: '#d7f3ee',
  onBackground: '#1c221b',
};

const cardStyle = {
  backgroundColor: colors.secondary,
  borderRadius: 12,
  padding: 20,
  boxShadow: `0 4px 12px ${colors.primary}44`,
  marginBottom: 24,
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
  gap: 24,
  marginTop: 24,
};

const layoutStyle = {
  display: 'flex',
  backgroundColor: colors.background,
  minHeight: '100vh',
};

const mainContentStyle = {
  flexGrow: 1,
  padding: '20px 30px 50px 30px',
};

export default function Dashboard() {
  return (
    <div style={layoutStyle}>
      <Sidebar />
      <main style={mainContentStyle}>
        <Topbar />
        <section className="welcome" style={{ marginBottom: 30, color: colors.tertiary }}>
          {/* Put your welcome content here */}
        </section>

        <section style={gridStyle}>
          <div style={cardStyle}><StudentStatistic /></div>
          <div style={cardStyle}><ClassProgress /></div>
          <div style={cardStyle}><Activities /></div>
        </section>

        <section style={gridStyle}>
          <div style={cardStyle}><Attendance /></div>
          <div style={cardStyle}><StaffRoom /></div>
          <div style={cardStyle}><Documents /></div>
        </section>
      </main>
    </div>
  );
}
