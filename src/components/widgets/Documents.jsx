import React from "react";
import { Link } from "react-router-dom";

const docs = [
  {
    title: "ECE249-Unit 4 Resource",
    date: "26 Sep, 09:20AM",
    url: "/pdfs/ece_unit-4.pdf", 
  },
  {
    title: "ECE249-Graded Quiz",
    date: "26 Sep, 04:20PM",
    url: "/pdfs/ece_quiz.pdf",
  },
  {
    title: "Class E attendance sheet",
    date: "26 Sep, 08:20AM",
    url: "/pdfs/class_e_attendance.pdf",
  },
];

const main = "#62cdb2";
const subtext = "#7b8b90";
const bgCard = "#eafbf7";
const title = "#134044";

export default function Documents() {
  return (
    <div
      style={{
        background: "#dbf8f1",
        borderRadius: 17,
        padding: 20,
        boxShadow: "0 3px 16px #62cdb220",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <h3 style={{ margin: 0, color: title, fontWeight: 700 }}>Documents</h3>
        <Link to="/records" style={{ color: main, fontWeight: 600, fontSize: 15, textDecoration: "underline" }}>
          See all
        </Link>
      </div>
      <ul style={{ padding: 0, margin: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 18 }}>
        {docs.map((d) => (
          <li
            key={d.title}
            style={{
              background: bgCard,
              border: `2.5px solid #d0efe8`,
              borderLeft: `7px solid ${main}`,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              gap: 15,
              padding: "18px 16px",
              boxShadow: "0 1px 5px #62cdb220",
              cursor: "pointer",
              transition: "box-shadow 0.18s, border-color 0.2s",
            }}
            onClick={() => window.open(d.url, "_blank")}
            onMouseOver={e => {
              e.currentTarget.style.boxShadow = "0 4px 16px #62cdb244";
              e.currentTarget.style.borderColor = main;
            }}
            onMouseOut={e => {
              e.currentTarget.style.boxShadow = "0 1px 5px #62cdb220";
              e.currentTarget.style.borderColor = "#d0efe8";
            }}
          >
            <span
              role="img"
              aria-label="Document"
              style={{
                fontSize: 36,
                marginRight: 8,
                color: main,
                background: "#d0f4eb",
                borderRadius: 10,
                padding: 5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              📄
            </span>
            <div>
              <div style={{ fontWeight: 700, color: title, fontSize: 16, marginBottom: 6 }}>{d.title}</div>
              <div style={{ fontSize: 13, color: subtext }}>{d.date}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
