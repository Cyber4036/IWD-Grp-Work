import { QUESTIONS, SECTIONS } from '../data/assignmentCatalog';
import ExerciseCard from '../layout/ExerciseCard';
import SectionHeader from '../layout/SectionHeader';
import LoginForm from '../exercises/fundamentals/question11';
import InputField from '../exercises/fundamentals/question12';
import ValidationForm from '../exercises/fundamentals/question13';
import MultiStepForm from '../exercises/fundamentals/question14';
import HobbyCheckboxes from '../exercises/fundamentals/question15';

const SECTION = SECTIONS.find((s) => s.id === 'forms');
const SECTION_QUESTIONS = QUESTIONS.filter((q) => q.sectionId === 'forms');

export default function FormsPage() {
  const [q11, q12, q13, q14, q15] = SECTION_QUESTIONS;

  return (
    <div>
      <SectionHeader section={SECTION} questions={SECTION_QUESTIONS} />

      <div className="exercise-stack">
        <ExerciseCard question={q11}>
          <LoginForm />
        </ExerciseCard>

        <ExerciseCard question={q12}>
          <InputField />
        </ExerciseCard>

        <ExerciseCard question={q13}>
          <ValidationForm />
        </ExerciseCard>

        <ExerciseCard question={q14}>
          <MultiStepForm />
        </ExerciseCard>

        <ExerciseCard question={q15}>
          <HobbyCheckboxes />
        </ExerciseCard>
      </div>
    </div>
  );
}
