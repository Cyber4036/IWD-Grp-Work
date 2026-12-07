import { Welcome } from "./question1"
import { CurrentDate } from "./question1"
import Profilecard from "./question4"
import Hobbieslist from "./question2" 
import Itemslist from "./question5"
import Button from "./question3"
import ToggleButton from "./question6"
import Counter from "./question7"
import HoverBox from "./question8"  
import SimpleForm from "./question9"
import Dropdown from "./question10"
import LoginForm from "./question11"
import InputField from "./question12"
import ValidationForm from "./question13" 
import MultiStepForm from "./question14"
import HobbyCheckboxes from "./question15"
function App() {
  return (
    <div>
      <Welcome />
      <CurrentDate />
      <Profilecard name="shaloom" age={20} email="john.doe@example.com" />
      <h2>My Hobbies</h2>
      <Hobbieslist/>
      <h2>Items list</h2>
      <Itemslist/>
      <Button text="click me" color="grey"/>
      <Button text="delete" color="blue"/>
      <Button text="submit" color="green"/>
      <ToggleButton/>
      <Counter/>
      <HoverBox/>
      <SimpleForm/>
      <Dropdown/>
      <LoginForm/>
      <InputField/>
      <ValidationForm/>
      <MultiStepForm/>
      <HobbyCheckboxes/>
    
    </div>
  )

}

export default App

  
