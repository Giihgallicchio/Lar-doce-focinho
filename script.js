// ===== MENU DO CELULAR =====

// Obter o botão e o menu
const toggle = document.getElementById('toggle');
const menu = document.getElementById('menu');

// Ao clicar no botão, mostra ou esconde o menu
toggle.addEventListener("click", () => {
    menu.classList.toggle('show-nav');
});


// ===== LISTA DE ANIMAIS =====

// Array de objetos -> cada objeto é um animal
// As fotos ficam na pasta img
const animais = [
    { nome: "Paçoca", tipo: "cao", idade: "2 anos", tamanho: "grande", cor: "amarelo",
      foto: "img/pacoca.jpg",
      descricao: "Caramelo muito brincalhão, adora correr e se dá bem com crianças." },
    { nome: "Nina", tipo: "gato", idade: "1 ano", tamanho: "", cor: "rosa",
      foto: "img/nina.jpg",
      descricao: "Curiosa e carinhosa, passa o dia olhando a janela." },
    { nome: "Thor", tipo: "cao", idade: "1 ano", tamanho: "", cor: "azul",
      foto: "img/thor.jpg",
      descricao: "Peludo e cheio de energia, adora brincar no quintal." },
    { nome: "Frida", tipo: "gato", idade: "3 anos", tamanho: "largo", cor: "verde",
      foto: "img/frida.jpg",
      descricao: "Pretinha de olhos amarelos, gosta de colo e convive bem com outros gatos." },
    { nome: "Mel", tipo: "cao", idade: "8 meses", tamanho: "", cor: "verde",
      foto: "img/mel.jpg",
      descricao: "Filhote cheia de energia, vai crescer pouco." },
    { nome: "Zeca", tipo: "cao", idade: "10 anos", tamanho: "largo", cor: "rosa",
      foto: "img/zeca.jpg",
      descricao: "Idoso e tranquilo, só quer um sofá e companhia." },
    { nome: "Biscoito", tipo: "gato", idade: "5 meses", tamanho: "", cor: "amarelo",
      foto: "img/biscoito.jpg",
      descricao: "Filhote cinza de olhos cor de mel, muito brincalhão." },
    { nome: "Luna", tipo: "cao", idade: "1 ano", tamanho: "", cor: "azul",
      foto: "img/luna.jpg",
      descricao: "Peluda e dócil, anda bem na coleira." },
    { nome: "Pipoca", tipo: "gato", idade: "2 anos", tamanho: "", cor: "",
      foto: "img/pipoca.jpg",
      descricao: "Preta e branca, muito falante e gosta de dormir dentro de caixas." },
    { nome: "Tobias", tipo: "cao", idade: "5 anos", tamanho: "largo", cor: "amarelo",
      foto: "img/tobias.jpg",
      descricao: "Companheiro e protetor, prefere ser o único cachorro da casa." }
];


// ===== PÁGINA DE ANIMAIS =====

const bentoAnimais = document.getElementById('bento-animais');

// Só executa se estiver na página de animais
if (bentoAnimais) {

    // Função que cria os cards dos animais no bento
    function mostrarAnimais(tipo) {
        // Limpa o bento antes de criar os cards
        bentoAnimais.innerHTML = "";

        animais.forEach((animal) => {
            // Se o filtro não for "todos", pula os animais de outro tipo
            if (tipo !== "todos" && animal.tipo !== tipo) {
                return;
            }

            // Solicito a criação de uma div no documento
            const card = document.createElement('div');
            card.className = 'card animal';

            // Adiciona o tamanho e a cor do card
            if (animal.tamanho !== "") {
                card.classList.add(animal.tamanho);
            }
            if (animal.cor !== "") {
                card.classList.add(animal.cor);
            }

            // Conteúdo do card
            card.innerHTML = `
                <img src="${animal.foto}" alt="Foto do ${animal.nome}">
                <h2>${animal.nome}</h2>
                <p>${animal.idade}</p>
            `;

            // O card grande também mostra a descrição
            if (animal.tamanho === "grande") {
                card.innerHTML += `<p>${animal.descricao}</p>`;
            }

            // Ao clicar no card, abre o modal com os dados do animal
            card.addEventListener("click", () => {
                abrirModal(animal);
            });

            bentoAnimais.appendChild(card);
        });
    }

    // Botões de filtro
    const botoesFiltro = document.querySelectorAll('[data-filtro]');

    botoesFiltro.forEach((botao) => {
        botao.addEventListener("click", () => {
            // Tira a classe ativo de todos e coloca só no botão clicado
            botoesFiltro.forEach((b) => b.classList.remove('ativo'));
            botao.classList.add('ativo');

            mostrarAnimais(botao.dataset.filtro);
        });
    });

    // ===== MODAL =====
    const modal = document.getElementById('modal');
    const close = document.getElementById('close');

    function abrirModal(animal) {
        document.getElementById('modal-foto').src = animal.foto;
        document.getElementById('modal-nome').textContent = animal.nome;
        document.getElementById('modal-info').textContent = "Idade: " + animal.idade;
        document.getElementById('modal-descricao').textContent = animal.descricao;

        modal.classList.add('show-modal');
    }

    // Fecha o modal no botão X
    close.addEventListener("click", () => {
        modal.classList.remove('show-modal');
    });

    // Fecha o modal clicando fora dele
    modal.addEventListener("click", (evento) => {
        if (evento.target === modal) {
            modal.classList.remove('show-modal');
        }
    });

    // Mostra todos os animais quando a página abre
    mostrarAnimais("todos");
    botoesFiltro[0].classList.add('ativo');
}


// ===== PÁGINA DE CONTATO =====

const form = document.getElementById('form-adocao');

// Só executa se estiver na página de contato
if (form) {

    // Preenche o select com os nomes dos animais
    const select = document.getElementById('animal');

    animais.forEach((animal) => {
        const opcao = document.createElement('option');
        opcao.textContent = animal.nome;
        select.appendChild(opcao);
    });

    // Evento de envio do formulário
    form.addEventListener("submit", (evento) => {
        // Impede a página de recarregar
        evento.preventDefault();

        // .value traz o que foi digitado no input
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const telefone = document.getElementById('telefone').value;
        const animal = select.value;

        if (nome === "" || email === "" || telefone === "" || animal === "") {
            alert("Preencha todos os campos!");
            return;
        }

        alert(`Obrigado, ${nome}! Recebemos seu pedido para adotar o(a) ${animal}. Logo entraremos em contato.`);
        form.reset();
    });
}
