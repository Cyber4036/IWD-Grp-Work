import { RegistrationForm } from "./RegistrationForm";

const INITIAL_VALUES = {
  bookTitle: "",
  author: "",
  isbn: "",
  publishedYear: "",
};

const FIELDS = [
  {
    name: "bookTitle",
    label: "Book Title",
    required: true,
    errorMessage: "Please enter the book title.",
  },
  {
    name: "author",
    label: "Author",
    required: true,
    errorMessage: "Please enter the author's name.",
  },
  {
    name: "isbn",
    label: "ISBN",
    required: true,
    autoCorrect: "off",
    autoCapitalize: "none",
    spellCheck: false,
    errorMessage: "Please enter the book's ISBN.",
  },
  {
    name: "publishedYear",
    label: "Published Year",
    type: "text",
    inputMode: "numeric",
    pattern: "\\d{4}",
    maxLength: 4,
    required: true,
    autoCorrect: "off",
    autoCapitalize: "none",
    spellCheck: false,
    hint: "Four-digit year (e.g., 2024).",
    errorMessage: "Published Year must be a four-digit number (e.g., 2024).",
  },
];

export default function BookRegistrationForm() {
  return (
    <RegistrationForm
      title="29. Registration Form for Books"
      initialValues={INITIAL_VALUES}
      fields={FIELDS}
      submitLabel="Register Book"
    />
  );
}
