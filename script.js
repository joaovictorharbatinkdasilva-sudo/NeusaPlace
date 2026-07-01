// Banco de dados simulado de produtos cadastrados na escola
const PRODUTOS = [
    { id: 1, titulo: "Livro Física Clássica - Vol 1", categoria: "livros", preco: 45.00, vendedor: "Lucas", serie: "3º Ano", icone: "fa-book" },
    { id: 2, titulo: "Uniforme Camiseta M", categoria: "uniformes", preco: 30.00, vendedor: "Mariana", serie: "2º Ano", icone: "fa-shirt" },
    { id: 3, titulo: "Calculadora Científica", categoria: "materiais", preco: 65.00, vendedor: "Rodrigo", serie: "3º Ano", icone: "fa-calculator" },
    { id: 4, titulo: "Livro Dom Casmurro", categoria: "livros", preco: 15.00, vendedor: "Beatriz", serie: "1º Ano", icone: "fa-book-open" },
    { id: 5, titulo: "Casaco Oficial da Escola G", categoria: "uniformes", preco: 90.00, vendedor: "Carlos", serie: "3º Ano", icone: "fa-vest" }
];

// Dados do Aluno Logado
let alunoAtual = {
    nome: "",
    ra: "",
    ano: ""
};

let carrinhoContador = 0;
let produtoSelecionadoParaCompra = null;

// Elementos de controle do formulário de anúncio
const announcementSection = document.getElementById('announcement-section');
const toggleAnnounceBtn = document.getElementById('toggle-announcement-btn');
const cancelAnnounceBtn = document.getElementById('cancel-announcement');

// --- Função Própria de Cadastro ---
function efetuarCadastro(event) {
    event.preventDefault();
    
    alunoAtual.nome = document.getElementById('reg-nome').value.trim();
    alunoAtual.ra = document.getElementById('reg-ra').value.trim();
    alunoAtual.ano = document.getElementById('reg-ano').value;

    if (alunoAtual.nome && alunoAtual.ra) {
        document.getElementById('auth-overlay').style.opacity = "0";
        setTimeout(() => {
            document.getElementById('auth-overlay').style.display = "none";
        }, 400);

        document.getElementById('user-display').innerHTML = `
            <i class="fa-regular fa-circle-user" style="color: var(--accent-color)"></i> 
            <span>${alunoAtual.nome} (${alunoAtual.ano})</span>
        `;
        
        renderizarProdutos();
    }
}

// --- Função para Postar Novas Coisas para Vender ---
function publicarItem(event) {
    event.preventDefault(); // Evita recarregar a página

    // Captura os valores digitados pelo aluno
    const titulo = document.getElementById('prod-titulo').value.trim();
    const categoria = document.getElementById('prod-categoria').value;
    const preco = parseFloat(document.getElementById('prod-preco').value);
    const icone = document.getElementById('prod-icone').value;

    // Cria o objeto baseado no aluno que está logado no momento
    const novoProduto = {
        id: PRODUTOS.length + 1,
        titulo: titulo,
        categoria: categoria,
        preco: preco,
        vendedor: alunoAtual.nome.split(' ')[0], // Pega apenas o primeiro nome
        serie: alunoAtual.ano,
        icone: icone
    };

    // Adiciona no nosso banco de dados local
    PRODUTOS.unshift(novoProduto); // unshift adiciona no topo da lista

    // Limpa o formulário e fecha a aba
    document.getElementById('sell-form').reset();
    announcementSection.classList.remove('show');

    // Atualiza a vitrine de produtos para mostrar o novo item na hora
    renderizarProdutos();
}

// --- Alternar Visibilidade do Painel de Vendas ---
toggleAnnounceBtn.addEventListener('click', () => {
    announcementSection.classList.toggle('show');
});
cancelAnnounceBtn.addEventListener('click', () => {
    announcementSection.classList.remove('show');
});

