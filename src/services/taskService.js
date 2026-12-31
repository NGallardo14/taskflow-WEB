
function getTasks(){
    var headers = new Headers();
    var config_params = {
        method : "GET",
        headers: headers,
        mode: "cors",
        cache: "default"
    };

    return fetch("http://127.0.0.1:8000/tasks", config_params)
    .then(function (response){
        if(!response.ok){
            throw new Error("Ha ocurrido un error al obtener las tareas");
        }

        return response.json()
    })
    .catch(function (error){
        console.error("Error en getTasks:", error)
        throw error;
    });
}


function postTask(params){
    var headers = new Headers();
    headers.append("Content-Type", "application/json")
    var config_params = {
        method : "POST",
        headers: headers,
        mode: "cors",
        cache: "default",
        body : JSON.stringify(params),
    };

    return fetch("http://127.0.0.1:8000/tasks", config_params)
    .then(function (response){
        if(!response.ok){
            throw new Error("Ha ocurrido un error al crear la tarea");
        }

        return response.json()
    })
    .catch(function (error){
        console.error("Error en postTask:", error)
        throw error;
    });
}

function deleteTask(id){
    var headers = new Headers()

    var config_params = {
        method : "DELETE",
        headers: headers,
        mode: "cors",
        cache: "default",
    }

    return fetch("http://127.0.0.1:8000/tasks/" + id, config_params)
    .then(function (){
        return "OK"
    })
    .catch(function (error){
        console.error("Error en deleteTask:", error)
        throw error;
    });
}

function updateStatus(id, status){
    var headers = new Headers()
    headers.append("Content-Type", "application/json") 

    var config_params = {
        method: "PATCH",
        headers: headers,
        mode: 'cors',
        cache: 'default',
        body : JSON.stringify({
                    status: status
                }),
    }

    return fetch(`http://127.0.0.1:8000/tasks/${id}/status`, config_params)
    .then(function (response){
        if(!response.ok){
            throw new Error("Ha ocurrido un error al cambiar el estado de la tarea.");
        }

        return response.json()
    })
    .catch(function (error){
        console.error("Error en updateStatus:", error)
        throw error;
    });
}

function patchTask(id, params){
    var headers = new Headers()
    headers.append("Content-Type", "application/json")

    var config_params = {
        method: "PATCH",
        headers: headers,
        mode: "cors",
        cache: "default",
        body: JSON.stringify(params)
    }

    return fetch(`http://127.0.0.1:8000/tasks/${id}`, config_params)
    .then(function (response){
        if(!response.ok){
            throw new Error("Ha ocurrido un error al editar la tarea.")
        }

        return response.json()
    })
    .catch(function (error){
        console.error("Ha ocurrrido un error en patchTask", error)
        throw error;
    })
}

export default {getTasks, postTask, deleteTask, updateStatus, patchTask};