window.addEventListener('load', inicio)

let sistema = new Sistema()

function inicio(){
    document.getElementById("agregarCarrera").addEventListener("click", agregarCarrera)
    document.getElementById("botonPatrocinador").addEventListener("click", agregarPatrocinador)
    document.getElementById("botonCorredor").addEventListener("click", agregarCorredor)
    document.getElementById("botonInscripcion").addEventListener("click", inscribirse)
    document.getElementById("botonConsultaCarrera").addEventListener("click", cargarTabla)
    document.getElementById("botonDatos").addEventListener("click", cambiarEstiloDatos)
    document.getElementById("botonEstadisticas").addEventListener("click", cambiarEstiloEstadisticas)
    document.getElementById("botonMapaCarrera").addEventListener("click", dibujarRegiones)
    
}





function descargarPDF(mensaje){
    let jsPDF  = window.jspdf.jsPDF
    let pdf = new jsPDF()
    pdf.text(mensaje, 10, 10)
    pdf.save("Inscripcion.pdf")
}


function actualizar(){
    cargarComboCarreras()
    cargarComboCorredores()
    cargarPorcentajeElite()
    carreraSinInscriptos()
    dibujarRegiones()
    
}
function actualizarInscripcion(){
    promedioDeInscriptos()
    cargarTabla()
    carreraMasInscriptos()
    carreraSinInscriptos()
    dibujarRegiones()

}
function cambiarEstiloDatos(){
    let seccion = document.getElementById("sectionDatos")
    seccion.classList.add("sectionCambiar")
    let sacar = document.getElementById("sectionEstadisticas")
    sacar.classList.remove("sectionCambiar")
    seccion.scrollIntoView()
}
function cambiarEstiloEstadisticas(){
    let seccion = document.getElementById("sectionEstadisticas")
    seccion.classList.add("sectionCambiar")
    let sacar = document.getElementById("sectionDatos")
    sacar.classList.remove("sectionCambiar")
    seccion.scrollIntoView()
}
function agregarCarrera(){
    if(document.getElementById("carreras").reportValidity()){
        let nombre = document.getElementById("nombreC").value;
        let departamento = document.getElementById("departamento").value;
        let fecha = document.getElementById("fecha").value;
        let cupos =  document.getElementById("cupos").value;
        let inscriptos = 0
        
        sistema.agregarCarreras(new Carrera(nombre, departamento, fecha, cupos, inscriptos))
        document.getElementById("carreras").reset();
        alert(sistema.carrerasPorDepartamento())
        actualizar();
       
    }
}

function agregarPatrocinador(){
    if(document.getElementById("patrocinadores").reportValidity()){    
        let nombre = document.getElementById("nombreP").value;
        let rubro = document.getElementById("rubro").value;
        let indice = document.getElementById("carrerasP");
        let carreraAPatrocinar = []
        for(let elem of indice.options){
            if(elem.selected){
                let seleccionado = elem.index;
                carreraAPatrocinar.push(sistema.darCarrerasIndice(seleccionado))
            }
        }
        let lista = sistema.darTodosPatrocinadores();
        let existe = false
        for(let i = 0; i< lista.length && !existe; i++){
            if(lista[i].nombre == nombre){
                lista[i].rubro = rubro
                lista[i].carrera = carreraAPatrocinar
                existe = true
                document.getElementById("patrocinadores").reset();
                actualizar()
            }   
        }   
        if(!existe){
            sistema.agregarPatrocinadores(new Patrocinador(nombre, rubro, carreraAPatrocinar))
            document.getElementById("patrocinadores").reset();
            alert(sistema.darTodosPatrocinadores())
            actualizar()
        }
    }
}

 function agregarCorredor(){
    if(document.getElementById("formularioCorredores").reportValidity()){ 
        let nombre = document.getElementById("nombreCo").value;
        let edad = document.getElementById("edad").value;
        let cedula = document.getElementById("cedula").value;
        let fechaVencimiento = document.getElementById("fVencimiento").value;
        let tipo = "comun"
        if(document.getElementById("elite").checked){
            tipo = "elite"
        }
        
        if(sistema.estaCedula(cedula)){
            alert("YA EXISTE LA CEDULA" )
        }
        else{
        sistema.agregarCorredores(new Corredor(nombre, edad, cedula, fechaVencimiento, tipo))
        document.getElementById("formularioCorredores").reset();
        actualizar()
        }
    }
}

