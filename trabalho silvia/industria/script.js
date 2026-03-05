let estoque = {}
let estoqueMinimo = {}
let consumoEquipamentos = {}

function registrarMovimento(){

let peca = document.getElementById("peca").value
let tipo = document.getElementById("tipo").value
let qtd = parseInt(document.getElementById("quantidade").value)
let min = parseInt(document.getElementById("estoqueMin").value)

if(!estoque[peca]){
estoque[peca] = 0
}

if(min){
estoqueMinimo[peca] = min
}

if(tipo == "entrada"){
estoque[peca] += qtd
}else{
estoque[peca] -= qtd
}

atualizarTabela()

}

function atualizarTabela(){

let tabela = document.getElementById("tabelaEstoque")

tabela.innerHTML = `
<tr>
<th>Peça</th>
<th>Quantidade</th>
<th>Estoque mínimo</th>
<th>Status</th>
</tr>
`

for(let peca in estoque){

let status = "Disponível"

if(estoque[peca] <= 0){
status = "Indisponível"
}else if(estoqueMinimo[peca] && estoque[peca] <= estoqueMinimo[peca]){
status = "Estoque baixo"
}

tabela.innerHTML += `
<tr>
<td>${peca}</td>
<td>${estoque[peca]}</td>
<td>${estoqueMinimo[peca] || "-"}</td>
<td>${status}</td>
</tr>
`

}

}

function registrarOS(){

let os = document.getElementById("os").value
let peca = document.getElementById("pecaOS").value
let qtd = parseInt(document.getElementById("qtdOS").value)

estoque[peca] -= qtd

alert("Peça registrada na OS " + os)

atualizarTabela()

}

function vincular(){

let peca = document.getElementById("pecaEquip").value
let equip = document.getElementById("equipamento").value

if(!consumoEquipamentos[equip]){
consumoEquipamentos[equip] = []
}

consumoEquipamentos[equip].push(peca)

mostrarConsumo()

}

function mostrarConsumo(){

let lista = document.getElementById("consumoEquip")

lista.innerHTML = ""

for(let equip in consumoEquipamentos){

lista.innerHTML += `<li>${equip}: ${consumoEquipamentos[equip].join(", ")}</li>`

}

}

function gerarInventario(){

let lista = document.getElementById("inventario")

lista.innerHTML = ""

for(let peca in estoque){

lista.innerHTML += `<li>${peca} - ${estoque[peca]} unidades</li>`

}

}

function solicitarReposicao(){

let peca = document.getElementById("reposicao").value

let lista = document.getElementById("listaReposicao")

lista.innerHTML += `<li>Reposição solicitada: ${peca}</li>`

}