import StudentCard from "./StudentCard";

function App() {
  return (
    <div className="container mt-4 d-flex flex-wrap justify-content-center">

      <StudentCard 
        name="Ali" 
        course="React JS" 
        roll="101"
        img="https://randomuser.me/api/portraits/men/1.jpg"
      />

      <StudentCard 
        name="Sara" 
        course="jQuery" 
        roll="102"
        img="https://randomuser.me/api/portraits/women/2.jpg"
      />

      <StudentCard 
        name="Ahmed" 
        course="JavaScript" 
        roll="103"
        img="https://randomuser.me/api/portraits/men/3.jpg"
      />

    </div>
  );
}

export default App;