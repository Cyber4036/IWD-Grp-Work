import { useState } from "react";

function HoverBox() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="hover-box"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        backgroundColor: isHovered ? "var(--accent)" : "var(--bg-concrete)",
        color: isHovered ? "var(--ink-inverse)" : "var(--ink)",
      }}
    >
      Hover over me
    </div>
  );
}

export default HoverBox;