import { useState } from "react";

function HobbyCheckboxes() {
  const options = ["Reading", "Coding", "Football", "Music"];
  const [selected, setSelected] = useState([]);

  const handleToggle = (option) => {
    if (selected.includes(option)) {
      setSelected(selected.filter((item) => item !== option));
    } else {
      setSelected([...selected, option]);
    }
  };

  return (
    <div>
      <h3>Choose your hobbies</h3>
      {options.map((option) => (
        <label key={option} style={{ display: "block" }}>
          <input
            type="checkbox"
            checked={selected.includes(option)}
            onChange={() => handleToggle(option)}
          />
          {option}
        </label>
      ))}

      <p>Selected: {selected.length ? selected.join(", ") : "None"}</p>
    </div>
  );
}

export default HobbyCheckboxes;