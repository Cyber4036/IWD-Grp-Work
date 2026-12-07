import { useState } from "react";

function ValidatedForm() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log("Valid form:", form);
      setSuccess(true);
    } else {
      setSuccess(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="stack-form">
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      {errors.email && <span className="msg-error">{errors.email}</span>}

      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
      {errors.password && <span className="msg-error">{errors.password}</span>}

      <button type="submit">Submit</button>
      {success && <p className="msg-success">Form submitted successfully!</p>}
    </form>
  );
}

export default ValidatedForm;