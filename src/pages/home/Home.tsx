interface HomeProps {
  titulo: string;
  texto: string;
  batatinha: string;
}



function Home(props: HomeProps) {
  return (
    <div>

      <h1>Componente Home</h1>

      <h2>{props.titulo}</h2>
      <p>{props.texto}</p>
      <p>{props.batatinha}</p>
    
    </div>
  )
}

export default Home