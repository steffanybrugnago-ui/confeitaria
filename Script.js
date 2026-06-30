// Base de dados com as perguntas fornecidas
const flashcards = [
    { pergunta: "Qual é a principal função do fermento químico na massa de um bolo?", resposta: "Ele libera gás carbônico quando entra em contato com o calor e a umidade, fazendo a massa crescer e ficar fofa." },
    { pergunta: "O que acontece se batermos demais uma massa de bolo após adicionar a farinha de trigo?", resposta: "O glúten se desenvolve em excesso, deixando a massa pesada e elástica em vez de aerada e macia." },
    { pergunta: "Qual é a diferença entre merengue francês, suíço e italiano?", resposta: "O francês é feito batendo claras com açúcar cru; o suíço é aquecido em banho-maria antes de bater; e o italiano é feito com calda de açúcar em ponto de bala mole." },
    { pergunta: "O que é a técnica de 'temperagem' ou 'choque térmico' do chocolate?", resposta: "É o processo de derreter, resfriar e aquecer o chocolate em temperaturas específicas para garantir que ele fique brilhante, firme e não derreta facilmente ao toque." },
    { pergunta: "Para que serve a glucose ou o mel na calda de açúcar?", resposta: "Eles evitam que a calda cristalize, mantendo a textura desejada em doces, caldas e marshmallows." },
    { pergunta: "O que é o buttercream e qual sua principal gordura?", resposta: "É uma cobertura cremosa feita à base de manteiga batida com açúcar." },
    { pergunta: "Qual é a diferença entre bicarbonato de sódio e fermento em pó?", resposta: "O bicarbonato precisa de um ingrediente ácido (como limão, iogurte ou cacau) para reagir. O fermento em pó já contém o ácido na sua composição." },
    { pergunta: "O que é a farinha de amêndoa utilizada nos macarons?", resposta: "É a amêndoa crua moída bem fininha, sem a pele. Ela dá estrutura e umidade à massa." },
    { pergunta: "Qual é o recheio tradicional do doce francês Éclair (conhecido no Brasil como bomba)?", resposta: "Creme pâtissier (confeiteiro)." },
    { pergunta: "O que é o creme pâtissier e qual é o seu espessante principal?", resposta: "É um creme base da confeitaria feito com leite, gemas, açúcar, baunilha e amido de milho." },
    { pergunta: "Qual é a utilidade do papel manteiga ou tapete de silicone (Silpat)?", resposta: "Eles criam uma superfície antiaderente, evitando que os doces queimem ou grudem na assadeira." },
    { pergunta: "Por que o forno deve ser pré-aquecido na maioria das receitas de bolo?", resposta: "Para que o bolo comece a assar e crescer imediatamente após entrar no forno, garantindo a estrutura correta antes que o fermento perca o efeito." },
    { pergunta: "Qual a diferença entre Ganache e Brigadeiro?", resposta: "A ganache é uma emulsão de chocolate e creme de leite. O brigadeiro é uma mistura de leite condensado, manteiga e chocolate ou cacau em pó." },
    { pergunta: "O que significa a técnica 'blindagem' de um bolo?", resposta: "É a cobertura do bolo com uma camada firme (geralmente ganache) antes de colocar a pasta americana, para nivelar e dar estrutura." },
    { pergunta: "O que é o 'pico firme' das claras em neve?", resposta: "É o ponto em que, ao levantar o batedor, a clara forma uma ponta que se mantém rígida e não cai." },
    { pergunta: "Qual é a base da massa folhada?", resposta: "Massa composta por muitas camadas finas de massa e manteiga, que crescem e folheiam pelo vapor da água no forno." },
    { pergunta: "O que é o caramelo e em que momento ele pode amargar?", resposta: "É o açúcar aquecido até derreter e mudar de cor. Ele amarga quando passa do ponto e queima." },
    { pergunta: "Qual é a função do suco de limão ou cremor tártaro nas claras em neve?", resposta: "Eles adicionam acidez, o que ajuda a estabilizar o merengue, deixando-o mais firme." },
    { pergunta: "O que é o Pão de Ló e qual sua principal característica?", resposta: "É uma massa de bolo muito leve feita à base de ovos, açúcar e farinha, sem adição de gordura ou fermento químico." },
    { pergunta: "Qual a diferença entre o chocolate ao leite e o chocolate meio amargo?", resposta: "O meio amargo possui maior porcentagem de massa de cacau e menos açúcar. O ao leite leva adição de leite em pó ou condensado." },
    { pergunta: "O que é o Chantilly?", resposta: "É creme de fresco ou de leite com alto teor de gordura batido com açúcar até atingir picos suaves ou firmes." },
    { pergunta: "Para que serve a pectina na confeitaria?", resposta: "É um tipo de fibra natural encontrada nas frutas, usada como agente geleificante em geleias e compotas." },
    { pergunta: "Qual a origem do Brigadeiro, doce ícone da confeitaria brasileira?", resposta: "Foi criado no Brasil na década de 1940 durante a campanha eleitoral do brigadeiro Eduardo Gomes." },
    { pergunta: "O que diferencia a massa Sablée de uma massa folhada?", resposta: "A massa Sablée é uma massa quebradiça e amanteigada (como a de tortas), enquanto a folhada é crocante e em camadas." },
    { pergunta: "O que é o Fondant?", resposta: "É uma pasta densa de açúcar muito fino, usada para cobrir bolos, doces finos e bombas." },
    { pergunta: "Qual o utensílio ideal para espalhar a cobertura de maneira nivelada no bolo?", resposta: "Uma espátula angular de confeiteiro." },
    { pergunta: "Qual é o ingrediente que diferencia um bolo amanteigado de um bolo comum?", resposta: "O uso da manteiga (ou margarina) como gordura principal, o que confere sabor e textura densa e macia." },
    { pergunta: "O que é o Glúten e como ele atua nas massas?", resposta: "É uma proteína presente no trigo que dá elasticidade e estrutura às massas." },
    { pergunta: "Como saber se o bolo está assado sem abrir o forno antes do tempo?", resposta: "Olhando pela porta de vidro do forno (se houver), verificando se as bordas se soltaram levemente da forma ou fazendo o teste do palito no centro." },
    { pergunta: "Qual é a regra básica do banho-maria em doces (como pudim)?", resposta: "A água do banho-maria não deve ferver intensamente, caso contrário, criará furinhos na textura do doce e passará do ponto." }
];

