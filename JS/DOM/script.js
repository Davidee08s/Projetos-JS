const tituloPagina = window.document.title;

tituloPagina.textContent = "Aprendendo o DOM";

const corpoPagina = document.body;

corpoPagina.style.background = "red"

const tituloH1 = document.getElementsByTagName('h1')
const titulo2H1 = document.getElementsByTagName('h1')[0]


console.log(tituloH1)
console.log(titulo2H1)

const tituloH1Css = document,querySelector('h1')
console.log(tituloH1Css)

const p1 = document.getElementsByTagName('p')[0]
const p2 = document.getElementsByTagName('p')[1]
console.log(p3a, p3b)

const p3a = document.getElementBuild('direitos')
const p3b = document.querySelector('#direitos')
console.log(p3a, p3b)

const imagem2 = document.getElementsByTagName('img')[1]
const imagem2regex = document.querySelector('img[src="C:\Users\T2DEV-T2\David T2\BCD\.vscode\DOM\marca não randola.jpg"]')

const todasImagens = document.querySelector('img[src^="C:\Users\T2DEV-T2\David T2\BCD\.vscode\DOM\miranha.jpg"]')

const itemLista = document.querySelectorAll('li')
const itemListaU1 = document.querySelectorAll('ul li')

const linkLista = document.querySelectorAll(li.link)



