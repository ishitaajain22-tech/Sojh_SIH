import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import Sidebar from '../components/Sidebar';

const colors = {
  background: '#e1f1ee',
  card: '#d9f6ee',
  border: '#62cdb2',
  due: '#FF9497',
  text: '#424645',
  time: '#1c221b',
  link: '#62cdb2',
};

const initialMeetings = [
  {
    id: 1,
    day: new Date().getDate(),
    date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()),
    title: "Meeting with the VC",
    link: "https://www.zoom.com",
    linkTitle: "Meeting link / www.zoom.com",
    time: "10 A.M - 11 A.M",
    status: "Due soon",
    statusColor: colors.due,
    notes: '',
  },
  // ... rest of meeting objects
];

export default function ClassPage() {
  const [meetings, setMeetings] = useState(initialMeetings);
  const [selectedMeetingId, setSelectedMeetingId] = useState(null);
  const [calendarDate, setCalendarDate] = useState(new Date());

  useEffect(() => {
    setSelectedMeetingId(null);
  }, [calendarDate]);

  const filteredMeetings = meetings.filter(
    (m) =>
      m.date.getFullYear() === calendarDate.getFullYear() &&
      m.date.getMonth() === calendarDate.getMonth() &&
      m.date.getDate() === calendarDate.getDate()
  );

  const selectedMeeting = meetings.find((m) => m.id === selectedMeetingId);

  const handleNoteChange = (e) => {
    const updatedMeetings = meetings.map((m) =>
      m.id === selectedMeetingId ? { ...m, notes: e.target.value } : m
    );
    setMeetings(updatedMeetings);
  };

  const tileContent = ({ date, view }) => {
    if (view === 'month' && meetings.some(m => m.date.toDateString() === date.toDateString())) {
      return (
        <div
          style={{
            backgroundColor: colors.card,
            height: 6,
            width: 6,
            borderRadius: '50%',
            margin: '0 auto',
            marginTop: 2,
          }}
        />
      );
    }
  };

  const layoutStyle = {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: colors.background,
    gap: 32,
    justifyContent: 'center',
    flexWrap: 'wrap',
    padding: 32,
  };

  const mainContentStyle = {
    backgroundColor: colors.card,
    borderRadius: 16,
    border: `1.5px solid ${colors.border}`,
    padding: 24,
    width: 520,
    maxHeight: 560,
    overflowY: 'auto',
    boxShadow: '0 2px 16px #62cdb230',
    flexGrow: 1,
    flexShrink: 1,
  };

  const calendarContainerStyle = {
    flexShrink: 0,
    backgroundColor: colors.card,
    padding: 24,
    borderRadius: 16,
    boxShadow: '0 2px 16px #62cdb230',
    maxHeight: 560,
    userSelect: 'none',
    width: 320,
  };

  return (
    <div style={layoutStyle}>
      <Sidebar />
      <div style={mainContentStyle}>
        <h2 style={{ color: colors.text, fontWeight: 700, marginBottom: 24 }}>
          Class Activities & Meetings
        </h2>
        {filteredMeetings.length === 0 && (
          <p style={{ color: colors.text, fontStyle: 'italic' }}>No meetings on this date.</p>
        )}
        {filteredMeetings.map((m) => (
          <div
            key={m.id}
            onClick={() => setSelectedMeetingId(m.id)}
            style={{
              cursor: 'pointer',
              backgroundColor: selectedMeetingId === m.id ? '#9bd7cc' : colors.card,
              borderRadius: 14,
              border: `1.5px solid ${colors.border}`,
              padding: 20,
              display: 'flex',
              alignItems: 'flex-start',
              gap: 20,
              marginBottom: 16,
              boxShadow: selectedMeetingId === m.id ? '0 0 20px #62cdb280' : undefined,
              position: 'relative',
            }}
          >
            <div
              style={{
                fontSize: 28,
                minWidth: 54,
                height: 54,
                borderRadius: 10,
                backgroundColor: colors.background,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: colors.text,
                fontWeight: 700,
                marginTop: 2,
                boxShadow: '0 1px 4px #62cdb210',
              }}
            >
              {m.day}
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  color: colors.text,
                  fontWeight: 700,
                  fontSize: 20,
                  marginBottom: 6,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {m.title}
              </div>
              <a
                href={m.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: colors.link,
                  fontWeight: 500,
                  fontSize: 14,
                  marginBottom: 4,
                  display: 'block',
                }}
              >
                {m.linkTitle}
              </a>
              <div style={{ color: colors.time, fontSize: 14 }}>{m.time}</div>
            </div>
            {m.status && (
              <div
                style={{
                  position: 'absolute',
                  top: 24,
                  right: 28,
                  fontSize: 13,
                  padding: '3px 16px',
                  borderRadius: 20,
                  backgroundColor: m.statusColor,
                  color: m.status === 'Due soon' ? '#fff' : '#574308',
                  fontWeight: 600,
                  letterSpacing: 1,
                  boxShadow: '0 1px 2px #62cdb218',
                  whiteSpace: 'nowrap',
                }}
              >
                {m.status}
              </div>
            )}
          </div>
        ))}

        {selectedMeeting && (
          <div style={{ marginTop: 24 }}>
            <h3 style={{ color: colors.primary }}>Notes for: {selectedMeeting.title}</h3>
            <textarea
              placeholder="Add notes here..."
              value={selectedMeeting.notes}
              onChange={handleNoteChange}
              style={{
                width: '100%',
                padding: 12,
                borderRadius: 10,
                border: `1px solid ${colors.border}`,
                resize: 'vertical',
                fontSize: 14,
                fontFamily: 'inherit',
                minHeight: 100,
                marginTop: 10,
              }}
            />
          </div>
        )}
      </div>

      <div style={calendarContainerStyle}>
        <Calendar
          onChange={setCalendarDate}
          value={calendarDate}
          tileContent={tileContent}
          tileClassName={({ date }) => {
            if (selectedMeeting && date.toDateString() === selectedMeeting.date.toDateString()) {
              return 'highlight-tile';
            }
            return null;
          }}
        />
      </div>

      <style>{`
        .highlight-tile {
          background-color: #62cdb2 !important;
          color: white !important;
          border-radius: 8px;
          font-weight: 700;
        }
      `}</style>
    </div>
  );
}