// Cores em tons pastéis e bonitos para os cards (Rosa, Azul, Vermelho/Coral, Amarelo, Verde, etc.)
const cores = [
    { bg: "#FFB7B2", texto: "#4A1E1B" }, // Rosa
    { bg: "#B5E2FA", texto: "#1D3557" }, // Azul
    { bg: "#FF9F1C", texto: "#3D2600" }, // Laranja/Amarelo escuro
    { bg: "#E2F0CB", texto: "#3B5211" }, // Verde
    { bg: "#FFC6FF", texto: "#4A154B" }, // Roxo/Rosa claro
    { bg: "#FFD166", texto: "#513A00" }  // Amarelo
];

let indiceAtual = 0;

// Seleção de elementos do DOM
const cardElement = document.getElementById("card");
const perguntaElement = document.getElementById("pergunta");
const respostaElement = document.getElementById("resposta");
const atualElement = document.getElementById("atual");
const totalElement = document.getElementById("total");
const btnAnterior = document.getElementById("btn-anterior");
const btnProximo = document.getElementById("btn-proximo");

// Inicialização
totalElement.textContent = flashcards.length;

function atualizarCard() {
    // Garante que o card volte para a posição frontal ao mudar de pergunta
    cardElement.classList.remove("virado");
    
    // Pequeno delay para atualizar o texto enquanto o card desvira
    setTimeout(() => {
        perguntaElement.textContent = flashcards[indiceAtual].pergunta;
        respostaElement.textContent = flashcards[indiceAtual].resposta;
        atualElement.textContent = indiceAtual + 1;
        
        // Aplica a cor correspondente baseada no índice
        const cor = cores[indiceAtual % cores.length];
        cardElement.style.backgroundColor = cor.bg;
        cardElement.style.color = cor.texto;
    }, 150);
}

// Eventos
cardElement.addEventListener("click", () => {
    cardElement.classList.toggle("virado");
});

btnProximo.addEventListener("click", () => {
    indiceAtual = (indiceAtual + 1) % flashcards.length;
    atualizarCard();
});

btnAnterior.addEventListener("click", () => {
    indiceAtual = (indiceAtual - 1 + flashcards.length) % flashcards.length;
    atualizarCard();
});

// Carrega o primeiro card na tela
atualizarCard();
