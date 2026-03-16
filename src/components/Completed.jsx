import { Trash } from "lucide-react";
import "./completed.css"
export default function Completed({taskList, deleteTask}){
   const iconSize =16;
   return(
     
      <div>
        <h2>Completed</h2>

         <ul>
            
            {taskList
               .filter((task) => task.isComplete)
               .map((task) => (

             <li key={task.id}>

              <p>{task.title}</p>
              <p>{task.desc}</p>


               <button onClick={() => deleteTask(task.id) }>
                <Trash size={iconSize} color="red"/>
                Delete
               </button>

            </li>
             ))}


         </ul>
    </div>
   );

}