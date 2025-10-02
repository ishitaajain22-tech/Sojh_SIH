import React from 'react'

const staff = [
  { name: 'Adepaju Ademola', msg: 'Hello, I am john I am yet to get your class re..', time: '10:25 am' },
  { name: 'Badiru Pomile', msg: 'Please schedule your class resu..', time: '12:35 pm' },
  { name: 'Emmanuel John', msg: 'Result lesson session article', time: '04:30 pm' },
]

export default function StaffRoom() {
  return (
    <div className="widget">
      <div className="widget-header">
        <h3>Staff Room</h3>
        <a href="#" className="see-all">See all</a>
      </div>
      <ul className="list">
        {staff.map((s) => (
          <li key={s.name} className="list-item">
            <div className="avatar sm"><img src={`https://i.pravatar.cc/32?u=${encodeURIComponent(s.name)}`} alt="" /></div>
            <div className="detail">
              <div className="title">{s.name}</div>
              <div className="sub">{s.msg}</div>
            </div>
            <div className="meta">{s.time}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
