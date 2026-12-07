import { RegistrationForm } from "./RegistrationForm";

const INITIAL_VALUES = {
  moduleName: "",
  moduleCode: "",
  description: "",
  credits: "",
};

const FIELDS = [
  {
    name: "moduleName",
    label: "Module Name",
    required: true,
    errorMessage: "Please enter the module name.",
  },
  {
    name: "moduleCode",
    label: "Module Code",
    required: true,
    autoCorrect: "off",
    autoCapitalize: "none",
    spellCheck: false,
    errorMessage: "Please enter the module code.",
  },
  {
    name: "description",
    label: "Description",
    as: "textarea",
    required: true,
    errorMessage: "Please enter a module description.",
  },
  {
    name: "credits",
    label: "Credits",
    type: "text",
    inputMode: "numeric",
    pattern: "\\d+",
    required: true,
    autoCorrect: "off",
    autoCapitalize: "none",
    spellCheck: false,
    hint: "Numeric values only.",
    errorMessage: "Credits is required and must contain only numeric values.",
  },
];

export default function ModuleRegistrationForm() {
  return (
    <RegistrationForm
      title="30. Registration Form for Modules"
      initialValues={INITIAL_VALUES}
      fields={FIELDS}
      submitLabel="Register Module"
    />
  );
}
