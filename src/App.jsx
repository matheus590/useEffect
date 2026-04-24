import { use, useEffect, useState } from 'react'


function App() {
	const [likes, setLikes] = useState(0)
	const [input, setInput] = useState("Nada")

function darOLike(){
	setLikes(prevLikes => prevLikes + 1)
}

/*

	useEffect / Efeito Colateral
		- Ele vai ser chamado quando ...

			1) Qualquer estado for alterado
			2) Quando UM estado determinado for alterado
			3) Quando a tela carregar

*/
useEffect(() => {
	console.log("Oii, mudou o estado de Likes")
}, [likes]),

useEffect(() => {
	if(likes >9)
		alert(`sua quantidade de likes é: ${likes} likes`)
}, [likes])

useEffect(() => {
	if(input.length > 20)
		alert(`sua quantidade de caracteres é: ${input.length}`)
}, [input])

useEffect(() => {
	alert("Ola seja bem vindo a tela nova")
}, [])

	return (
		<div>
		<p>Quantidade de Likes: {likes}</p>
		<button onClick={darOLike}>Like</button>
		
		<p>vc escreveu: {input}</p>
		<input onChange={event => setInput(event. target. value) }/>
		</div>
	)
}

export default App