import { useState } from "react";

function Dropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("Choose an option");
  const options = ["Kigali", "Huye", "Musanze"];

  return (
    <div style={{ width: 200 }}>
      <button onClick={() => setIsOpen(!isOpen)} style={{ width: "100%" }}>
        {selected} {isOpen ? "▲" : "▼"}
      </button>

      {isOpen && (
        <ul style={{ listStyle: "none", margin: 0, padding: 0, border: "1px solid gray" }}>
          {options.map((opt) => (
            <li
              key={opt}
              onClick={() => {
                setSelected(opt);
                setIsOpen(false);
              }}
              style={{ padding: 8, cursor: "pointer" }}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dropdown;