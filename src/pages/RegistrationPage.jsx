import { QUESTIONS, SECTIONS } from '../data/assignmentCatalog';
import ExerciseCard from '../layout/ExerciseCard';
import SectionHeader from '../layout/SectionHeader';
import LecturerRegistrationForm from '../exercises/registration/Q_26';
import StudentRegistrationForm from '../exercises/registration/Q_27';
import DriverRegistrationForm from '../exercises/registration/Q_28';
import BookRegistrationForm from '../exercises/registration/Q_29';
import ModuleRegistrationForm from '../exercises/registration/Q_30';

const SECTION = SECTIONS.find((s) => s.id === 'registration');
const SECTION_QUESTIONS = QUESTIONS.filter((q) => q.sectionId === 'registration');

export default function RegistrationPage() {
  const [q26, q27, q28, q29, q30] = SECTION_QUESTIONS;

  return (
    <div>
      <SectionHeader section={SECTION} questions={SECTION_QUESTIONS} />

      <div className="exercise-stack">
        <ExerciseCard question={q26}>
          <LecturerRegistrationForm />
        </ExerciseCard>

        <ExerciseCard question={q27}>
          <StudentRegistrationForm />
        </ExerciseCard>

        <ExerciseCard question={q28}>
          <DriverRegistrationForm />
        </ExerciseCard>

        <ExerciseCard question={q29}>
          <BookRegistrationForm />
        </ExerciseCard>

        <ExerciseCard question={q30}>
          <ModuleRegistrationForm />
        </ExerciseCard>
      </div>
    </div>
  );
}
