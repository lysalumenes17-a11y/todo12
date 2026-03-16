import "./todo.css"
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Completed from "../components/Completed";
import Formulaire from "../components/Formulaire";
import Listes from "../components/Listes";

export default function Todo(){
  const [formData, setFormData]= useState({
    title:"",
    desc:"",
    isComplete:false,
  });
  const [taskList, setTaskList] = useState([]);

    function handleChange(event) {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  }

    function add(task) {
    const newTask = { ...task, id: uuidv4(),isComplete: false };
    setTaskList((previous) => [...previous, newTask]);
    setFormData({ title: "", desc: "",isComplete:false });
  }

  function deleteTask(id) {
    const newList = taskList.filter((task) => task.id !== id);
    setTaskList(newList);
  }

    function complete(id){
        const updated = taskList.map((task) => {
          if (task.id===id){
            return{...task, isComplete:true};
          }
            return task;
        });

        setTaskList(updated);
    }

    return(
       <>
       <section className="todo">
            <Formulaire
         formData={formData}
         handleChange={handleChange}
         add={add}
         />
          <div className="todo1">
     

         <div className="todo2">
           <Listes
          taskList={taskList}
          deleteTask={deleteTask}
          complete={complete}
         />
         </div>

         <div className="todo3">
          <Completed
          taskList={taskList}
          deleteTask={deleteTask}
          />
         </div>
       </div>
       </section>
         </>

 )
}