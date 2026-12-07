const items =[
    {id: 1, name:"laptop" ,price: 800},
    {id:2 ,name:"phone" ,price:400},
    {id:3, name:"table" ,price:300},
];
function Itemslist(){
    return(
        <ul>
            {items.map((p)=>(
                <li key={p.id}>
                    {p.name} costs ${p.price}
                </li>
            ))}
        </ul>
    
    )
}
export default Itemslist;