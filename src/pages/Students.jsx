import React, { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';
import Sidebar from '../components/Sidebar';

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
  minHeight: '100vh',
  backgroundColor: colors.background,
};

const mainContentStyle = {
  flexGrow: 1,
  padding: 24,
};

const gridStyle = {
  display: 'grid',
  gap: 24,
  gridTemplateColumns: 'repeat(3, 1fr)',
};

const cardStyle = {
  backgroundColor: colors.secondary,
  padding: 20,
  borderRadius: 14,
  boxShadow: `0 2px 8px ${colors.primary}33`,
  border: `1px solid ${colors.primary}`,
  color: colors.onBackground,
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

export default function Students() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const collectionRef = collection(db, 'users');
        const snapshot = await getDocs(collectionRef);
        const users = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setStudents(users);
      } catch (err) {
        console.error('Error fetching Firestore data:', err.message);
      }
    };

    fetchData();
  }, []);

  return (
    <div style={layoutStyle}>
      <Sidebar />
      <main style={mainContentStyle}>
        <h2 style={{ color: colors.tertiary, marginBottom: 24 }}>Student Details</h2>
        <div style={gridStyle}>
          {students.map(({ id, name, email, classGrade, location, phoneNumber, school }) => (
            <div key={id} style={cardStyle}>
              <h3 style={{ color: colors.primary, marginBottom: 8 }}>{name || 'Unnamed Student'}</h3>
              <p><strong>Email:</strong> {email || 'No email provided'}</p>
              <p><strong>Grade:</strong> {classGrade || 'N/A'}</p>
              <p><strong>Location:</strong> {location || 'N/A'}</p>
              <p><strong>Phone:</strong> {phoneNumber || 'N/A'}</p>
              <p><strong>School:</strong> {school || 'N/A'}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
