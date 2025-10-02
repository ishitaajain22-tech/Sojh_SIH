import React from 'react'

const items = [
  { day: '31', title: 'Meeting with the VC', link: 'Meeting link / www.zoom.com', status: 'Due soon', time: '10 A.M - 11 A.M' },
  { day: '04', title: 'Meeting with the J...', link: 'Meeting link / www.zoom.com', status: 'Upcoming', time: '10 A.M - 11 A.M' },
  { day: '12', title: 'Class B middle sess...', link: 'Physical science lab', status: 'Upcoming', time: '10 A.M - 11 A.M' },
  { day: '16', title: 'Send Mr Ayo class...', link: 'Send Document via email', status: 'Upcoming', time: '10 A.M - 11 A.M' },
]

export default function Activities() {
  return (
    <div className="widget">
      <div className="widget-header">
        <h3>Upcoming Activities</h3>
        <a href="#" className="see-all">See all</a>
      </div>
      <ul className="activity-list">
        {items.map((it) => (
          <li key={it.title} className="activity-item">
            <div className="day">{it.day}</div>
            <div className="detail">
              <div className="title">{it.title}</div>
              <div className="link">{it.link}</div>
            </div>
            <div className="meta">
              <div className="time">{it.time}</div>
              <div className={`badge ${it.status === 'Due soon' ? 'danger' : 'warn'}`}>{it.status}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
