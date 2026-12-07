import { useState } from "react";

function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    cardName: "",
    cardLast4: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const next = () => setStep((prev) => prev + 1);
  const back = () => setStep((prev) => prev - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Final data:", form);
    alert("Form submitted!");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10, width: 280 }}>
      <h3>Step {step} of 3</h3>

      {step === 1 && (
        <>
          <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} />
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        </>
      )}

      {step === 2 && (
        <>
          <input name="address" placeholder="Address" value={form.address} onChange={handleChange} />
          <input name="city" placeholder="City" value={form.city} onChange={handleChange} />
        </>
      )}

      {step === 3 && (
        <>
          <input name="cardName" placeholder="Name on card" value={form.cardName} onChange={handleChange} />
          <input name="cardLast4" placeholder="Last 4 digits" maxLength={4} value={form.cardLast4} onChange={handleChange} />
        </>
      )}

      <div style={{ display: "flex", gap: 8 }}>
        {step > 1 && <button type="button" onClick={back}>Back</button>}
        {step < 3 && <button type="button" onClick={next}>Next</button>}
        {step === 3 && <button type="submit">Submit</button>}
      </div>
    </form>
  );
}

export default MultiStepForm;