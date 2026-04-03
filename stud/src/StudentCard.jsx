function StudentCard(props) {
  return (
    <div className="card m-3 shadow" style={{ width: "18rem" }}>
      
      <img src={props.img} className="card-img-top" alt="student" />

      <div className="card-body">
        <h5 className="card-title">{props.name}</h5>
        <h6 className="card-subtitle mb-2 text-muted">{props.course}</h6>
        <p className="card-text">Roll No: {props.roll}</p>

        <button className="btn btn-primary">View Profile</button>
      </div>

    </div>
  );
}

export default StudentCard;