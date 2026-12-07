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

      <section id="sec-components" className="section-block">
        <div className="section-bar">
          <h2>1. Components</h2>
          <span>Q01 – Q05</span>
        </div>

        <div className="swiss-grid">
          <article className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">01</span>
              <div>
                <h3 className="cell-title">Welcome &amp; Current Date</h3>
                <p className="cell-prompt">Functional components displaying a welcome message and today&apos;s date.</p>
              </div>
            </div>
            <div className="cell-body">
              <Welcome />
              <CurrentDate />
            </div>
          </article>

          <article className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">02</span>
              <div>
                <h3 className="cell-title">Hobbies Parent &amp; Child</h3>
                <p className="cell-prompt">Parent list rendering a child component per hobby.</p>
              </div>
            </div>
            <div className="cell-body">
              <h4>My Hobbies</h4>
              <Hobbieslist />
            </div>
          </article>

          <article className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">03</span>
              <div>
                <h3 className="cell-title">Reusable Button</h3>
                <p className="cell-prompt">Customizable text and color props.</p>
              </div>
            </div>
            <div className="cell-body row">
              <Button text="click me" color="grey" />
              <Button text="delete" color="blue" />
              <Button text="submit" color="green" />
            </div>
          </article>

          <article className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">04</span>
              <div>
                <h3 className="cell-title">Profile Card</h3>
                <p className="cell-prompt">Accepts name, age, and email props.</p>
              </div>
            </div>
            <div className="cell-body">
              <Profilecard name="shaloom" age={20} email="john.doe@example.com" />
            </div>
          </article>

          <article className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">05</span>
              <div>
                <h3 className="cell-title">Items List (.map)</h3>
                <p className="cell-prompt">List of items rendered using .map().</p>
              </div>
            </div>
            <div className="cell-body">
              <h4>Items list</h4>
              <Itemslist />
            </div>
          </article>
        </div>
      </section>

      <section id="sec-events" className="section-block">
        <div className="section-bar">
          <h2>2. Events</h2>
          <span>Q06 – Q10</span>
        </div>

        <div className="swiss-grid">
          <article className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">06</span>
              <div>
                <h3 className="cell-title">Toggle Button</h3>
                <p className="cell-prompt">Toggles between &quot;ON&quot; and &quot;OFF&quot; states on click.</p>
              </div>
            </div>
            <div className="cell-body">
              <ToggleButton />
            </div>
          </article>

          <article className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">07</span>
              <div>
                <h3 className="cell-title">Counter</h3>
                <p className="cell-prompt">Increment, decrement, and reset buttons.</p>
              </div>
            </div>
            <div className="cell-body">
              <Counter />
            </div>
          </article>

          <article className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">08</span>
              <div>
                <h3 className="cell-title">Hover Box</h3>
                <p className="cell-prompt">Changes background color when hovered over.</p>
              </div>
            </div>
            <div className="cell-body">
              <HoverBox />
            </div>
          </article>

          <article className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">09</span>
              <div>
                <h3 className="cell-title">Console Submit Form</h3>
                <p className="cell-prompt">Logs user input to the console when submitted.</p>
              </div>
            </div>
            <div className="cell-body">
              <SimpleForm />
            </div>
          </article>

          <article className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">10</span>
              <div>
                <h3 className="cell-title">Dropdown Menu</h3>
                <p className="cell-prompt">Shows and hides options when clicked.</p>
              </div>
            </div>
            <div className="cell-body">
              <Dropdown />
            </div>
          </article>
        </div>
      </section>

      <section id="sec-forms" className="section-block">
        <div className="section-bar">
          <h2>3. Forms Handling</h2>
          <span>Q11 – Q15</span>
        </div>

        <div className="swiss-grid">
          <article className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">11</span>
              <div>
                <h3 className="cell-title">Simple Login Form</h3>
                <p className="cell-prompt">Username and password fields.</p>
              </div>
            </div>
            <div className="cell-body">
              <LoginForm />
            </div>
          </article>

          <article className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">12</span>
              <div>
                <h3 className="cell-title">Controlled Input</h3>
                <p className="cell-prompt">Displays the entered value live below the input.</p>
              </div>
            </div>
            <div className="cell-body">
              <InputField />
            </div>
          </article>

          <article className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">13</span>
              <div>
                <h3 className="cell-title">Validated Form</h3>
                <p className="cell-prompt">Validates email format and password length.</p>
              </div>
            </div>
            <div className="cell-body">
              <ValidationForm />
            </div>
          </article>

          <article className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">14</span>
              <div>
                <h3 className="cell-title">Multi-Step Form</h3>
                <p className="cell-prompt">Step-by-step details: personal, address, and payment.</p>
              </div>
            </div>
            <div className="cell-body">
              <MultiStepForm />
            </div>
          </article>

          <article className="grid-cell">
            <div className="cell-head">
              <span className="cell-num">15</span>
              <div>
                <h3 className="cell-title">Checkbox Group</h3>
                <p className="cell-prompt">Multiple checkboxes displaying selected options.</p>
              </div>
            </div>
            <div className="cell-body">
              <HobbyCheckboxes />
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
