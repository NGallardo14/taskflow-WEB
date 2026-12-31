import '../styles/App.css'
import '../styles/index.css'
import taskService from '../services/taskService.js'
import { useEffect, useState } from 'react'
import { Pencil, Trash2, MoreVertical  } from 'lucide-react'

function formatDate(date){
    return new Date(date).toLocaleDateString('es-ES')
}

function getStatusClass(status){
    switch(status){
        case "Creada":
            return "StatusCreated"
        case "En curso":
            return "StatusInProgress"
        case "En pausa":
            return "StatusPaused"
        case "Finalizada":
            return "StatusCompleted"
        default:
            return "StatusUnknown"
    }
}



function Dashboard(){
    const [ tasks, setTasks ] = useState([])
    useEffect(() => {
        taskService.getTasks()
        .then(function (response){
                setTasks(response.tasks)
            }
        )
        .catch(function (error){
            console.error(error)
        });
    }, [])

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [ isDeleteModalOpen, setIsDeleteModalOpen ] = useState(false)
    const [ isStatusModalOpen, setStatusModalOpen ] = useState(false)
    const [ isUpdateModalOpen, setIsUpdateModalOpen] = useState(false)
    const [ taskToUpdate, setTaskToUpdate ] = useState(0)
    const [ newStatus, setNewStatus ] = useState("Creada")
    const [ name, setName ] = useState("")
    const [ description, setDescription ] = useState("")
    const [ due_date, setDueDate ] = useState("")
    function handleCreateTask(){
        const params = {
            name: name,
            description: description,
            due_date: due_date || null
        }

        taskService.postTask(params)
        .then(function () {
            setName("")
            setDescription("")
            setDueDate("")
            return taskService.getTasks()
            
        })
        .then(function (response) {
            setTasks(response.tasks)
            setIsModalOpen(false)
        })
        .catch(function (error) {
            console.error(error)
        })
    }

    function handleUpdateStatus(id, newStatus){
        
        taskService.updateStatus(id, newStatus)
        .then(function () {
            setNewStatus("Creada")
            setTaskToUpdate(0)
            return taskService.getTasks()
            
        })
        .then(function (response) {
            setTasks(response.tasks)
            setStatusModalOpen(false)
        })
        .catch(function (error) {
            console.error(error)
        })
    }
    
    function handleDeleteTask(id){

        taskService.deleteTask(id)
        .then(function () {
            setTaskToUpdate(0)
            return taskService.getTasks()
        })
        .then(function (response) {
            setTasks(response.tasks)
            setIsModalOpen(false)
        })
        .catch(function (error) {
            console.error(error)
        })
    }

    function handleUpdateTask(id){

        const paramsUpdate = {
            name: name,
            description: description,
            due_date: due_date || null
        }
        
        taskService.patchTask(id, paramsUpdate)
        .then(function () {
            setName("")
            setDescription("")
            setDueDate("")
            return taskService.getTasks()
            
        })
        .then(function (response) {
            setTasks(response.tasks)
            setIsUpdateModalOpen(false)
        })
        .catch(function (error) {
            console.error(error)
        })
    }

    function clearAll(){
        setName("")
        setDescription("")
        setDueDate("")
        setTaskToUpdate(0)
    }
    return (
        <>
        <header>
            <h1 className="titulo">TaskFlow Web</h1>
            <p className="desc">Gestión de tareas</p>
        </header>
        <div className="resumen">
            <div className="tarjeta-resumen">
                <h3 className="numero">{tasks.length}</h3>
                <p className="desc-resumen">Total tareas</p>
            </div>
            <div className="tarjeta-resumen">
                <h3 className="numero">{tasks.filter((task) => task.status == "En curso").length}</h3>
                <p className="desc-resumen">Total tareas en curso</p>
            </div>
            <div className="tarjeta-resumen">
                <h3 className="numero">{tasks.filter((task) => task.status == "Finalizada").length}</h3>
                <p className="desc-resumen">Total tareas finalizadas</p>
            </div>
        </div>
        <section id="lista-tareas">
            <div className="cabecera-tareas">
                <h3>Mis tareas</h3>
                <button className="button" onClick={() => setIsModalOpen(true)}>Nueva tarea</button>
            </div>
            <div className="tareas">
                {tasks.length === 0 ? (
                    <p className="sin-tareas">No hay tareas disponibles.</p>
                ) : (
                    tasks.map((task) => (
                    <div className="tarea" key={task.id}>
                        <div className="cabecera">
                            <h4>{task.name}</h4>
                            <button className='button neutral' onClick={() =>{setTaskToUpdate(task.id); setIsUpdateModalOpen(true); setName(task.name); setDescription(task.description); setDueDate(task.due_date)}}> <Pencil size={18} /></button>
                            <button className='button error' onClick={() => {setTaskToUpdate(task.id); setIsDeleteModalOpen(true)}}> <Trash2 size={18} /></button>
                            <button className='button' onClick={() => {setTaskToUpdate(task.id); setStatusModalOpen(true)}}> <MoreVertical size={18} /></button>
                        </div>
                        <p>{task.description || "Esta tarea no tiene descripción."}</p>
                        <div className="parametros">
                            <div className={`estado ${getStatusClass(task.status)}`}>
                                <p>{task.status}</p>
                            </div>
                            <div className="fecha_limite">
                                {task.due_date ? formatDate(task.due_date) : "Sin fecha"}
                            </div>
                        </div>
                    </div>
                    ))
                )}
            </div>

            {isModalOpen  && (
                <div className="modal">
                    <div className="contenido-modal">
                        <div className="cabecera">
                            <h2>Crear nueva tarea</h2>
                            <button className='button error' onClick={() => {setIsModalOpen(false); clearAll()}}>Cerrar</button>
                        </div>
                        <div className="contenido">
                            <label>Nombre de la tarea</label>
                            <input type="text" name="name" id="name" value={name} onChange={(event) => setName(event.target.value)} required/>
                            <label>Descripción de la tarea</label>
                            <textarea name="description" id="description" value={description} onChange={(event) => setDescription(event.target.value)}></textarea>
                            <label>Fecha límite</label>
                            <input type="datetime-local" name="due_date" id="due_date" value={due_date} onChange={(event) => setDueDate(event.target.value)}/>
                        </div>
                        <button className='button' onClick={() => handleCreateTask()}>Crear tarea</button>
                    </div>
                </div>
            )}

            {isUpdateModalOpen  && (
                <div className="modal">
                    <div className="contenido-modal">
                        <div className="cabecera">
                            <h2>Modificando tarea: {tasks.find((task) => task.id === taskToUpdate)?.name}</h2>
                            <button className='button error' onClick={() => { setIsUpdateModalOpen(false); clearAll() }}>Cerrar</button>
                        </div>
                        <div className="contenido">
                            <label>Nombre de la tarea</label>
                            <input type="text" name="name" id="name" value={name} onChange={(event) => setName(event.target.value)} required/>
                            <label>Descripción de la tarea</label>
                            <textarea name="description" id="description" value={description} onChange={(event) => setDescription(event.target.value)}></textarea>
                            <label>Fecha límite</label>
                            <input type="datetime-local" name="due_date" id="due_date" value={due_date} onChange={(event) => setDueDate(event.target.value)}/>
                        </div>
                        <button className='button' onClick={() => handleUpdateTask(tasks.find((task) => task.id === taskToUpdate)?.id)}>Crear tarea</button>
                    </div>
                </div>
            )}

            {isDeleteModalOpen && (
                <div className="modal">
                    <div className="contenido-modal">
                        <div className="cabecera">
                            <h2>¿Desea eliminar la tarea: {tasks.find((task) => task.id === taskToUpdate)?.name}?</h2>
                        </div>
                        <div className='botonera'>
                            <button className='button' onClick={() => {handleDeleteTask(taskToUpdate); setIsDeleteModalOpen(false) }}>Sí</button>
                            <button className='button error' onClick={() => {setIsDeleteModalOpen(false); clearAll() }}>Cancelar</button>
                        </div>
                        
                    </div>
                </div>
            )}

            {isStatusModalOpen && (
                <div className="modal">
                    <div className="contenido-modal">
                        <div className="cabecera">
                            <h3>Cambiar estado de la tarea: {tasks.find((task) => task.id === taskToUpdate)?.name}</h3>
                        </div>
                        <div className="contenido">
                            <label htmlFor="status">Nuevo estado</label>
                                <select
                                    id="status"
                                    value={newStatus}
                                    onChange={(event) => setNewStatus(event.target.value)}
                                >
                                    <option value="Creada">Creada</option>
                                    <option value="En curso">En curso</option>
                                    <option value="En pausa">En pausa</option>
                                    <option value="Finalizada">Finalizada</option>
                                </select>
                        </div>
                        <div className='botonera'>
                            <button className='button' onClick={() => {handleUpdateStatus(taskToUpdate, newStatus); setStatusModalOpen(false) }}>Confirmar</button>
                            <button className='button error' onClick={() => {setStatusModalOpen(false); clearAll()}}>Cancelar</button>
                        </div>
                        
                    </div>
                </div>
            )}
        </section>
        </>
    )
}

export default Dashboard