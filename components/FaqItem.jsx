import { useState, useRef } from "react";
export default function FaqItem({ question, children }) {
  const [open, setOpen] = useState(false);
  const inner = useRef(null);
  return (
    <div className={"faq-item" + (open ? " open" : "")}>
      <button
        className="faq-question"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span>{question}</span>
        <span className="faq-toggle-box">
          <span className="faq-toggle">{open ? "–" : "+"}</span>
        </span>
      </button>
      <div
        className="faq-answer"
        style={{ height: open ? inner.current?.scrollHeight : 0 }}
      >
        <div className="faq-answer-inner" ref={inner}>
          {children}
        </div>
      </div>
    </div>
  );
}
