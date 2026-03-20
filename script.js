let filtroAtual = "todos";

const produtos = [
        { nome:"Charizard BBQ", preco:50, tipo:"fogo", rating:5, desc:"Premium 🔥", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png"},
        { nome:"Blastoise Tank", preco:45, tipo:"agua", rating:4.9, desc:"Pesado 💧", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/9.png"},
        { nome:"Venusaur Salad", preco:40, tipo:"planta", rating:4.8, desc:"Saudável 🌱", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/3.png"},
        { nome:"Pikachu Grelhado", preco:25, tipo:"eletrico", rating:4.8, desc:"Choque ⚡", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png"},
      
        { nome:"Raichu Supremo", preco:35, tipo:"eletrico", rating:4.9, desc:"Mais poderoso ⚡", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/26.png"},
        { nome:"Arcanine Grill", preco:55, tipo:"fogo", rating:5, desc:"Lendário 🔥", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/59.png"},
        { nome:"Magikarp Frito", preco:15, tipo:"agua", rating:3.5, desc:"Simples mas crocante 🐟", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/129.png"},
        { nome:"Gyarados Gigante", preco:60, tipo:"agua", rating:5, desc:"Explosivo 💥", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/130.png"},
        { nome:"Oddish Salad", preco:20, tipo:"planta", rating:4.2, desc:"Leve e natural 🌿", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/43.png"},
        { nome:"Vileplume Deluxe", preco:38, tipo:"planta", rating:4.6, desc:"Aroma intenso 🌸", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/45.png"},
        { nome:"Electabuzz Shock", preco:42, tipo:"eletrico", rating:4.7, desc:"Alta voltagem ⚡", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/125.png"},
        { nome:"Flareon Assado", preco:37, tipo:"fogo", rating:4.8, desc:"Bem quente 🔥", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/136.png"},
        { nome:"Vaporeon Fresh", preco:39, tipo:"agua", rating:4.8, desc:"Refrescante 💧", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/134.png"},
        { nome:"Leafeon Veggie", preco:36, tipo:"planta", rating:4.7, desc:"Natural 🌱", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/470.png"},
        { nome:"Jolteon Flash", preco:40, tipo:"eletrico", rating:4.9, desc:"Rápido ⚡", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/135.png"},
        { nome:"Moltres Flame", preco:70, tipo:"fogo", rating:5, desc:"Lendário 🔥🔥", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/146.png"},
        { nome:"Lapras Ice Water", preco:55, tipo:"agua", rating:4.9, desc:"Gelado ❄️", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/131.png"},
        { nome:"Tangela Mix", preco:26, tipo:"planta", rating:4.3, desc:"Cheio de fibras 🌿", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/114.png"},
        { nome:"Zapdos Shock", preco:75, tipo:"eletrico", rating:5, desc:"Lendário ⚡⚡", imagem:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/145.png"}
      ];

let carrinho = JSON.parse(localStorage.getItem("cart")) || [];

function salvar() {
  localStorage.setItem("cart", JSON.stringify(carrinho));
}

function renderMenu() {
  const menu = document.getElementById("menu");
  const busca = document.getElementById("search").value.toLowerCase();

  menu.innerHTML = "";

  produtos
    .filter(p =>
      p.nome.toLowerCase().includes(busca) &&
      (filtroAtual === "todos" || p.tipo === filtroAtual)
    )
    .forEach((p,i)=>{
      menu.innerHTML += `
        <div class="card">
          <img src="${p.imagem}">
          <div class="card-content">
            <h3>${p.nome}</h3>
            <p>${p.desc}</p>
            <p>⭐ ${p.rating}</p>
            <p class="price">R$ ${p.preco}</p>
            <button onclick="add(${i})">Adicionar</button>
          </div>
        </div>
      `;
    });
}

function add(i){
  const item = produtos[i];
  const ex = carrinho.find(p=>p.nome===item.nome);

  if(ex) ex.qtd++;
  else carrinho.push({...item,qtd:1});

  salvar();
  renderCart();
  toast("Adicionado!");
}

function renderCart(){
  const el = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");

  el.innerHTML="";
  let total=0;

  carrinho.forEach((item,i)=>{
    total+=item.preco*item.qtd;

    el.innerHTML+=`
      <div>
        ${item.nome} x${item.qtd}
        <button onclick="change(${i},1)">+</button>
        <button onclick="change(${i},-1)">-</button>
      </div>
    `;
  });

  totalEl.innerHTML=`<h3>Total: R$ ${total}</h3>`;
}

function change(i,d){
  carrinho[i].qtd+=d;
  if(carrinho[i].qtd<=0) carrinho.splice(i,1);
  salvar();
  renderCart();
}

function abrirCheckout(){
  if(carrinho.length===0){
    toast("Carrinho vazio!");
    return;
  }
  document.getElementById("modal").style.display="flex";
}

function fecharModal(){
  document.getElementById("modal").style.display="none";
}

function finalizarPedido(){
  const nome = document.getElementById("nome").value;
  const endereco = document.getElementById("endereco").value;

  if(!nome || !endereco){
    toast("Preencha tudo!");
    return;
  }

  toast("Pedido enviado 🚀");
  carrinho=[];
  salvar();
  renderCart();
  fecharModal();
}

function toast(msg){
  const t = document.getElementById("toast");
  t.innerText = msg;
  t.style.display="block";
  setTimeout(()=>t.style.display="none",2000);
}

document.getElementById("search").addEventListener("input",renderMenu);

renderMenu();
renderCart();