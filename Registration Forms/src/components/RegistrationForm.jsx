import { useId, useRef, useState } from "react";

/**
 * Accessible form field supporting input, select, and textarea controls.
 * Defers error display until blur or form submission, and clears errors as soon as fixed.
 */
export function FormField({
  label,
  name,
  type = "text",
  as = "input",
  hint,
  errorMessage,
  required = false,
  isInvalid = false,
  value,
  onChange,
  onBlur,
  children,
  ...rest
}) {
  const baseId = useId();
  const inputId = `${baseId}-${name}`;
  const hintId = hint ? `${baseId}-hint` : undefined;
  const errorId = `${baseId}-error`;

  const describedBy = [hintId, isInvalid ? errorId : undefined]
    .filter(Boolean)
    .join(" ");

  const sharedProps = {
    id: inputId,
    name,
    value,
    required,
    onChange,
    onBlur,
    "aria-invalid": isInvalid ? "true" : "false",
    ...(describedBy ? { "aria-describedby": describedBy } : {}),
    className: isInvalid ? "user-invalid-fallback" : undefined,
    ...rest,
  };

  return (
    <div className="field">
      <label htmlFor={inputId}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {hint && (
        <span id={hintId} className="hint">
          {hint}
        </span>
      )}
      {as === "select" ? (
        <select {...sharedProps}>{children}</select>
      ) : as === "textarea" ? (
        <textarea {...sharedProps} />
      ) : (
        <input type={type} {...sharedProps} />
      )}
      <div id={errorId} className="error-msg">
        <span role="img" aria-label="Error">
          ❌
        </span>{" "}
        {errorMessage}
      </div>
    </div>
  );
}

/**
 * Shared registration form wrapper handling validation state, focus on error,
 * reset, and accessible submission status announcements.
 */
export function RegistrationForm({
  title,
  initialValues,
  fields,
  submitLabel = "Register",
}) {
  const headingId = useId();
  const formRef = useRef(null);
  const [values, setValues] = useState(initialValues);
  const [invalidFields, setInvalidFields] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (invalidFields[name] && e.target.validity.valid) {
      setInvalidFields((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleBlur = (e) => {
    const { name, value, validity } = e.target;
    if (!name) return;
    if (value !== "" || invalidFields[name]) {
      setInvalidFields((prev) => ({ ...prev, [name]: !validity.valid }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      const nextInvalid = {};
      let firstInvalidEl = null;

      for (const el of form.elements) {
        if (!el.name) continue;
        const invalid = !el.validity.valid;
        nextInvalid[el.name] = invalid;
        if (invalid && !firstInvalidEl) {
          firstInvalidEl = el;
        }
      }

      setInvalidFields(nextInvalid);
      setSubmittedData(null);
      firstInvalidEl?.focus();
      return;
    }

    setInvalidFields({});
    setSubmittedData(values);
  };

  const handleReset = () => {
    setValues(initialValues);
    setInvalidFields({});
    setSubmittedData(null);
  };

  return (
    <section className="form-card">
      <h2 id={headingId}>{title}</h2>
      <form
        ref={formRef}
        aria-labelledby={headingId}
        noValidate
        onSubmit={handleSubmit}
        onReset={handleReset}
      >
        {fields.map(({ name, options, ...fieldProps }) => (
          <FormField
            key={name}
            name={name}
            value={values[name]}
            isInvalid={Boolean(invalidFields[name])}
            onChange={handleChange}
            onBlur={handleBlur}
            {...fieldProps}
          >
            {options && (
              <>
                <option value="" disabled>
                  Select a {fieldProps.label.toLowerCase()}...
                </option>
                {options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </>
            )}
          </FormField>
        ))}

        <div className="form-actions">
          <button type="submit">{submitLabel}</button>
          <button type="button" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>

      <div role="status" aria-live="polite">
        {submittedData && (
          <div className="submit-status">
            <strong>Registration submitted successfully:</strong>
            <pre>{JSON.stringify(submittedData, null, 2)}</pre>
          </div>
        )}
      </div>
    </section>
  );
}
