let questions, posicion = 0;
document.addEventListener("DOMContentLoaded", () => {
    questions = [ 

        {qleft: "1. The teacher", qright: "in the classroom now.", answer:"", correct: "is"},
        {qleft: "2. John and Mary", qright: "good friends.", answer:"", correct: "are"},
        {qleft: "3. The men", qright:"tired.", answer:"", correct:"are"}, 
        {qleft: "4. Those vehicles", qright:"slow-moving.", answer:"", correct:"are"},
        {qleft: "5. Those weapons", qright:"powerful.", answer:"", correct:"are"}, 
        {qleft: "6. Doctor Smith", qright:"busy right now.", answer:"", correct:"is"}, 
        {qleft: "7. The train", qright:"ten minutes late.", answer:"", correct:"is"}, 
        {qleft: "8. ", qright:"an undergraduate student.", answer:"", correct:"am"}, 
        {qleft: "9. The instructor's name", qright:"John Doe.", answer:"", correct:"is"}, 
        {qleft: "10. The instructors", qright:"in the staff-room.", answer:"", correct:"are"},
    ];

    mostrarPregunta(posicion);

    document.getElementById("btnprev").addEventListener("click", ()=> {
        if(posicion != 0){
            posicion--;
            mostrarPregunta(posicion); 
        }
    })

    document.getElementById("btnnext").addEventListener("click", ()=> {
        if(posicion < questions.length - 1){
            posicion++;
            mostrarPregunta(posicion);
        } else {
            mostrarResultadoFinal();
        }
    })
})

function mostrarPregunta(posicion) {
    const question = document.getElementsByClassName("question")[0];
    question.innerHTML = `
        <span class="text-left">${questions[posicion].qleft}</span>
        <input type="text" id="q1" name="q1" value="${questions[posicion].answer}" readonly ondrop="SoltarTexto(event)" ondragover="PermitirSoltar(event)">
        <span class="text-right">${questions[posicion].qright}</span>
    `;        
}

function mostrarResultadoFinal() {
    const question = document.getElementsByClassName("question")[0];
    let correctas = 0;

    questions.forEach(q => {
        if(q.answer.trim().toLowerCase() === q.correct.toLowerCase()) {
            correctas++;
        }
    });

    question.innerHTML = `
        <div class="resultado-container" style="text-align: center; padding: 20px;">
            <h2>terminastes</h2>
            <p style="font-size: 1.2rem;">
                Respuestas correctas: <strong>${correctas}</strong> de <strong>${questions.length}</strong>
            </p>
        </div>
    `;

    document.getElementById("btnprev").style.display = "none";
    document.getElementById("btnnext").style.display = "none";
}

function iniciarArrastre(evento){
    evento.dataTransfer.setData("text/plain", evento.target.textContent.trim());
}

function PermitirSoltar(evento){
    evento.preventDefault();
}

function SoltarTexto(evento){
    evento.preventDefault();
    const datos = evento.dataTransfer.getData("text/plain");
    questions[posicion].answer = datos;
    evento.target.value = datos;
}