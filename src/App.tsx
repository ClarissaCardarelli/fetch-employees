import { useState } from "react";
import EmployeeCard from "./components/EmployeeCard";
import sampleEmployee from "./data/sampleEmp";

function App() {
  const [employee, setEmployee] = useState(sampleEmployee);

  const getEmployee = () => {
    //send the request
    fetch("https://randomuser.me/api?nat=en")
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setEmployee(data.results[0]);
      });
  };

  return (
    <>
      <EmployeeCard employee={employee} />
      <button type="button" onClick={getEmployee}>
        Get employee
      </button>
    </>
  );
}

export default App;
