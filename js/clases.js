class Carrera{
    constructor(nombre, departamento, fecha, cupos){
        this.nombre = nombre;
        this.departamento = departamento;
        this.fecha = fecha;
        this.cupos = cupos;
    }
    cuposValidos(){
        return cupos > 0 && cupos < 1000;
    }
    toString(){
        return this.nombre + " - " + this.departamento + " - "
        + this.fecha + " - " + this.cupos;
    }
    compararFecha(otraCarrera){
        return this.fecha.localeCompare(otraCarrera.fecha)
    }
}


class Patrocinador{
    constructor(nombre, rubro, carrera){
        this.nombre = nombre;
        this.rubro = rubro;
        this.carrera = carrera;
    }

}

class Corredor{
    constructor(nombre, edad, cedula, fechaVencimiento, tipoDeportista){
        this.nombre = nombre;
        this.edad = edad;
        this.cedula = cedula;
        this.fechaVencimiento = fechaVencimiento;
        this.tipoDeportista = tipoDeportista;
    }

    toString(){
        return this.nombre + " - " + this.cedula
    }
}


class Inscripcion{
    constructor(corredor, carrera){
        this.corredor = corredor;
        this.carrera = carrera;
    }
}

class Sistema{
    constructor(){
        this.listaCarreras = [];
        this.listaPatrocinadores = [];
        this.listaCorredores = [];
        this.listaInscriptos = [];
    }
    agregarCarreras(carrera){
        this.listaCarreras.push(carrera)
    }
    darTodasCarreras(){
        return this.listaCarreras
    }
    agregarPatrocinadores(patrocinador){
        this.listaPatrocinadores.push(patrocinador)
    }
    darTodosPatrocinadores(){
        return this.listaPatrocinadores
    }
    agregarCorredores(corredor){
        this.listaCorredores.push(corredor)
    }
    darTodosCorredores(){
        return this.listaCorredores
    }
    agregarInscriptos(inscripto){
        this.listaInscriptos.push(inscripto)
    }
    darTodosInscriptos(){
        return this.listaInscriptos
    }
    promedioDeInscriptos(){
        let prom = this.listaInscriptos.length/this.listaCarreras.length
        return prom.toFixed(2);
    }
    carreraMasInscriptos(){
        let resultado = []
        let conteo = []
        let max = 0
        for(let i = 0; i < this.listaCarreras.length; i++){
            let cantidad = 0
            for(let j = i + 1; j < this.listaCarreras.length-1; j++){
                if (this.listaInscriptos.carrera[i] == this.listaCarreras[j]) {
                    cantidad ++
                }
            }
            conteo.push(cantidad)
            if (cantidad > max) {
                max = cantidad
            }
        }
        for(let i = 0; i < this.listaCarreras.length; i++){
            if(conteo[i] == max){
                resultado.push(this.listaCarreras[i])
            }
        }
        return resultado
    }
    carreraSinInscriptos(){
        let resultado = [];
        for(let elemC of this.listaCarreras){
            let inscriptos = false
            for(let elemI of this.listaInscriptos.carrera){
                if(elemI == elemC){
                    inscriptos = true
                }
            }
            if(!inscriptos){
                resultado.push(elemC)
            }
        }
        resultado = resultado.sort(function(a,b){return a.compararFecha(b)})
        return resultado
    }
    porcentajeElite(){
        let todos = this.listaCorredores.length
        let elite = 0
        for(let elem of this.listaCorredores){
            if(this.listaCorredores.tipoDeportista == "elite"){
                elite ++
            }
        }
        let porcentaje =  parseFloat((elite*100)/todos)
        return porcentaje
    }
} 