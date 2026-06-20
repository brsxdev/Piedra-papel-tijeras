
const central = document.getElementById("texto1")
const botones = document.getElementById("botones")
const tijeras = document.getElementById("tijeras")
const piedra = document.getElementById("piedra")
const papel = document.getElementById("papel")
const resultadosdiv = document.getElementById("Resultados")
const TU_USER = document.getElementById("us")
const CPU_USER = document.getElementById("cp")
const lista = ["piedra","papel","tijeras"]
let resultado
let elegido
let cpuinput = "Gano CPU"
let empateinput = "Empate"
let ganoinput = "Ganaste"
piedra.style.pointerEvents = "none"
tijeras.style.pointerEvents = "none"
papel.style.pointerEvents = "none"

async function escoger() {
    botones.style.opacity="1"
    piedra.style.pointerEvents = "auto"
tijeras.style.pointerEvents = "auto"
papel.style.pointerEvents = "auto"
}
async function inicio() {
    setTimeout(()=>{
    central.textContent = "Piedra"
    central.style.opacity = "1"
    setTimeout(()=>{
        central.textContent="Papel"
    },1000)
    setTimeout(()=>{
        central.textContent="Tijeras"
    },2000)
    setTimeout(()=>{
        central.style.opacity="0"
        setTimeout(()=>{
            escoger()
        },1000)
    },3000)
    
},3000)

}


function ganador(aleatorio){
    if (elegido === aleatorio){
        resultado = empateinput
        console.log(empateinput)
    } else if(elegido === "papel" && aleatorio==="tijeras"){
        resultado = cpuinput
        console.log(cpuinput)
    } else if(elegido === "papel" && aleatorio==="piedra"){
        resultado = ganoinput
        console.log(ganoinput)
    } else if(elegido === "tijeras" && aleatorio==="piedra"){
        resultado = cpuinput
        console.log(cpuinput)
    } else if(elegido === "tijeras" && aleatorio==="papel"){
        resultado = ganoinput
        console.log(ganoinput)
    } else if(elegido==="piedra"&& aleatorio==="tijeras"){
        resultado = ganoinput
        console.log(ganoinput)
    } else if(elegido==="piedra"&& aleatorio==="papel"){
        resultado = cpuinput
        console.log(cpuinput)
    }

}

function mostrarenpantalla(cadena){
    setTimeout(()=>{
            resultadosdiv.style.opacity="0"
            setTimeout(()=>{
                central.style.position = "relative"
                central.style.left = "-1rem"
                central.textContent = cadena
                central.style.color = "white"
                central.style.opacity ="1"
                document.body.style.background = "linear-gradient(to right, rgb(102, 102, 102), rgb(33, 34, 33))"

            },1000)
        },2000)
}
async function CPU() {
    setTimeout(()=>{
        let aleatorio = Math.floor(Math.random() * lista.length)
        let elegidonuevo = lista[aleatorio]
        console.log(elegidonuevo)
        central.style.opacity="0"
        TU_USER.textContent = `TU: ${elegido.toUpperCase()}`
        CPU_USER.textContent =`CPU: ${elegidonuevo.toUpperCase()}`      
        resultadosdiv.style.opacity = "1"   
        ganador(elegidonuevo)
        if (resultado === ganoinput){
            TU_USER.style.color = "green"
            CPU_USER.style.color = "red"
            mostrarenpantalla(ganoinput)
        } else if (resultado === cpuinput){
            TU_USER.style.color = "red"
            CPU_USER.style.color = "green"
            mostrarenpantalla(cpuinput)
        } else if (resultado === empateinput){
            TU_USER.style.color = "yellow"
            CPU_USER.style.color = "yellow"
            mostrarenpantalla(empateinput)
        }
        
    
    },5000)
}


inicio()



function aldarclick(elemento){
    elemento.style.background = "linear-gradient(to left, rgb(0, 100, 0), rgb(144, 238, 144))"
    elegido = elemento.id
    console.log(elegido)
    botones.style.opacity = "0"
    piedra.style.pointerEvents = "none"
    tijeras.style.pointerEvents = "none"
    papel.style.pointerEvents = "none"
    central.style.position = "relative"
    central.style.left="-6rem"
    central.textContent="CPU eligiendo..."
    central.style.opacity="1"
    CPU()
}

piedra.addEventListener("click",()=>{
    aldarclick(piedra)
})

tijeras.addEventListener("click",()=>{
    aldarclick(tijeras)
})

papel.addEventListener("click",()=>{
    aldarclick(papel)
})
