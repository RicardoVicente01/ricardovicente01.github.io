// A. Declaração de variáveis e Recuperação do localStorage
const nodeInputNumero = document.querySelector("input[type='number']");
const nodeInputSubmit = document.querySelector("#colecao input[type='submit']");
const nodeUlColecao = document.querySelector("#colecao ul");
const form = document.querySelector("form");
const nodeSpanTotal = document.querySelector("#colecao span");

const nodeUlRepetidos = document.querySelector("#repetidos-seccao ul");
const nodeSpanTotalRepetidos = document.querySelector("#repetidos-seccao span");

// Carrega os dados guardados anteriormente ou inicia listas vazias
const colecao = JSON.parse(localStorage.getItem("colecao")) || [];
const repetidos = JSON.parse(localStorage.getItem("repetidos")) || [];


// B. Event handlers e Funções auxiliares
const atualizaLista = (lista, nodeUl, ehRepetidos = false) => {
    nodeUl.innerHTML = "";

    lista.forEach((numero, index) => {
        const li = document.createElement("li");

        if (ehRepetidos) {
            li.innerHTML = `${numero} <button class="btn-eliminar" data-index="${index}">Eliminar</button>`;
        } else {
            li.textContent = numero;
        }

        nodeUl.append(li);
    });

    if (ehRepetidos && nodeSpanTotalRepetidos) {
        nodeSpanTotalRepetidos.textContent = lista.length;
    } else if (!ehRepetidos && nodeSpanTotal) {
        nodeSpanTotal.textContent = lista.length;
    }

    // Eventos dos botões de eliminar (se for a lista de repetidos)
    if (ehRepetidos) {
        const botoesEliminar = nodeUl.querySelectorAll(".btn-eliminar");
        botoesEliminar.forEach((botao) => {
            botao.onclick = (event) => {
                const indexParaRemover = event.target.dataset.index;
                
                repetidos.splice(indexParaRemover, 1);
                
                // Atualiza o localStorage dos repetidos
                localStorage.setItem("repetidos", JSON.stringify(repetidos));
                
                atualizaLista(repetidos, nodeUlRepetidos, true);
            };
        });
    }
};

const guardaCarta = () => {
    const valor = nodeInputNumero.value;

    if (valor !== "") {
        const numero = Number(valor);

        if (colecao.includes(numero)) {
            repetidos.push(numero);
            repetidos.sort((a, b) => a - b);
            
            // Guarda no localStorage
            localStorage.setItem("repetidos", JSON.stringify(repetidos));
            
            atualizaLista(repetidos, nodeUlRepetidos, true);
        } else {
            colecao.push(numero);
            colecao.sort((a, b) => a - b);
            
            // Guarda no localStorage
            localStorage.setItem("colecao", JSON.stringify(colecao));
            
            atualizaLista(colecao, nodeUlColecao, false);
        }

        nodeInputNumero.value = "";
        nodeInputNumero.focus();
    }
};


// C. Event listeners principais
form.onsubmit = (event) => {
    event.preventDefault();
    guardaCarta();
};


const botao = document.querySelector("#saudar")

botao.onclick= () => {
    alert('ola');
    
}



// --- Inicialização: Desenha as listas no ecrã logo que a página abre ---
atualizaLista(colecao, nodeUlColecao, false);
atualizaLista(repetidos, nodeUlRepetidos, true);