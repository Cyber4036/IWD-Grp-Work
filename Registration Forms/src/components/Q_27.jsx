import { RegistrationForm } from "./RegistrationForm";

const INITIAL_VALUES = {
  firstName: "",
  lastName: "",
  email: "",
  studentId: "",
  dateOfBirth: "",
};

const FIELDS = [
  {
    name: "firstName",
    label: "First Name",
    required: true,
    autoComplete: "given-name",
    errorMessage: "Please enter your first name.",
  },
  {
    name: "lastName",
    label: "Last Name",
    required: true,
    autoComplete: "family-name",
    errorMessage: "Please enter your last name.",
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
    hint: "Format: student@example.com",
    errorMessage: "Enter an email address in the format student@example.com.",
  },
  {
    name: "studentId",
    label: "Student ID",
    required: true,
    pattern: "[A-Za-z0-9]+",
    autoCorrect: "off",
    autoCapitalize: "none",
    spellCheck: false,
    hint: "Alphanumeric characters only (letters and numbers).",
    errorMessage: "Student ID must contain only alphanumeric characters (A-Z, 0-9).",
  },
  {
    name: "dateOfBirth",
    label: "Date of Birth",
    type: "date",
    required: true,
    autoComplete: "bday",
    errorMessage: "Please select your date of birth.",
  },
];

export default function StudentRegistrationForm() {
  return (
    <RegistrationForm
      title="27. Registration Form for Students"
      initialValues={INITIAL_VALUES}
      fields={FIELDS}
      submitLabel="Register Student"
    />
  );
}