// --- Renderizador da Vitrine ---
function renderizarProdutos(filtro = "todos") {
    const container = document.getElementById('products-container');
    container.innerHTML = "";
    
    const filtrados = filtro === "todos" ? PRODUTOS : PRODUTOS.filter(p => p.categoria === filtro);

    filtrados.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img"><i class="fa-solid ${prod.icone}"></i></div>
            <div class="product-info">
                <span class="product-category">${prod.categoria}</span>
                <h3 class="product-title">${prod.titulo}</h3>
                <span class="product-seller"><i class="fa-solid fa-user-graduate"></i> ${prod.vendedor} do ${prod.serie}</span>
                <span class="product-price">R$ ${prod.preco.toFixed(2)}</span>
                <div class="product-actions">
                    <button class="btn-chat" onclick="abrirLinhaChat('${prod.vendedor}', '${prod.titulo}')">Perguntar</button>
                    <button class="btn-buy" onclick="abrirModalCompra(${prod.id})">Comprar</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// --- Filtros das Abas ---
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderizarProdutos(e.target.dataset.filter);
    });
});

// --- Chat em Tempo Real Simulador ---
const widgetChat = document.getElementById('chat-widget');
const msgContainer = document.getElementById('chat-messages');
const inputChat = document.getElementById('chat-input');

function abrirLinhaChat(vendedor, item) {
    if(vendedor === alunoAtual.nome.split(' ')[0]) {
        alert("Você não pode abrir um chat com você mesmo no seu próprio produto!");
        return;
    }
    document.getElementById('chat-partner-name').innerText = vendedor;
    widgetChat.classList.add('open');
    msgContainer.innerHTML = `<div class="message system">Você iniciou um chat com ${vendedor}</div>`;
    
    if(item) {
        setTimeout(() => {
            msgContainer.innerHTML += `<div class="message received">Oi! Eu sou o ${vendedor}, o item <b>"${item}"</b> tá novinho. Quer fechar nele?</div>`;
            msgContainer.scrollTop = msgContainer.scrollHeight;
        }, 600);
    }
}

function processarEnvioMsg() {
    const txt = inputChat.value.trim();
    if(!txt) return;

    const div = document.createElement('div');
    div.className = 'message sent';
    div.innerText = txt;
    msgContainer.appendChild(div);
    inputChat.value = "";
    msgContainer.scrollTop = msgContainer.scrollHeight;

    setTimeout(() => {
        const resp = document.createElement('div');
        resp.className = 'message received';
        resp.innerText = "Fechado! Amanhã levo pra aula e te entrego no intervalo.";
        msgContainer.appendChild(resp);
        msgContainer.scrollTop = msgContainer.scrollHeight;
    }, 1500);
}

document.getElementById('send-message-btn').addEventListener('click', processarEnvioMsg);
inputChat.addEventListener('keypress', (e) => { if(e.key === 'Enter') processarEnvioMsg(); });
document.getElementById('close-chat-btn').addEventListener('click', () => widgetChat.classList.remove('open'));

// --- Modal de Vendas ---
const modalCompra = document.getElementById('purchase-modal');

function abrirModalCompra(id) {
    produtoSelecionadoParaCompra = PRODUTOS.find(p => p.id === id);
    if(produtoSelecionadoParaCompra.vendedor === alunoAtual.nome.split(' ')[0]) {
        alert("Você não pode comprar seu próprio produto!");
        return;
    }
    document.getElementById('modal-product-details').innerHTML = `
        <p style="margin: 0.5rem 0;"><strong>Item:</strong> ${produtoSelecionadoParaCompra.titulo}</p>
        <p style="margin: 0.5rem 0;"><strong>Preço:</strong> R$ ${produtoSelecionadoParaCompra.preco.toFixed(2)}</p>
        <p style="margin: 0.5rem 0; color: var(--text-muted)">O vendedor receberá uma notificação do seu perfil.</p>
    `;
    modalCompra.classList.add('open');
}

document.getElementById('close-modal-btn').addEventListener('click', () => modalCompra.classList.remove('open'));

document.getElementById('btn-final-buy').addEventListener('click', () => {
    modalCompra.classList.remove('open');
    carrinhoContador++;
    document.getElementById('cart-count').innerText = carrinhoContador;
    
    abrirLinhaChat(produtoSelecionadoParaCompra.vendedor, null);
    setTimeout(() => {
        const avisoCompra = document.createElement('div');
        avisoCompra.className = 'message sent';
        avisoCompra.innerHTML = `🛒 <b>Reserva de Compra!</b><br>Eu, ${alunoAtual.nome} do ${alunoAtual.ano}, reservei o item: <b>${produtoSelecionadoParaCompra.titulo}</b>. Me passa sua chave Pix!`;
        msgContainer.appendChild(avisoCompra);
        msgContainer.scrollTop = msgContainer.scrollHeight;
    }, 500);
});