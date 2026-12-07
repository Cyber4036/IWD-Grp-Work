import { QUESTIONS, SECTIONS } from '../data/assignmentCatalog';
import ExerciseCard from '../layout/ExerciseCard';
import SectionHeader from '../layout/SectionHeader';
import { Welcome, CurrentDate } from '../exercises/fundamentals/question1';
import Hobbieslist from '../exercises/fundamentals/question2';
import Button from '../exercises/fundamentals/question3';
import Profilecard from '../exercises/fundamentals/question4';
import Itemslist from '../exercises/fundamentals/question5';

const SECTION = SECTIONS.find((s) => s.id === 'components');
const SECTION_QUESTIONS = QUESTIONS.filter((q) => q.sectionId === 'components');

export default function ComponentsPage() {
  const [q1, q2, q3, q4, q5] = SECTION_QUESTIONS;

  return (
    <div>
      <SectionHeader section={SECTION} questions={SECTION_QUESTIONS} />

      <div className="exercise-stack">
        <ExerciseCard question={q1}>
          <Welcome />
          <CurrentDate />
        </ExerciseCard>

        <ExerciseCard question={q2}>
          <h2>My Hobbies</h2>
          <Hobbieslist />
        </ExerciseCard>

        <ExerciseCard question={q3}>
          <div className="row">
            <Button text="click me" color="grey" />
            <Button text="delete" color="blue" />
            <Button text="submit" color="green" />
          </div>
        </ExerciseCard>

        <ExerciseCard question={q4}>
          <Profilecard
            name="shaloom"
            age={20}
            email="john.doe@example.com"
          />
        </ExerciseCard>

        <ExerciseCard question={q5}>
          <h2>Items list</h2>
          <Itemslist />
        </ExerciseCard>
      </div>
    </div>
  );
}
