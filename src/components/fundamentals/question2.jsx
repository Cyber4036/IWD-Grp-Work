const hobbies = ["checkers", "coding", "basketball"];
function Hobby({name}){
    return <li>{name}</li>
}
export default function Hobbieslist(){
    return(
        <ul>
            {hobbies.map((hobby) => (
               <Hobby key={hobby} name={hobby} />
            ))}
        </ul>
    )
}