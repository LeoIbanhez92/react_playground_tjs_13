import { useState } from "react";

function Contador() {

  //DEFININDO O ESTADO CHAMADO CONTADOR
  //DEFININDO A FUNÇÃO SETSTATE SETCONTADOR
  const [contador, setContador] = useState<number>(0);

  function incrementar(){
    setContador(contador + 1)
  }

  function dedcrementar(){
    setContador(contador - 1)
  }

  return (
    <div>

      <h1>Componente Contador</h1>
      <h2>Valor:{contador}</h2>
      <button onClick={incrementar}>Incrementar ++</button>
      <button onClick={dedcrementar}>Decrementar ++</button>


    </div>
  )
}

export default Contador