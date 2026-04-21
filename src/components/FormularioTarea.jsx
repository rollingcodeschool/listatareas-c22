import { useEffect, useState } from "react";
import ListaTarea from "./ListaTarea";

const FormularioTarea = () => {
  const tareasLocalStorage = JSON.parse(localStorage.getItem('listaTareasKey')) || []
  const [listaTareas, setListaTareas] = useState(tareasLocalStorage)
  const [tarea, setTarea] = useState('')

  // esta es la sintaxis de useEffect en montaje y actualizacion de todos los states
  // useEffect(()=>{
  //   console.log('Desde el useEffect')
  // })

  // Este useEffect se ejecuta en montaje y en la actualizacion del state listaTareas
  useEffect(()=>{
    console.log('Desde el useEffect')
    localStorage.setItem('listaTareasKey', JSON.stringify(listaTareas) )
  },[listaTareas])

  const handleSubmit = (e)=>{
   e.preventDefault()
   const tareaBuscada =  listaTareas.find((itemTarea)=> itemTarea.toLowerCase() === tarea.toLowerCase())
   console.log(tareaBuscada)
   if(tareaBuscada){
    return alert('La tarea ya existe')
   }
   //agregar la tarea al array
   setListaTareas([...listaTareas, tarea.trim()])
   //limpiar el form
   setTarea('')
  }

  const borrarTarea = (nombreTarea)=>{
    const tareasFiltradas = listaTareas.filter((item)=> item !== nombreTarea )
    //actualizar el state listaTareas
    setListaTareas(tareasFiltradas)
  }

  return (
    <section>
      <form onSubmit={handleSubmit}>
        <div className="mb-3 d-flex ">
          <input
            type="text"
            className="form-control"
            id="inputTarea"
            placeholder="Ingresa una tarea"
            onChange={(e)=> setTarea(e.target.value)}
            value={tarea}
          />
          <button className="btn btn-primary">Enviar</button>
        </div>
      </form>
      <ListaTarea listaTareas={listaTareas} borrarTarea={borrarTarea}></ListaTarea>
    </section>
  );
};

export default FormularioTarea;
