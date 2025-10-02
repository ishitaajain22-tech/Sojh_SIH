import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';
import Sidebar from '../components/Sidebar';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const colors = {
  primary: '#62cdb2',
  secondary: '#d9f6ee',
  tertiary: '#424645',
  background: '#e1f1ee',
  secondaryContainer: '#d7f3ee',
  onBackground: '#1c221b',
};

const layoutStyle = {
  display: 'flex',
  backgroundColor: colors.background,
  minHeight: '100vh',
};

const mainContentStyle = {
  flexGrow: 1,
  padding: 32,
};

export default function Statistics() {
  const [studentData, setStudentData] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const collectionRef = collection(db, 'users');
        const snapshot = await getDocs(collectionRef);
        const users = snapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data.name || 'Unnamed',
            class: data.classGrade ? `Class ${data.classGrade}` : 'N/A',
            average: data.average || 0,
            latest: data.latest || 0,
            progress: Array.isArray(data.progress) ? data.progress : [],
          };
        });
        setStudentData(users);
      } catch (error) {
        console.error('Error fetching Firestore data:', error.message);
      }
    };
    fetchData();
  }, []);

  const totalStudents = studentData.length;
  const overallAverage =
    totalStudents > 0
      ? Math.round(studentData.reduce((acc, s) => acc + (s.average || 0), 0) / totalStudents)
      : 0;

  const selectedAverage = selected !== null ? studentData[selected].average : null;
  const selectedLatest = selected !== null ? studentData[selected].latest : null;

  const selectedProgress =
    selected !== null && studentData[selected].progress.length > 0 ? studentData[selected].progress : [];

  const chartLabels = selectedProgress.map((_, i) => `Test ${i + 1}`);
  const datasets =
    selectedProgress.length > 0
      ? [
          {
            label: studentData[selected].name,
            data: selectedProgress,
            borderColor: colors.primary,
            backgroundColor: colors.secondary,
            fill: false,
            tension: 0.1,
          },
        ]
      : [];

  const chartData = {
    labels: chartLabels,
    datasets,
  };

  return (
    <div style={layoutStyle}>
      <Sidebar />
      <main style={mainContentStyle}>
        <h1 style={{ color: colors.tertiary, fontWeight: 700, marginBottom: 20 }}>Teacher Dashboard</h1>
        <div style={{ display: 'flex', gap: 20, marginBottom: 20 }}>
          <select
            style={{
              background: colors.secondaryContainer,
              border: 'none',
              borderRadius: 8,
              color: colors.tertiary,
              padding: 8,
            }}
          >
            <option>All Classes</option>
          </select>
          <input
            type="text"
            placeholder="Type a name..."
            style={{
              borderRadius: 8,
              border: 'none',
              background: colors.secondaryContainer,
              padding: 8,
              flexGrow: 1,
            }}
          />
          <button
            style={{
              background: colors.primary,
              color: '#fff',
              border: 'none',
              borderRadius: 8,
              padding: '8px 18px',
              fontWeight: 600,
            }}
          >
            Refresh
          </button>
        </div>
        <div style={{ display: 'flex', gap: 20, marginBottom: 20 }}>
          <div
            style={{
              background: colors.secondary,
              flex: 1,
              borderRadius: 14,
              padding: 20,
            }}
          >
            <div style={{ fontSize: 12, color: colors.tertiary }}>TOTAL STUDENTS</div>
            <div
              style={{
                fontSize: 36,
                fontWeight: 700,
                color: colors.tertiary,
              }}
            >
              {totalStudents}
            </div>
          </div>
          <div
            style={{
              background: colors.secondary,
              flex: 1,
              borderRadius: 14,
              padding: 20,
            }}
          >
            <div style={{ fontSize: 12, color: colors.tertiary }}>AVERAGE SCORE</div>
            <div
              style={{
                fontSize: 36,
                fontWeight: 700,
                color: colors.tertiary,
              }}
            >
              {selectedAverage !== null ? selectedAverage : overallAverage}
            </div>
          </div>
          <div
            style={{
              background: colors.secondary,
              flex: 1,
              borderRadius: 14,
              padding: 20,
            }}
          >
            <div style={{ fontSize: 12, color: colors.tertiary }}>SELECTED LATEST SCORE</div>
            <div
              style={{
                fontSize: 36,
                fontWeight: 700,
                color: colors.tertiary,
              }}
            >
              {selectedLatest !== null ? selectedLatest : '-'}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 20 }}>
          <div
            style={{
              background: colors.secondary,
              flex: 1.2,
              borderRadius: 14,
              padding: 20,
            }}
          >
            <h2 style={{ color: colors.tertiary, marginBottom: 18 }}>Students</h2>
            <div style={{ overflowX: 'auto' }}>
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  backgroundColor: '#fff',
                  borderRadius: 8,
                  overflow: 'hidden',
                }}
              >
                <thead>
                  <tr style={{ backgroundColor: colors.secondaryContainer }}>
                    <th
                      style={{
                        padding: '12px',
                        textAlign: 'left',
                        fontWeight: 600,
                        color: colors.tertiary,
                        borderBottom: `2px solid ${colors.primary}`,
                      }}
                    >
                      Name
                    </th>
                    <th
                      style={{
                        padding: '12px',
                        textAlign: 'left',
                        fontWeight: 600,
                        color: colors.tertiary,
                        borderBottom: `2px solid ${colors.primary}`,
                      }}
                    >
                      Class
                    </th>
                    <th
                      style={{
                        padding: '12px',
                        textAlign: 'center',
                        fontWeight: 600,
                        color: colors.tertiary,
                        borderBottom: `2px solid ${colors.primary}`,
                      }}
                    >
                      Average
                    </th>
                    <th
                      style={{
                        padding: '12px',
                        textAlign: 'center',
                        color: colors.primary,
                        fontWeight: 600,
                        borderBottom: `2px solid ${colors.primary}`,
                      }}
                    >
                      Latest
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {studentData.map((s, i) => (
                    <tr
                      style={{
                        cursor: 'pointer',
                        backgroundColor: selected === i ? colors.primary + '20' : 'transparent',
                        borderBottom: `1px solid ${colors.secondaryContainer}`,
                        transition: 'background-color 0.2s ease',
                      }}
                      key={s.id}
                      onClick={() => setSelected(i)}
                      onMouseEnter={(e) => {
                        if (selected !== i) {
                          e.target.parentElement.style.backgroundColor = colors.secondaryContainer;
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (selected !== i) {
                          e.target.parentElement.style.backgroundColor = 'transparent';
                        }
                      }}
                    >
                      <td
                        style={{
                          padding: '12px',
                          color: colors.onBackground,
                          fontWeight: selected === i ? 600 : 400,
                        }}
                      >
                        {s.name}
                      </td>
                      <td style={{ padding: '12px', color: colors.onBackground }}>{s.class}</td>
                      <td
                        style={{
                          padding: '12px',
                          textAlign: 'center',
                          color: colors.onBackground,
                          fontWeight: 500,
                        }}
                      >
                        {s.average}
                      </td>
                      <td
                        style={{
                          padding: '12px',
                          textAlign: 'center',
                          color: colors.primary,
                          fontWeight: 600,
                        }}
                      >
                        {s.latest}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div
            style={{
              background: colors.secondary,
              flex: 1,
              borderRadius: 14,
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
            }}
          >
            <h2 style={{ color: colors.tertiary, marginBottom: 18 }}>Progress Over Time</h2>
            <div
              style={{
                flex: 1,
                minHeight: 300,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {datasets.length > 0 ? (
                <Line
                  data={chartData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                      y: { beginAtZero: true, max: 100 },
                    },
                    plugins: {
                      legend: { display: true },
                    },
                  }}
                />
              ) : (
                <div style={{ textAlign: 'center', color: colors.tertiary }}>
                  <p style={{ fontSize: 18, marginBottom: 8 }}>📊</p>
                  <p style={{ fontSize: 14 }}>Select a student to view their progress</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
