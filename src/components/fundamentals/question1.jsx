function Welcome(){
    return <h1>Welcome to React!</h1>
}

function CurrentDate(){
    const today = new Date().toLocaleDateString();
    return <p>Today's date is: {today}</p>
}

export { Welcome, CurrentDate };