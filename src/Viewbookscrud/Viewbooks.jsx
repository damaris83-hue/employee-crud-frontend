import {useState ,useEffect} from "react";
import axios from "axios";
import {  useNavigate } from "react-router-dom";
import Addviews from "./Addviews";
import Updateviews from "./Updateviews";

function Viewbooks(){
   let [Viewbooks,setViewbooks]=useState([]);
   let [show,setShow]=useState(["list"]);
   let[selected,setSelected]=useState(null);

const navigate=useNavigate();

   useEffect(()=>{
    axios.get("http://localhost:8080/api/Viewbooks").then(res=>{
      setViewbooks(res.data);
       }).catch(err=>{
        alert(err);
      })
   }, []);

 const deleteviews =(id) =>{
        if(window.confirm("are you  sure  to delete?")){
            axios.delete(`http://localhost:8080/api/viewbooks/${id}`).then(()=>{
                alert("deleted successfully");
                window.location.reload();
            }).catch((err)=>{
                alert(err);
            }
        
   ) } }

   const Updateviews=(id)=>{
    // console.log("Book ID:" +id);

    navigate("/Update-views/"+id);
   }

   const gotoView=()=>{
    nav("/");
   }
return(
    <>
    <div className="container">
        <div className="row">
            <div className="col-md-10 py-7 text-center">
                <h2>Viewbooks</h2>
                   
                    <button onClick={()=>navigate("/Add-views")} className="btn btn-primary my-2"> + Add Views</button>

                <table className="table table bordered">
                <thead>
                    <tr>
                        <th>id</th>
                        <th>title</th>
                        <th>author</th>
                        <th>isbn</th>
                        <th>price</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {Viewbooks.map((views)=>(
                        
                            <tr key={views.id}>
                            <td>{views.id}</td>
                            <td>{views.title}</td>
                            <td>{views.author}</td>
                            <td>{views.isbn}</td>
                            <td>{views.price}</td>
                            
                            <td>
                                <a href="#" onClick={()=>Updateviews(views.id)} className="btn btn-warning me-2">Update</a>

                                
                             <a href="#"  onClick={()=>deleteviews(views.id)} className="btn btn-danger">Delete</a>
                            </td>
                            
                            </tr>
                          ))
                        }
                     
                </tbody>
                </table>
            </div>
        </div>
    </div>
    </>
)
}
export default Viewbooks;