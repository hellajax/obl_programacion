/*
Grupo M1D - Rodrigo Charamelo (Número 332270)
Grupo M1D - Anna Mourelle (Número 359282)
*/

class Carrera {
    constructor(nombre, departamento, fecha, cupos, inscriptos) {
        this.nombre = nombre;
        this.departamento = departamento;
        this.fecha = fecha;
        this.cupos = cupos;
        this.inscriptos = inscriptos;
    }
    cuposValidos() {
        return cupos > 0 && cupos < 1000;
    }
    toString() {
        return this.nombre + " - " + this.departamento + " - " + this.fecha;
    }
    toStringMensaje() {
        return "Carrera: " + this.nombre + " en " + this.departamento + " el "
            + this.fecha + " Cupo: " + this.cupos;
    }
    compararCon(otraCarrera) {
        return this.nombre.toUpperCase().localeCompare(otraCarrera.nombre.toUpperCase());
    }
    compararFecha(otro) {
        let fechaA = new Date(this.fecha);
        let fechaB = new Date(otro.fecha);
        return fechaA - fechaB;
    }
}

class Patrocinador {
    constructor(nombre, rubro, carrera) {
        this.nombre = nombre;
        this.rubro = rubro;
        this.carrera = carrera;
    }

    toString() {
        return this.nombre + "(" + this.rubro + ")";
    }

}

class Corredor {
    constructor(nombre, edad, cedula, fechaVencimiento, tipoDeportista) {
        this.nombre = nombre;
        this.edad = edad;
        this.cedula = cedula;
        this.fechaVencimiento = fechaVencimiento;
        this.tipoDeportista = tipoDeportista;

    }
    toString() {
        return this.nombre + " - " + this.cedula;
    }
    toStringMensaje() {
        return ("Nombre: " + this.nombre + " " + this.edad + " años, CI: " + this.cedula + " ficha medica: " +
            this.fechaVencimiento + " " + this.tipoDeportista);
    }
    compararCon(otro) {
        let dif = this.nombre.toUpperCase().localeCompare(otro.nombre.toUpperCase());
        return dif;
    }

}

class Inscripcion {
    constructor(corredor, carrera, numeroDorsal) {
        this.corredor = corredor;
        this.carrera = carrera;
        this.numeroDorsal = numeroDorsal;
    }
    toString() {
        return this.corredor + " " + this.carrera + " " + this.numeroDorsal;
    }
    compararCon(otro) {
        let dif = this.corredor.nombre.toUpperCase().localeCompare(otro.corredor.nombre.toUpperCase());
        return dif;
    }
    compararNumero(otro) {
        return this.numeroDorsal - otro.numeroDorsal;
    }

}

