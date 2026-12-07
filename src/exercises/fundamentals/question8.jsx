import { useState } from "react";

function HoverBox() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        backgroundColor: isHovered ? "blue" : "grey",
        padding: 40,
        width: 200,
        textAlign: "center",
      }}
    >
      Hover over me
    </div>
  );
}

export default HoverBox;