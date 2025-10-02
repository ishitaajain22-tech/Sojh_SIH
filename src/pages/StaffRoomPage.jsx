import React, { useState, useRef, useEffect } from "react";
import Sidebar from "../components/Sidebar";

const colors = {
  primary: "#62bdb2",
  secondary: "#d9f6ee",
  tertiary: "#424645",
  background: "#e1f1ee",
  secondaryContainer: "#d7f3ee",
  onBackground: "#1f221b",
};

const chatRooms = [
  { id: 1, name: "General Staff Room" },
  { id: 2, name: "Science Department" },
  { id: 3, name: "Ankit Singh: 12414675" },
];

export default function StaffRoom() {
  const [activeRoom, setActiveRoom] = useState(1);
  const [messages, setMessages] = useState({
    1: [{ sender: "Jane", text: "Welcome to the General Staff Room!", time: "10:30" }],
    2: [],
    3: [{ sender: "John", text: "Hi Jane! Ready for our meeting?", time: "10:31" }],
  });
  const [input, setInput] = useState("");
  const [recording, setRecording] = useState(false);
  const [recordingType, setRecordingType] = useState(null);
  const [mediaURL, setMediaURL] = useState(null);
  const mediaRecorder = useRef(null);
  const chunks = useRef([]);
  const previewVideoRef = useRef(null);
  const streamRef = useRef(null);

  const startRecording = async (type) => {
    setRecordingType(type);
    const constraints = type === "audio" ? { audio: true } : { video: true, audio: true };
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    streamRef.current = stream;
    if (type === "video" && previewVideoRef.current) {
      previewVideoRef.current.srcObject = stream;
      previewVideoRef.current.play();
    }
    mediaRecorder.current = new MediaRecorder(stream);
    mediaRecorder.current.ondataavailable = (e) => {
      chunks.current.push(e.data);
    };
    mediaRecorder.current.onstop = () => {
      const blobType = type === "audio" ? "audio/wav" : "video/webm";
      const blob = new Blob(chunks.current, { type: blobType });
      const url = URL.createObjectURL(blob);
      setMediaURL(url);
      const newMessage = {
        sender: "Me",
        time: new Date().toLocaleTimeString().slice(0, 5),
      };
      if (type === "audio") newMessage.audio = url;
      else newMessage.video = url;
      setMessages((prev) => ({
        ...prev,
        [activeRoom]: [...(prev[activeRoom] || []), newMessage],
      }));
      chunks.current = [];
      stream.getTracks().forEach((track) => track.stop());
      if (type === "video" && previewVideoRef.current) {
        previewVideoRef.current.srcObject = null;
      }
    };
    mediaRecorder.current.start();
    setRecording(true);
  };

  const stopRecording = () => {
    if (mediaRecorder.current && recording) {
      mediaRecorder.current.stop();
      setRecording(false);
      setRecordingType(null);
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const message = { sender: "Me", text: input, time: new Date().toLocaleTimeString().slice(0, 5) };
    setMessages((prev) => ({
      ...prev,
      [activeRoom]: [...(prev[activeRoom] || []), message],
    }));
    setInput("");
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "85vh",
        maxWidth: 950,
        margin: "32px auto",
        background: colors.background,
        borderRadius: 20,
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
      }}
    >
      <Sidebar activeRoom={activeRoom} setActiveRoom={setActiveRoom} />
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          height: "100%",
          background: colors.secondaryContainer,
          borderTopRightRadius: 20,
          borderBottomRightRadius: 20,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: 18,
            display: "flex",
            alignItems: "center",
            borderBottom: `1.5px solid ${colors.primary}`,
            background: colors.secondary,
            borderTopRightRadius: 20,
            position: "sticky",
            top: 0,
            zIndex: 1,
          }}
        >
          <span style={{ fontWeight: "700", color: colors.tertiary, fontSize: 18 }}>
            {chatRooms.find((r) => r.id === activeRoom).name}
          </span>
        </div>
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: 24,
            display: "flex",
            flexDirection: "column",
            gap: 13,
          }}
        >
          {(messages[activeRoom] || []).map((msg, i) => (
            <div
              key={i}
              style={{
                alignSelf: msg.sender === "Me" ? "flex-end" : "flex-start",
                background: msg.sender === "Me" ? colors.primary : colors.secondary,
                color: msg.sender === "Me" ? "#fff" : colors.onBackground,
                borderRadius: 12,
                padding: "10px 18px",
                fontSize: 16,
                maxWidth: "75%",
                boxShadow: "0 1px 5px rgba(0, 0, 0, 0.1)",
              }}
            >
              <div style={{ fontWeight: "700", fontSize: 14 }}>{msg.sender}</div>
              {msg.audio ? (
                <audio controls src={msg.audio} />
              ) : msg.video ? (
                <video controls src={msg.video} width="250" />
              ) : (
                <div>{msg.text}</div>
              )}
              <div style={{ fontSize: 11, opacity: 0.6, marginTop: 2 }}>{msg.time}</div>
            </div>
          ))}
        </div>
        <div
          style={{
            borderTop: `1.2px solid ${colors.primary}`,
            padding: 16,
            display: "flex",
            background: colors.secondary,
            borderBottomRightRadius: 20,
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type your message…"
            style={{
              flex: 1,
              borderRadius: 9,
              border: "1.5px solid #cfd8dc",
              background: "#fff",
              padding: "10px 12px",
              fontSize: 16,
              fontFamily: "inherit",
            }}
          />
          <button
            onClick={handleSend}
            style={{
              marginLeft: 12,
              background: colors.primary,
              border: "none",
              color: "#fff",
              borderRadius: 9,
              padding: "10px 22px",
              fontSize: 16,
              fontWeight: "700",
              cursor: "pointer",
            }}
          >
            Send
          </button>
        </div>
        <div
          style={{
            padding: 16,
            display: "flex",
            justifyContent: "center",
            gap: 12,
            borderTop: `1.2px solid ${colors.primary}`,
            background: colors.secondary,
            borderBottomRightRadius: 20,
          }}
        >
          <button
            onClick={() => (recording ? stopRecording() : startRecording("audio"))}
            style={{
              background: recording && recordingType === "audio" ? "#e55353" : colors.primary,
              border: "none",
              color: "#fff",
              borderRadius: 20,
              padding: "10px 20px",
              fontWeight: "700",
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(98, 205, 178, 0.2)",
            }}
          >
            {recording && recordingType === "audio" ? "Stop Audio" : "Record Audio"}
          </button>

          <button
            onClick={() => (recording ? stopRecording() : startRecording("video"))}
            style={{
              background: recording && recordingType === "video" ? "#e55353" : colors.primary,
              border: "none",
              color: "#fff",
              borderRadius: 20,
              padding: "10px 20px",
              fontWeight: "700",
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(98, 205, 178, 0.2)",
            }}
          >
            {recording && recordingType === "video" ? "Stop Video" : "Record Video"}
          </button>
        </div>

        {recordingType === "video" && streamRef.current && (
          <div
            style={{
              position: "absolute",
              width: 320,
              height: 240,
              bottom: 90,
              right: 20,
              borderRadius: 12,
              overflow: "hidden",
              boxShadow: "0 0 10px rgba(0, 0, 0, 0.5)",
            }}
          >
            <video ref={previewVideoRef} autoPlay muted playsInline style={{ width: "100%", height: "100%" }} />
          </div>
        )}
      </div>
    </div>
  );
}
