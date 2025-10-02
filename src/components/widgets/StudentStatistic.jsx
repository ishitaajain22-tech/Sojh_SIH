import React from 'react';

const colors = {
  primary: '#62cdb2',
  secondary: '#d9f6ee',
  tertiary: '#424645',
  background: '#e1f1ee',
  onBackground: '#1c221b',
};

export default function StudentStatistic({ data = [20, 35, 50, 30, 65] }) {
  const average = Math.round(data.reduce((a, b) => a + b) / data.length);

  return (
    <div style={{
      backgroundColor: colors.secondary,
      borderRadius: 15,
      padding: 20,
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 2px 12px rgba(98, 205, 178, 0.3)',
    }}>
      <div style={{ marginBottom: 15 }}>
        <h3 style={{ color: colors.tertiary, margin: 0 }}>Student Statistic</h3>
        <p style={{ color: colors.tertiary, fontSize: 14, marginTop: 4 }}>Sept 2022 • Avg no.</p>
      </div>

      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'flex-end',
        gap: 12,
        paddingBottom: 30,
        backgroundColor: colors.background,
        borderRadius: 12,
        position: 'relative',
      }}>
        {[20, 40, 60, 80].map(y => (
          <div key={y} style={{
            position: 'absolute',
            bottom: `${y}%`,
            left: 0, right: 0,
            borderTop: '1px solid #bbb',
            opacity: 0.25,
          }} />
        ))}

        {data.map((value, idx) => (
          <div
            key={idx}
            role="img"
            aria-label={`Class ${String.fromCharCode(65 + idx)}: ${value} students`}
            tabIndex={0}
            style={{
              flex: 1,
              height: `${value}%`,
              background: `linear-gradient(180deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
              borderRadius: 8,
              boxShadow: '0 0 5px rgba(98, 205, 178, 0.7)',
              position: 'relative',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
            }}
            onFocus={(e) => e.currentTarget.style.boxShadow = '0 0 12px #42b883'}
            onBlur={(e) => e.currentTarget.style.boxShadow = '0 0 5px rgba(98, 205, 178, 0.7)'}
          >
            <span style={{
              position: 'absolute',
              top: -22,
              width: '100%',
              textAlign: 'center',
              fontWeight: '600',
              fontSize: 13,
              color: colors.tertiary,
              userSelect: 'none',
            }}>{value}</span>
          </div>
        ))}

        <div style={{
          position: 'absolute',
          bottom: 6,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'space-between',
          paddingLeft: 6,
          paddingRight: 6,
          fontWeight: '600',
          fontSize: 14,
          color: colors.tertiary,
          userSelect: 'none',
        }}>
          {data.map((_, i) => (
            <span key={i} style={{ flex: 1, textAlign: 'center' }}>Class {String.fromCharCode(65 + i)}</span>
          ))}
        </div>
      </div>

      <div style={{
        marginTop: 15,
        padding: 12,
        borderRadius: 10,
        backgroundColor: colors.primary,
        color: '#fff',
        fontWeight: '700',
        textAlign: 'center',
      }}>
        Average Students: {average}
      </div>
    </div>
  )
}
