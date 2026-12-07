import { RegistrationForm } from "./RegistrationForm";

const INITIAL_VALUES = {
  name: "",
  licenseNumber: "",
  phoneNumber: "",
  vehicleType: "",
};

const FIELDS = [
  {
    name: "name",
    label: "Name",
    required: true,
    autoComplete: "name",
    errorMessage: "Please enter the driver's name.",
  },
  {
    name: "licenseNumber",
    label: "License Number",
    required: true,
    autoCorrect: "off",
    autoCapitalize: "none",
    spellCheck: false,
    errorMessage: "Please enter the driver's license number.",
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
  {
    name: "vehicleType",
    label: "Vehicle Type",
    as: "select",
    required: true,
    options: [
      { value: "car", label: "Car" },
      { value: "truck", label: "Truck" },
      { value: "motorcycle", label: "Motorcycle" },
      { value: "van", label: "Van" },
      { value: "bus", label: "Bus" },
    ],
    errorMessage: "Please select a vehicle type.",
  },
];

export default function DriverRegistrationForm() {
  return (
    <RegistrationForm
      title="28. Registration Form for Drivers"
      initialValues={INITIAL_VALUES}
      fields={FIELDS}
      submitLabel="Register Driver"
    />
  );
}
