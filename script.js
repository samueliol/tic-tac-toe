const container = document.querySelector("#container")
const result = document.querySelector("#result")
let toggle = true
let jogador1Array = []
let jogador2Array = []

container.addEventListener('click',(e) =>{
     if (!(jogador1Array.includes(e.target.id) || jogador2Array.includes(e.target.id))){
        if (e.target.className === "square"){
            toggle = !toggle
            if (toggle){
                e.target.innerHTML =  `
                    <svg viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="30" />
                    </svg>
                    `
                playGame(jogador2Array, e.target.id, "jogador2")

            }else{
                e.target.innerHTML =`<svg viewBox="0 0 100 100">
            <line x1="20" y1="20" x2="80" y2="80" />
            <line x1="80" y1="20" x2="20" y2="80" />
        </svg>`
                playGame(jogador1Array, e.target.id,"jogador1")
        }}
    }else{
        return
    }
})


function playGame(playerArray, targetId, player){
        playerArray.push(targetId)
        console.log(playerArray, player)
        verifyWin(playerArray, player)
}



function verifyWin(array){
    const wins = [
        ["a1","a2","a3"],
        ["a3","b3","c3"],
        ["a2","b2","c2"],
        ["a1","b1","c1"],
        ["a1","b2","c3"],
        ["b1","b2","b3"],
        ["c1","c2","c3"],
        ["c1","b2","a3"]
    ]
    
    for (let item of wins){
        let ganhou = item.every(pos => array.includes(pos))

        if(ganhou){
            if(array == jogador1Array){
                newGame("Jogador 1 win")
            }else{
                newGame("Jogador 2 win")
            }
            jogador1Array = []
            jogador2Array = []
            coloringSquares(item)
            return
        }

    }
        if (jogador1Array.length + jogador2Array.length === 9) {
        newGame("Empate")
        jogador1Array = []
        jogador2Array = []
        }

}

function newGame(message){
    const para = document.createElement("p")
    let button = document.createElement("button")
    para.textContent = message
    button.textContent = "New game"
    result.append(para, button)
    button.addEventListener('click',(e)=>{
        cleanBoard()
    })
}

function cleanBoard(){
    result.innerHTML = ""
    let divs = document.querySelectorAll(".square")
    divs.forEach((item)=>{
        item.style.backgroundColor = "white"
        item.innerHTML = ""
    })
    jogador1Array = []
    jogador2Array = []
}

function coloringSquares(array){
    let divs = document.querySelectorAll(".square")
    divs.forEach((item)=>{
        if(array.includes(item.id)){
            item.style.backgroundColor = "green"
        }
    })

}
