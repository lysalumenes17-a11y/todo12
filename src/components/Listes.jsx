import {Trash} from "lucide-react"
import { CheckCircle } from "lucide-react"
import "./listes.css"
export default function Listes({taskList , deleteTask, complete}){
    const iconSize = 16
    return(

        <div className="liste-box">
          <h2>To do</h2>

          <ul>

            {taskList
             .filter((task)=> !task.isComplete)
             .map((task) => (
                <li key={task.id}>
                  <p>{task.title}</p>
                  <p>{task.desc}</p>

                  <button onClick={() => deleteTask(task.id)}>
                    <Trash size={iconSize} color="red"/>
                    Delete
                  </button>


                 <button onClick={() => complete(task.id)}>
                    <CheckCircle size={iconSize} color="green"/>
                    Complete
                 </button>






                </li>
             ))}
</ul>
 </div>
    )
}