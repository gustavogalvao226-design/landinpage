var canvas = document.getElementById("game");

var context = canvas.getContext("2d");

let caixa = {x:100, y:0, w:40, h:40};
let vidas = 10;
let texto = "";
let primeiroNumero = 0;
let resultado = 0;
let pontos = 0;

let caixas = [];
let botoes = [];


let imgVida = new Image();
imgVida.src = "img/heart.png";

let imgBotao = new Image();
imgBotao.src = "img/botao.jpg";

let imgCaixa = new Image();
imgCaixa.src = "img/caixa.jpg";

let imgFundo = new Image();
imgFundo.src = "img/fundogame.jpg";


function desenharCapa()
{
        context.drawImage(imgFundo, 0, 0, canvas.width, canvas.height);
}

function criarBotoes()
{
    let largura = canvas.width/6;
    let altura = 80;
    let y = canvas.height - altura;

    for(let i = 0; i < 6; i++)
    {
        botoes.push({
            x: i * largura,
            y: y,
            largura: largura,
            altura: altura,
            valor: i + 1,
        });
    }
}

function desenharBotoes()
{
    botoes.forEach(botao =>{
        //CAIXA
        context.fillStyle = "gray"
        context.drawImage(imgBotao,botao.x, botao.y, botao.largura, botao.altura),

        //TEXTO
        context.fillStyle = "white";
        context.font = "30px Arial";
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(botao.valor,botao.x + botao.largura/2, botao.y + botao.altura/2);
    })
}


function clicarBotoes(valor)
{
    if(primeiroNumero == 0)
    {
        primeiroNumero = valor;
        texto = valor.toString();
    }
    else
    {
        resultado = primeiroNumero / valor;
        texto = `${primeiroNumero} / ${valor} = ${resultado}`;

        primeiroNumero = 0;

        verificarNumero();
    }
}


function desenharTexto()
{
    context.fillStyle = "black";
    context.font = "40px Arial";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(texto, canvas.width/2, canvas.height/2);
}



function desenharVidas()
{
    for(let i = 0; i < vidas; i++)
    {
        context.drawImage(imgVida, i * 10, 0, 10, 10);
    }
}


function criarCaixas()
{
    let largura = 40;
    let altura = 40;

    let x = Math.random() * (canvas.width - largura);

    let num1 = Math.floor((Math.random() * 6) + 1)
    let num2 = Math.floor((Math.random() * 6) + 1);
    caixas.push({
        x: x,
        y: 0,
        largura: largura,
        altura: altura,
        valor: num1 / num2
    })
}

function desenharCaixa()
{
    caixas.forEach(caixa =>
    {
         //CAIXA
    context.fillStyle = "orange"
    context.drawImage(imgCaixa,caixa.x, caixa.y, caixa.largura, caixa.altura);

    //TEXTO
    context.fillStyle = "black";
    context.font = "20px Arial";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(caixa.valor, caixa.x + caixa.largura/2, caixa.y + caixa.altura/2)
    }
    )
}

function movimentoCaixa()
{
    caixas.forEach(caixa =>
    {
       caixa.y += 1; 
    }
    )
    caixas = caixas.filter(caixa =>
    {
        if(caixa.y > 400)
        {
           if(vidas) 
            {
                vidas--;
            pontos = 0;
            return false;
        }
            else
            {
                alert("Game Over!")
                window.location.href = "inicio.html"
            }
        }
        
        return true;
    }
    )


}

function verificarNumero()
{
    caixas = caixas.filter(caixa =>
    {
        if(caixa.valor == resultado)
        {
            pontos += 10;
            return false;
        }
        return true;
    }
    )
}

function verificarPonto()
{
    if(pontos >= 100)
    {
        window.location.href = "sum.html"
    }
}



function desenharHUD()
{
    context.font = "20px Arial"
    context.strokeStyle = "black";
    context.beginPath();
    context.moveTo(0, 400);
    context.lineTo(canvas.width, 400);
    context.stroke();
    context.fillStyle = "black"
    context.fillText("Pontos: " + pontos, 50, 20)
    
}


function loop()
{
    context.clearRect(0, 0, canvas.width, canvas.height);
    desenharCapa();
    desenharHUD();
    movimentoCaixa();
    desenharCaixa();
    desenharBotoes();
    desenharVidas();
    desenharTexto();
    verificarPonto();
    
    

    requestAnimationFrame(loop);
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
            mouseY <= botao.y + botao.altura
        )
        {
            clicarBotoes(botao.valor);
        }
    })
})

criarBotoes();
loop();

setInterval(criarCaixas, 3000)