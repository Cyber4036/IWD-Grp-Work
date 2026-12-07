import LecturerRegistrationForm from './registration/Q_26';
import StudentRegistrationForm from './registration/Q_27';
import DriverRegistrationForm from './registration/Q_28';
import BookRegistrationForm from './registration/Q_29';
import ModuleRegistrationForm from './registration/Q_30';

const FORMS = [
  { num: '26', title: 'Lecturers', Component: LecturerRegistrationForm },
  { num: '27', title: 'Students', Component: StudentRegistrationForm },
  { num: '28', title: 'Drivers', Component: DriverRegistrationForm },
  { num: '29', title: 'Books', Component: BookRegistrationForm },
  { num: '30', title: 'Modules', Component: ModuleRegistrationForm },
];

export default function FormsPage() {
  return (
    <main className="page-wrap">
      <header className="page-header">
        <div>
          <span className="kicker">Section 6 · Domain Validation Scenarios</span>
          <h1>Registration Forms (26–30)</h1>
          <p className="page-lead">
            Accessible forms with constraint validation, focus-on-error, and live status output.
          </p>
        </div>
      </header>

      <div className="swiss-grid swiss-grid--single">
        {FORMS.map(({ num, title, Component }) => (
          <article key={num} className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">{num}</span>
              <h2 className="cell-title">Registration — {title}</h2>
            </div>
            <div className="cell-body">
              <Component />
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
