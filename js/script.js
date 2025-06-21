window.addEventListener('load', inicio)

let sistema = new Sistema()

function inicio(){
    document.getElementById("agregarCarrera").addEventListener("click", agregarCarrera)
    document.getElementById("botonPatrocinador").addEventListener("click", agregarPatrocinador)
    document.getElementById("botonCorredor").addEventListener("click", agregarCorredor)
    document.getElementById("botonInscripcion").addEventListener("click", inscribirse)
    
}


function actualizar(){
    cargarComboCarreras()
    cargarComboCorredores()
    cargarTabla()

}
function agregarCarrera(){
    if(document.getElementById("carreras").reportValidity()){
        let nombre = document.getElementById("nombreC").value;
        let departamento = document.getElementById("departamento").value;
        let fecha = document.getElementById("fecha").value;
        let cupos =  document.getElementById("cupos").value;

        sistema.agregarCarreras(new Carrera (nombre, departamento, fecha, cupos))
        document.getElementById("carreras").reset();
        actualizar();
    }
}

function agregarPatrocinador(){
    if(document.getElementById("patrocinadores").reportValidity()){    
        let nombre = document.getElementById("nombreP").value;
        let rubro = document.getElementById("rubro").value;
        let carreraAPatrocinar = document.getElementById("carrerasP").value;
        
        
        sistema.agregarPatrocinadores(new Patrocinador(nombre, rubro, carreraAPatrocinar))
        document.getElementById("patrocinadores").reset();
        actualizar()
    }
}

 function agregarCorredor(){
    if(document.getElementById("corredores").reportValidity()){ 
        let nombre = document.getElementById("nombreCo").value;
        let edad = document.getElementById("edad").value;
        let cedula = document.getElementById("cedula").value;
        let fichaMedica = document.getElementById("fVencimiento").value;
        let tipo = "comun"
        if(document.getElementById("elite").value){
            tipo = "elite"
        }
        sistema.agregarCorredores(new Corredor(nombre, edad, cedula, fichaMedica, tipo))
        document.getElementById("corredores").reset();
        actualizar()
    }
}

function inscribirse(){

}

function cargarComboCarreras(){
    let combitoPatrocinador = document.getElementById("carrerasP")
    combitoPatrocinador.innerHTML = "";
    let combitoInscripcion = document.getElementById("carreraAInscribirse")
    combitoInscripcion.innerHTML = "";
    let combitoEstadisticas = document.getElementById("consultaCarrera")
    combitoEstadisticas.innerHTML = "";
    let datos = sistema.darTodasCarreras();
    for(let elem of datos){
        let nodo1 = document.createElement("option")
        let txt1 = document.createTextNode(elem.nombre)
        nodo1.appendChild(txt1)
        combitoPatrocinador.appendChild(nodo1)
        
        let nodo2 = document.createElement("option")
        let txt2 = document.createTextNode(elem.nombre)
        nodo2.appendChild(txt2)
        combitoInscripcion.appendChild(nodo2)
        
        let nodo3 = document.createElement("option")
        let txt3 = document.createTextNode(elem)
        nodo3.appendChild(txt3)
        combitoEstadisticas.appendChild(nodo3)
    }
}

function cargarComboCorredores(){
    let combito = document.getElementById("corredorAInscribirse")
    combito.innerHTML = "";
    let datos = sistema.darTodosCorredores();
    for(let elem of datos){
        let nodo = document.createElement("option")
        let txt = document.createTextNode(elem)
        nodo.appendChild(txt)
        combito.appendChild(nodo)
    }
}

function cargarTabla(){
    let tablita = document.getElementById("tabla");
    tablita.innerHTML = "";
    let datos = sistema.darTodosCorredores();
    if (datos.length == 0){
        tablita.innerHTML = "Sin Datos";
    }
    else{
        let encabezado = tablita.insertRow();
        let nombre = encabezado.insertCell()
        nombre.innerHTML = "Nombre";
        let edad = encabezado.insertCell();
        edad.innerHTML = "Edad";
        let cedula = encabezado.insertCell();
        cedula.innerHTML = "Cedula";
        let ficha = encabezado.insertCell();
        ficha.innerHTML = "Ficha Medica"
        let numero =  encabezado.insertCell();
        numero.innerHTML = "Numero";
        for(let elem of datos){
            let fila = tablita.insertRow();
            let celdaNombre = fila.insertCell();
            celdaNombre.innerHTML = elem.nombre;
            let celdaEdad = fila.insertCell();
            celdaEdad.innerHTML = elem.edad;
            let celdaCedula = fila.insertCell();
            celdaCedula.innerHTML = elem.cedula
            let celdaFicha = fila.insertCell();
            celdaFicha.innerHTML = elem.fechaVencimiento
            
        }
    }
}