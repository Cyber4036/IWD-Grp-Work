import "./App.css";
import LecturerRegistrationForm from "./components/Q_26";
import StudentRegistrationForm from "./components/Q_27";
import DriverRegistrationForm from "./components/Q_28";
import BookRegistrationForm from "./components/Q_29";
import ModuleRegistrationForm from "./components/Q_30";

export default function App() {
  return (
    <main className="forms-page">
      <h1>Registration Forms</h1>
      <LecturerRegistrationForm />
      <StudentRegistrationForm />
      <DriverRegistrationForm />
      <BookRegistrationForm />
      <ModuleRegistrationForm />
    </main>
  );
}
