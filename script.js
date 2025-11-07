// Referencia A HTML

const fom = document.getElementById ("todo-form");
const input = document.getElementById ("todo-input");
const list = document.getElementById ("todo-list");
const clearBtn = document.getElementById ("clear-completed");
const countEl = document.getElementById ("count");

let tareas =[] ;

FormData.addEventListener ("submit", function (e) {
    e.preventDefault (); 
    const texto = input.value.trim();
    if (texto === '') {
        alert ('Por favor escribe una tarea');
        return;
    }

    const nuevaTarea = {
        texto: texto,
        compleada: false,
    };
    
    tareas.push(nuevaTarea);

    input.value = "";
    input.focus();
    //Actualizamos la lista jijiji


}
);

function mostrarTareas() {
    list.innerHTML = "";
    tareas.forEach((tarea, index) => {
        const li = document.createElement("li");
        li.className = "todo-list";
        //
        const divIzq = document.createElement("div");
        divIzq.className="todo-left"
        const check = document.createElement ("input");
        check.type = "checkbox"
        check.checked = tarea.completada;
        const texto = document.createElement("span");
        texto.textContent = tarea.texto;
        texto.className = "todo-title";
        if(tarea.compleada) {
            texto.classList.add("Completed");
            
        }


    }



)
}