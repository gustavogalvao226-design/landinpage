
var canvas = document.getElementById("canvas");


var context = canvas.getContext('2d');

let imgCapa = new Image();
imgCapa.src = "img/intro.jpg";

let botoes = [];
let fases = [
    "Multiple defense",
    "Sum defense",
    "Subtract defense",
    "Divison defense"
];
let fasesnome = [
    "multiple", 
    "sum",
    "subtract",
    "division"
]



function desenharCapa()
{
        context.drawImage(imgCapa, 0, 0, canvas.width, canvas.height);
}


function criarBotoes()
{
    let largura = 300;
    let altura = 60;
    let x = 50;
    let y = 300;

    for( let i = 0; i < 4; i++)
    {
        botoes.push({
          x: x,
          y: y + i * (altura + 5),
          largura: largura,
          altura: altura,
          valor: i,
        });
    }
}

function desenharBotoes()
{
    botoes.forEach(botao =>{
        //caixa
        context.fillStyle = "grey";
        context.fillRect(botao.x, botao.y, botao.largura, botao.altura);

        //texto
        context.fillStyle = "white";
        context.font = "30px Arial";
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(fases[botao.valor], botao.x + botao.largura/2, botao.y + botao.altura/2);
    })
}

function clicarBotoes(valor)
{
    window.location.href = fasesnome[valor] + ".html";
}


document.addEventListener("click", function(event)
{
    let rect = canvas.getBoundingClientRect();
    let mouseX = event.clientX - rect.left;
    let mouseY = event.clientY - rect.top;

    botoes.forEach(botao =>{
        if(
            mouseX >= botao.x &&
            mouseX <= botao.x + botao.largura &&
            mouseY >= botao.y &&
            mouseY <= botao.y + botao.largura
        )
        {
            clicarBotoes(botao.valor);
        }
    })
})