class Sistema {
    constructor() {
        this.listaCarreras = [];
        this.listaPatrocinadores = [];
        this.listaCorredores = [];
        this.listaInscriptos = [];
    }
    agregarCarreras(carrera) {
        this.listaCarreras.push(carrera);
        this.listaCarreras.sort(function (a, b) { return a.compararCon(b) });
    }
    darTodasCarreras() {
        return this.listaCarreras;
    }
    darCarrerasIndice(indice) {
        return this.listaCarreras[indice];
    }
    agregarPatrocinadores(patrocinador) {
        this.listaPatrocinadores.push(patrocinador);
    }
    darTodosPatrocinadores() {
        return this.listaPatrocinadores;
    }
    darPatrocinadoresCarrera(carrera) {
        let lista = []
        for (let elemP of this.listaPatrocinadores) {
            if (elemP.carrera.includes(carrera)) {
                lista.push(elemP);
            }
        }
        return lista;
    }
    agregarCorredores(corredor) {
        this.listaCorredores.push(corredor);
        this.listaCorredores.sort(function (a, b) { return a.compararCon(b) });
    }
    darTodosCorredores() {
        return this.listaCorredores;
    }
    darCorredoresIndice(indice) {
        return this.listaCorredores[indice];
    }
    agregarInscriptos(inscripto) {
        this.listaInscriptos.push(inscripto);
    }
    darTodosInscriptos() {
        return this.listaInscriptos;
    }
    promedioDeInscriptos() {
        let prom = this.listaInscriptos.length / this.listaCarreras.length;
        let x = prom.toFixed(2);
        let retorno = "";
        if (this.listaCarreras.length == 0) {
            retorno = "Sin datos";
        }
        else {
            retorno = x;
        }
        return retorno;
    }
    carreraMasInscriptos() {
        let resultado = [];
        let conteo = [];
        let max = 0;
        for (let i = 0; i < this.listaCarreras.length; i++) {
            conteo[i] = 0;
        }
        for (let j = 0; j < this.listaCarreras.length; j++) {
            for (let elemI of this.listaInscriptos) {
                if (this.listaCarreras[j] == elemI.carrera) {
                    conteo[j]++;
                }
            }
        }
        for (let m = 0; m < conteo.length; m++) {
            if (conteo[m] > max) {
                max = conteo[m];
            }
        }
        for (let k = 0; k < this.listaCarreras.length; k++) {
            if (conteo[k] == max && max > 0) {
                resultado.push(this.listaCarreras[k]);
            }
        }
        return resultado;
    }
    carreraSinInscriptos() {
        let resultado = [];
        for (let elemC of this.listaCarreras) {
            let inscriptos = false;
            for (let elemI of this.listaInscriptos) {
                if (elemI.carrera == elemC) {
                    inscriptos = true;
                }
            }
            if (!inscriptos) {
                resultado.push(elemC);
            }
        }
        resultado = resultado.sort(function (a, b) { return a.compararFecha(b) });
        return resultado;
    }
    porcentajeElite() {
        let todos = this.listaCorredores.length;
        let elite = 0;
        let retono = "";
        for (let elem of this.listaCorredores) {
            if (elem.tipoDeportista == "elite") {
                elite++;
            }
        }
        let porcentaje = parseFloat((elite * 100) / todos);
        if (todos == 0) {
            retono = "Sin datos";
        }
        else {
            retono = porcentaje.toFixed(2) + "%";
        }
        return retono;
    }
    estaCedula(cedula) {
        let existe = false;
        for (let elem of this.listaCorredores) {
            if (elem.cedula == cedula) {
                existe = true;
            }
        }
        return existe;
    }
    fichaValida(ficha, fechaCarrera) {
        let fechaVencimiento = new Date(ficha);
        let fechaDeCarrera = new Date(fechaCarrera);
        let valido = false;
        if (fechaVencimiento >= fechaDeCarrera) {
            valido = true;
        }
        return valido;

    }
    hayCupos(carrera) {
        let hay = false;
        if (carrera.cupos >= carrera.inscriptos) {
            hay = true;

        }
        return hay;
    }
    filtrarCarrera(carrera) {
        let lista = [];
        for (let elem of this.listaInscriptos) {
            if (elem.carrera == carrera) {
                lista.push(elem);
            }
        }
        return lista;
    }
    estaInscripto(corredor, carrera) {
        let esta = false;
        for (let elem of this.listaInscriptos) {
            if (elem.corredor == corredor && elem.carrera == carrera) {
                esta = true;
            }
        }
        return esta;
    }
    carrerasPorDepartamento() {
        let conteo = {};
        for (let elem of this.listaCarreras) {
            conteo[elem.departamento] = (conteo[elem.departamento] || 0) + 1;
        }
        let lista = [["Departamento", "Cantidad de carreras"]];
        for (let elem in conteo) {
            lista.push([elem, conteo[elem]]);
        }
        return lista;
    }
    inscripcionesPorDepartamento() {
        let conteo = {};
        for (let elem of this.listaInscriptos) {
            conteo[elem.carrera.departamento] = (conteo[elem.carrera.departamento] || 0) + 1;
        }
        let lista = [["Departamento", "Cantidad de inscripciones"]];
        for (let elem in conteo) {
            lista.push([elem, conteo[elem]]);
        }
        return lista;
    }
}