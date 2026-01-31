import { useState } from "react";
import toast from "react-hot-toast";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const send = () => {
    toast.success("Message sent, We will contact you soon.");
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="container" style={{ padding: "18px 0" }}>
      <div
        className="card glass"
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr",
          gap: 14,
        }}
      >
        {/* Left info */}
        <div style={{ padding: 6 }}>
          <h2 className="h1" style={{ fontSize: 24, marginBottom: 8 }}>
            Contact Us
          </h2>
          <div className="muted" style={{ lineHeight: 1.7 }}>
            Have a question about an order, quotations, or delivery? Send us a message and we’ll help you.
          </div>

          <div style={{ marginTop: 16, display: "grid", gap: 10 }}>
            <div className="infoCard">
              <div className="infoTitle"> Address</div>
              <div className="muted">Colombo, Sri Lanka</div>
            </div>

            <div className="infoCard">
              <div className="infoTitle"> Phone</div>
              <div className="muted">+94 77 123 4567</div>
            </div>

            <div className="infoCard">
              <div className="infoTitle"> Email</div>
              <div className="muted">support@gadgethub.com</div>
            </div>

            <div className="infoCard">
              <div className="infoTitle"> Working Hours</div>
              <div className="muted">Mon–Sat • 9:00 AM – 6:00 PM</div>
            </div>
          </div>
        </div>

        {/* Right form */}
        <div className="card" style={{ borderRadius: 16 }}>
          <div className="cardTitle">Send a Message</div>

          <div className="row" style={{ marginTop: 12 }}>
            <div style={{ flex: 1, minWidth: 220 }}>
              <label>Name</label>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
            </div>
            <div style={{ flex: 1, minWidth: 220 }}>
              <label>Email</label>
              <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" />
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <label>Subject</label>
            <input className="input" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Order issue / Quotation / Delivery" />
          </div>

          <div style={{ marginTop: 12 }}>
            <label>Message</label>
            <textarea
              className="input"
              style={{ minHeight: 120, resize: "vertical" }}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
            />
          </div>

          <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
            <button className="btn" onClick={send} disabled={!name || !email || !message}>
              Send Message
            </button>
            <button
              className="btn outline"
              onClick={() => {
                setName("");
                setEmail("");
                setSubject("");
                setMessage("");
              }}
            >
              Clear
            </button>
          </div>

          <div className="muted" style={{ marginTop: 10 }}>
            
          </div>
        </div>
      </div>
    </div>
  );
}
