import { RegistrationForm } from "./RegistrationForm";

const INITIAL_VALUES = {
  name: "",
  email: "",
  subject: "",
  phoneNumber: "",
};

const FIELDS = [
  {
    name: "name",
    label: "Name",
    required: true,
    autoComplete: "name",
    errorMessage: "Please enter the lecturer's name.",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    required: true,
    autoComplete: "email",
    autoCorrect: "off",
    autoCapitalize: "none",
    spellCheck: false,
    pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
    hint: "Format: name@example.com",
    errorMessage: "Enter an email address in the format name@example.com.",
  },
  {
    name: "subject",
    label: "Subject",
    required: true,
    errorMessage: "Please enter the subject taught.",
  },
  {
    name: "phoneNumber",
    label: "Phone Number",
    type: "tel",
    inputMode: "numeric",
    pattern: "\\d+",
    required: true,
    autoComplete: "tel",
    autoCorrect: "off",
    autoCapitalize: "none",
    spellCheck: false,
    hint: "Digits only (0-9).",
    errorMessage: "Please enter a numeric phone number using digits only.",
  },
];

export default function LecturerRegistrationForm() {
  return (
    <RegistrationForm
      title="26. Registration Form for Lecturers"
      initialValues={INITIAL_VALUES}
      fields={FIELDS}
      submitLabel="Register Lecturer"
    />
  );
}
