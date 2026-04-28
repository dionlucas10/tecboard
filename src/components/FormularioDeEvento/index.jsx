import './formulario-de-evento.estilos.css'
import { CampoDeFormulario } from "../CampoDeFormulario";
import { TituloFormulario } from "../TituloFormulario";
import { Label } from "../Label";
import { CampoDeEntrada } from "../CampoDeEntrada";
import { Botao } from '../Botao';
import { ListaSuspensa } from '../ListaSuspensa';

export function FormularioDeEvento({temas, aoSubmeter}){

  function aoFormSubmetido(formData){
    console.log('Formulário submetido', formData);
    const evento = {
      capa: formData.get('capa'),
      tema: temas.find(function(item){
        return item.id == formData.get('tema');
      }),
      data: new Date(formData.get('dataEvento')),
      titulo: formData.get('nomeEvento'),
    }
    console.log('Evento criado', evento);
    aoSubmeter(evento);
  }

  return(
    <form className='form-evento' action={aoFormSubmetido} >
      <TituloFormulario>
        Preencha para criar um evento:
      </TituloFormulario>
      <div className='campos'>
      <CampoDeFormulario>
        <Label htmlFor="nome">
          Qual o nome do evento?
        </Label>
        <CampoDeEntrada 
        type="text" 
        id='nomeEvento' 
        placeholder='Summer dev hits'
        name='nomeEvento'
        />
      </CampoDeFormulario>
      <CampoDeFormulario>
        <Label htmlFor="capa">
          Qual a endereço da imagem de capa?
        </Label>
        <CampoDeEntrada 
        type="text" 
        id='capa' 
        placeholder='https://example.com/imagem.jpg'
        name='capa'
        />
      </CampoDeFormulario>
      <CampoDeFormulario>
        <Label htmlFor="dataEvento">
          Qual a data do evento?
        </Label>
        <CampoDeEntrada 
        type="date" 
        id='dataEvento' 
        placeholder='Summer dev hits'
        name='dataEvento'
        />
      </CampoDeFormulario>
      <CampoDeFormulario>
        <Label htmlFor="temaEvento">
          Qual o tema do evento?
        </Label>
        <ListaSuspensa id='tema' name='tema' itens={temas} />
      </CampoDeFormulario>
      </div>
      <div className='acoes'>
        <Botao>
          Criar evento
        </Botao>
      </div>
    </form>
  )
}