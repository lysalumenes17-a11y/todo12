import {Plus} from "lucide-react"
import "./Formulaire.css"
export default function Formulaire({formData, handleChange,add}){
   const iconSize=16
return(<>
         <div className="title-form"><h1>You may enter your task!</h1>
    
          </div>
      <form className="form-box">
      <input
        type="text"
        name="title"
        placeholder="Enter task"
        onChange={handleChange}
        value={formData.title}

       />
      <input

       type="text"
       name="desc"
       placeholder="Enter task description"
       onChange={handleChange}
       value={formData.desc}
       />
       <button type="button" onClick={()=> add(formData)}>
         <Plus size={iconSize}color="green"/>
         Ajouter
       </button>
      </form>
      </>
   )
 }