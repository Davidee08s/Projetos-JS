// 1. Seleção por ID nome-usuario(retorna um único elemento)
const usuario = document.getElementById('nome-usuario')
console.log(usuario)


// 2. Seleção por Classe .item-habilidade (retorna uma HTMLCollection)
const item = document.querySelector('li.item-habilidade')
console.log(item)

// 3. Seleção por Tag li (retorna uma HTMLCollection)
const lista = document.querySelectorAll('li')
console.log(lista)

//4. Selecionando Imagem por TAG e pelo atributo ALT
const imagem = document.querySelector("img[alt = 'Logo JS']")
console.log(imagem)

// 5. Seleção por Atributo Name notificacoes (retorna uma NodeList)
const noti = document.getElementsByName("notificacoes")
console.log(noti)

// 6. Seleção por Seletor CSS via querySelector .btn-principal (retorna o PRIMEIRO correspondente)
const botao = document.querySelector("btn-principal")
console.log(botao)

// 7. Selecione a linguagem do navegador
const lingua = window.navigator.language
console.log(lingua)

//8. Selecione o title da página
const tituloPagina = window.document.title;
console.log(tituloPagina)