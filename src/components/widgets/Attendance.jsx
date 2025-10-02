import React from 'react'

export default function Attendance() {
  const points = [20, 15, 30, 25, 40, 60]
  return (
    <div className="widget">
      <div className="widget-header">
        <h3>Attendance</h3>
        <div className="meta">Sept 2022</div>
      </div>
      <div className="line-chart">
        <svg viewBox="0 0 100 40" preserveAspectRatio="none">
          <polyline
            fill="rgba(58,160,255,0.15)"
            stroke="#3aa0ff"
            strokeWidth="1.5"
            points={points.map((p, i) => `${(i/(points.length-1))*100},${40 - (p/60)*35 - 2}`).join(' ')}
          />
        </svg>
      </div>
    </div>
  )
}
