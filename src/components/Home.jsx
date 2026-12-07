import { Welcome, CurrentDate } from './fundamentals/question1';
import Hobbieslist from './fundamentals/question2';
import Button from './fundamentals/question3';
import Profilecard from './fundamentals/question4';
import Itemslist from './fundamentals/question5';
import ToggleButton from './fundamentals/question6';
import Counter from './fundamentals/question7';
import HoverBox from './fundamentals/question8';
import SimpleForm from './fundamentals/question9';
import Dropdown from './fundamentals/question10';
import LoginForm from './fundamentals/question11';
import InputField from './fundamentals/question12';
import ValidationForm from './fundamentals/question13';
import MultiStepForm from './fundamentals/question14';
import HobbyCheckboxes from './fundamentals/question15';

const SECTIONS = [
  {
    id: 'sec-components',
    title: '1. Components',
    range: 'Q01 – Q05',
    items: [
      { num: '01', title: 'Welcome & Current Date', prompt: "Functional components displaying a welcome message and today's date.", render: () => <><Welcome /><CurrentDate /></> },
      { num: '02', title: 'Hobbies Parent & Child', prompt: 'Parent list rendering a child component per hobby.', render: () => <><h4>My Hobbies</h4><Hobbieslist /></> },
      { num: '03', title: 'Reusable Button', prompt: 'Customizable text and color props.', bodyClass: 'row', render: () => <><Button text="click me" color="grey" /><Button text="delete" color="blue" /><Button text="submit" color="green" /></> },
      { num: '04', title: 'Profile Card', prompt: 'Accepts name, age, and email props.', render: () => <Profilecard name="shaloom" age={20} email="john.doe@example.com" /> },
      { num: '05', title: 'Items List (.map)', prompt: 'List of items rendered using .map().', render: () => <><h4>Items list</h4><Itemslist /></> },
    ],
  },
  {
    id: 'sec-events',
    title: '2. Events',
    range: 'Q06 – Q10',
    items: [
      { num: '06', title: 'Toggle Button', prompt: 'Toggles between "ON" and "OFF" states on click.', render: () => <ToggleButton /> },
      { num: '07', title: 'Counter', prompt: 'Increment, decrement, and reset buttons.', render: () => <Counter /> },
      { num: '08', title: 'Hover Box', prompt: 'Changes background color when hovered over.', render: () => <HoverBox /> },
      { num: '09', title: 'Console Submit Form', prompt: 'Logs user input to the console when submitted.', render: () => <SimpleForm /> },
      { num: '10', title: 'Dropdown Menu', prompt: 'Shows and hides options when clicked.', render: () => <Dropdown /> },
    ],
  },
  {
    id: 'sec-forms',
    title: '3. Forms Handling',
    range: 'Q11 – Q15',
    items: [
      { num: '11', title: 'Simple Login Form', prompt: 'Username and password fields.', render: () => <LoginForm /> },
      { num: '12', title: 'Controlled Input', prompt: 'Displays the entered value live below the input.', render: () => <InputField /> },
      { num: '13', title: 'Validated Form', prompt: 'Validates email format and password length.', render: () => <ValidationForm /> },
      { num: '14', title: 'Multi-Step Form', prompt: 'Step-by-step details: personal, address, and payment.', render: () => <MultiStepForm /> },
      { num: '15', title: 'Checkbox Group', prompt: 'Multiple checkboxes displaying selected options.', render: () => <HobbyCheckboxes /> },
    ],
  },
];

export default function Home() {
  return (
    <main className="page-wrap">
      <header className="page-header">
        <div>
          <span className="kicker">Interactive Web Development · Group Assignment No. 3</span>
          <h1>React JS Exercises (01–15)</h1>
          <p className="page-lead">
            Components, Events, and Forms Handling arranged on a unified Swiss grid. Use the top
            navigation for Routing, React.memo (21–25), and Registration Forms (26–30).
          </p>
        </div>

        <nav className="section-nav" aria-label="Section anchors">
          <a href="#sec-components" className="jump-link">01–05 Components</a>
          <a href="#sec-events" className="jump-link">06–10 Events</a>
          <a href="#sec-forms" className="jump-link">11–15 Forms</a>
        </nav>
      </header>

      {SECTIONS.map(({ id, title, range, items }) => (
        <section key={id} id={id} className="section-block">
          <div className="section-bar">
            <h2>{title}</h2>
            <span>{range}</span>
          </div>

          <div className="swiss-grid">
            {items.map(({ num, title: itemTitle, prompt, bodyClass, render }) => (
              <article key={num} className="grid-cell">
                <div className="cell-head">
                  <span className="cell-num">{num}</span>
                  <div>
                    <h3 className="cell-title">{itemTitle}</h3>
                    <p className="cell-prompt">{prompt}</p>
                  </div>
                </div>
                <div className={`cell-body ${bodyClass ?? ''}`.trim()}>{render()}</div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}