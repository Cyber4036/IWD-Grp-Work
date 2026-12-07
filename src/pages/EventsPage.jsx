import { QUESTIONS, SECTIONS } from '../data/assignmentCatalog';
import ExerciseCard from '../layout/ExerciseCard';
import SectionHeader from '../layout/SectionHeader';
import ToggleButton from '../exercises/fundamentals/question6';
import Counter from '../exercises/fundamentals/question7';
import HoverBox from '../exercises/fundamentals/question8';
import SimpleForm from '../exercises/fundamentals/question9';
import Dropdown from '../exercises/fundamentals/question10';

const SECTION = SECTIONS.find((s) => s.id === 'events');
const SECTION_QUESTIONS = QUESTIONS.filter((q) => q.sectionId === 'events');

export default function EventsPage() {
  const [q6, q7, q8, q9, q10] = SECTION_QUESTIONS;

  return (
    <div>
      <SectionHeader section={SECTION} questions={SECTION_QUESTIONS} />

      <div className="exercise-stack">
        <ExerciseCard question={q6}>
          <ToggleButton />
        </ExerciseCard>

        <ExerciseCard question={q7}>
          <Counter />
        </ExerciseCard>

        <ExerciseCard question={q8}>
          <HoverBox />
        </ExerciseCard>

        <ExerciseCard question={q9}>
          <SimpleForm />
        </ExerciseCard>

        <ExerciseCard question={q10}>
          <Dropdown />
        </ExerciseCard>
      </div>
    </div>
  );
}
