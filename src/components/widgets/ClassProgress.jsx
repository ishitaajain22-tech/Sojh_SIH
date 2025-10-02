import React from 'react';

const colors = {
  primary: '#62cdb2',       
  secondary: '#d9f6ee',     
  background: '#e1f1ee',    
  textPrimary: '#424645',   
  textSecondary: '#6b7280',
  ringBackground: '#2a2f3b',
};

const dummyClassProgressData = [
  { name: 'Class A', pct: 32, reg: 78 },
  { name: 'Class B', pct: 43, reg: 60 },
  { name: 'Class C', pct: 67, reg: 80 },
  { name: 'Class D', pct: 56, reg: 104 },
  { name: 'Class E', pct: 49, reg: 95 },
];

export default function ClassProgress() {
  return (
    <div style={{
      backgroundColor: colors.secondary,
      borderRadius: 16,
      padding: 24,
      boxShadow: '0 2px 16px rgba(98, 205, 178, 0.25)',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <h3 style={{ color: colors.textPrimary, marginBottom: 20 }}>Class Progress</h3>
      <ul style={{
        listStyle: 'none',
        padding: 0,
        margin: 0,
        overflowY: 'auto',
        flexGrow: 1,
        gap: 14,
        display: 'flex',
        flexDirection: 'column',
      }}>
        {dummyClassProgressData.map(cls => (
          <li key={cls.name} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16,
            padding: 12,
            borderRadius: 12,
            backgroundColor: colors.background,
            boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = colors.secondary}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = colors.background}
          >
            <div>
              <div style={{ fontWeight: '700', fontSize: 18, color: colors.primary }}>{cls.name}</div>
              <div style={{ fontSize: 14, color: colors.textSecondary }}>{cls.reg} Registered</div>
            </div>
            <div
              aria-label={`${cls.pct}% progress`}
              title={`${cls.pct}% progress`}
              style={{
                width: 55,
                height: 55,
                borderRadius: '50%',
                background: `conic-gradient(${colors.primary} ${cls.pct * 3.6}deg, ${colors.ringBackground} 0deg)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: '600',
                fontSize: 16,
                boxShadow: `0 0 10px ${colors.primary}66`,
              }}
            >
              {cls.pct}%
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
