function Profilecard({ name, age, email }) {

    return (
        <div className="profile-card">
            <h2>{name}</h2>
            <p>Age: {age}</p>
            <p>Email:{email}</p>
        </div>
    );
}
export default Profilecard;