function inscribirse(){
    if(document.getElementById("inscripciones").reportValidity()){    
        let indice1 = document.getElementById("corredorAInscribirse").selectedIndex;
        let corredor = sistema.darCorredoresIndice(indice1)
        let indice2 = document.getElementById("carreraAInscribirse").selectedIndex
        let carrera = sistema.darCarrerasIndice(indice2)
        
        if(!sistema.estaInscripto(corredor,carrera)){
        
            if(sistema.fichaValida(corredor.fechaVencimiento, carrera.fecha) && (sistema.hayCupos(carrera))){
                let numeroDorsal = carrera.inscriptos + 1
                sistema.agregarInscriptos(new Inscripcion(corredor, carrera, numeroDorsal))
                carrera.inscriptos++
                let patrocinador = sistema.darPatrocinadoresCarrera(carrera)
                let mensaje = ("Numero: " + numeroDorsal + "\n" + "\n" + corredor.toStringMensaje() 
                + "\n" + "\n" + carrera.toStringMensaje() + "\n" + "\n" + patrocinador)
                alert(mensaje)
                descargarPDF(mensaje)
                
                
            }
            else{
                alert("NO SE PUDO VALIDAR LA FECHA O NO HAY CUPOS")
            }
            actualizarInscripcion()
        }
        else{
            alert("YA ESTA INSCRIPTO")
        }
    }    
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
    let indice = document.getElementById("consultaCarrera");
    
    let corredores = [];
    let encabezado = tablita.insertRow();
    let celda1 = encabezado.insertCell(); 
    celda1.innerHTML = "Nombre";
    let celda2 = encabezado.insertCell(); 
    celda2.innerHTML = "Edad";
    let celda3 = encabezado.insertCell(); 
    celda3.innerHTML = "Cédula";
    let celda4 = encabezado.insertCell(); 
    celda4.innerHTML = "Ficha Médica";
    let celda5 = encabezado.insertCell(); 
    celda5.innerHTML = "Número";
    let carrera = sistema.darCarrerasIndice(indice.selectedIndex);
    corredores = sistema.filtrarCarrera(carrera);
    
    
    
    alert(corredores)
    if (document.getElementById("ordenarNombre").checked) {
        corredores.sort(function(a, b) {return a.compararCon(b)});
    }  
    if (document.getElementById("ordenarNumero").checked) {
        corredores.sort(function(a, b){return a.compararNumero(b)});
    }
    
    if (corredores.length == 0){
        let fila = tablita.insertRow();
        let celda = fila.insertCell();
        celda.innerHTML = "Sin Datos";
    }
    else{
        
        for(let i = 0; i < corredores.length ; i++){
            let elem = corredores[i]
            let fila = tablita.insertRow();
            if (elem.corredor.tipoDeportista == "elite") {
                fila.classList.add("elite");
            }
            let celdaNombre = fila.insertCell();
            celdaNombre.innerHTML = elem.corredor.nombre;
            let celdaEdad = fila.insertCell();
            celdaEdad.innerHTML = elem.corredor.edad;
            let celdaCedula = fila.insertCell();
            celdaCedula.innerHTML = elem.corredor.cedula
            let celdaFicha = fila.insertCell();
            celdaFicha.innerHTML = elem.corredor.fechaVencimiento
            let celdaNumero = fila.insertCell();
            celdaNumero.innerHTML = elem.numeroDorsal;
            
        }
    }
}

function cargarPorcentajeElite(){
    let porcentaje = sistema.porcentajeElite()
    let p = document.getElementById("porcentajeDeElite")
    p.innerHTML = "Porcentaje de corredores de Élite: " + porcentaje
    
}

function promedioDeInscriptos(){
    let prom = sistema.promedioDeInscriptos()
    let p = document.getElementById("promedioInscriptos")
    p.innerHTML = "Promedio de inscriptos por carrera: " + prom  
}

function carreraMasInscriptos(){
    let lista = sistema.carreraMasInscriptos()
    let listita = document.getElementById("masInscriptos")
    listita.innerHTML = ""
    for(let elem of lista){
        let nodo = document.createElement("li")
        let nodoTxt = document.createTextNode(elem)
        nodo.appendChild(nodoTxt)
        listita.appendChild(nodo)
        
    }
}
function carreraSinInscriptos(){
    let lista = sistema.carreraSinInscriptos()
    alert(lista)
    let listita = document.getElementById("carrerasSinDatos")
    listita.innerHTML = ""
    if(lista.length == 0){
        let nodoSin = document.createElement("li")
        let nodoTxtSin = document.createTextNode("Sin datos")
        nodoSin.appendChild(nodoTxtSin)
        listita.appendChild(nodoSin)
    }
    else{
        for(let elem of lista){
            let nodo = document.createElement("li")
            let nodoTxt = document.createTextNode(elem)
            nodo.appendChild(nodoTxt)
            listita.appendChild(nodo)
         }
    } 
}


function dibujarRegiones(){
    let lista = []
    if(document.getElementById("mapaCarreras").checked){
        lista = sistema.carrerasPorDepartamento()
    }
    if(document.getElementById("mapaInscripciones").checked){
        lista = sistema.inscripcionesPorDepartamento()
    }
    google.charts.load('current', {
    'packages': ['geochart'],
    })
    google.charts.setOnLoadCallback(function(){
        let datos = google.visualization.arrayToDataTable(lista);
        let opciones = {
            region: 'UY',
            displayMode: 'regions',
            resolution: 'provinces',
            
        };
        let mapa = new google.visualization.GeoChart(document.getElementById("mapa"))
        mapa.draw(datos, opciones)
    });
}