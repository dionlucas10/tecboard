import "./tema.estilo.css";

export function Tema({ tema }){
    return(
        <section>
            <h3 className="titulo-tema">{tema.nome}</h3>
        </section>
    )
}