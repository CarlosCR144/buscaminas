class Grilla {
    constructor(bombas, flags, cuadrados) {
        this.bombas = bombas;
        this.flags = flags;
        this.cuadrados = cuadrados;
    }
}

const gameGrid = document.getElementById("game-grid")
const reiniciarBtn = document.getElementById("reiniciarBtn")

const columns = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i']


const dibujarGrilla = () => {
    for (let i = 0; i < columns.length; i++) {
        console.log('COLUMNA ACTUAL: ', columns[i])
        gameGrid.innerHTML += 
        `
        <div id='column-${ columns[i]}' class='column'></div>
        `

        const currentColumn = document.getElementById('column-'+columns[i])

        for (let j=1; j<10; j++) {
            let rowID = columns[i] + j
            console.log('FILA ACTUAL: ' + rowID)
            
            currentColumn.innerHTML += 
            `
            <div id='${ rowID }' onclick=changeColor('${rowID}') class='square'></div>
            `
        }
    }
}

function changeColor(rowID) {
    const row = document.getElementById(rowID)
    console.log('CHANGECOLOR: ', row)
    row.style.backgroundColor = 'green'
}

reiniciarBtn.addEventListener('click', () => {
    // alert('REINICIAR boTON') 
    for (let i = 0; i < columns.length; i++) {
        let row = document.getElementById('column-' + columns[i])
        gameGrid.removeChild(row)
    }
    dibujarGrilla()
})


dibujarGrilla()