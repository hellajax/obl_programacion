window.addEventListener('load', inicio)

let carrera = new Carrera
let corredor = new Corredor
let patrocinador = new Patrocinador
let inscribirse = new Inscripcion

inicio(){
    if(document.getElementById("agregarCarrera")){
        document.getElementById("agregarCarrera").addEventListener("click", agregarCarrera)
    }
    if(document.getElementById("botonPatrocinador")){
        document.getElementById("botonPatrocinador").addEventListener("click", agregarPatrocinador)
    }
    if(document.getElementById("botonCorredor")){
        document.getElementById("botonCorredor").addEventListener("click", agregarCorredor)
    }
    if(document.getElementById("botonInscripcion")){
        document.getElementById("botonInscripcion").addEventListener("click", inscribirse)
    }
}

agregarCarrera(){
    let nombre = document.getElementById("nombreC").value;
    let departamento = document.getElementById("departamento").value;
    let fecha = document.getElementById("fecha").value;
    let cupos =  document.getElementById("cupos").value;

    carrera.agregar(new Carrera(nombre, departamento, fecha, cupos))
    document.getElementById("carreras").reset();
    actualizar()

}

agregarPatrocinador(){
    let nombre = document.getElementById("nombreP").value;
    let rubro = document.getElementById("rubro").value;
    let carreraAPatrocinar = document.getElementById("carrerasP").value;
    
    
    patrocinador.agregar(new Patrocinador(nombre, rubro, carreraAPatrocinar))
    document.getElementById("patrocinadores").reset();
    actualizar()
}

agregarCorredor(){
    let nombre = document.getElementById("nombreCo").value;
    let edad = document.getElementById("edad").value;
    let cedula = document.getElementById("cedula").value;
    let fichaMedica = document.getElementById("fVencimiento").value;
    if(document.getElementById("elite").value){
        let tipo = "elite"
    }
    else{
        let tipo = "comun"
    }
    document.querySelector("elite").checkVisibility;
    
    corredor.agregar(new Corredor(nombre, edad, cedula, fichaMedica, tipo))
    document.getElementById("corredores").reset();
    actualizar()
}

inscribirse(){

}