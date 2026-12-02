import { useEffect, useState } from "react";
import axios from "axios";
function ViewEmployees() {

    let [employees, setEmployees] = useState([]);
    useEffect(()=> {

        axios.get("http://localhost:8080/api/employees").then((res) => {
            setEmployees(res.data);
        }).catch((err) => {
                alert(err);
        })

    },[]);
    return(
        <>

        <div className="container">
            <div className="row">
                <div className="col-md-12 py-5 text-center">
                    <h1>Employees List</h1>
                </div>
            </div>
            <div className="row">

                <div className="col-md-12">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Age</th>
                                <th>Salary</th>
                                <th>Phone</th>
                                <th>Email</th>
                                <th>Department</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                employees && employees.map((employee) => {
                                       return(
                                        <tr>
                                            <td>{employee.full_name}</td>
                                            <td>{employee.age}</td>
                                            <td>{employee.salary}</td>
                                            <td>{employee.phone}</td>
                                            <td>{employee.email}</td>
                                            <td>{employee.department}</td>
                                        </tr>
                                       ) 
                                })
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        
        </>
    )
}
export default ViewEmployees;