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
        return "Nombre de carrera " + nombre + " Departamento: " + departamento + " fecha: "
        + fecha + " cupos: " + cupos;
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
}


class Inscripcion{
    constructor(corredor, carrera){
        this.corredor = corredor;
        this.carrera = carrera;
    }
}