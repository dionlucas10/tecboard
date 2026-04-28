# Tecboard

Tecboard é um aplicativo web desenvolvido em React para gerenciamento de eventos e tarefas. Permite criar, editar e visualizar eventos em um formato de quadro interativo, facilitando a organização e o acompanhamento de atividades.

## Tecnologias Utilizadas

- **React**: Biblioteca JavaScript para construção de interfaces de usuário.
- **Vite**: Ferramenta de build rápida para desenvolvimento moderno.
- **ESLint**: Ferramenta de linting para manter a qualidade do código.
- **CSS Modules**: Para estilização modular e isolada dos componentes.

## Funcionalidades

- Criação e edição de eventos através de formulários intuitivos.
- Visualização de eventos em cards organizados.
- Interface responsiva com componentes reutilizáveis como botões, campos de entrada e listas suspensas.
- Tema customizável para personalização da aparência.

## Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/tecboard.git
   cd tecboard
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Execute o projeto em modo de desenvolvimento:
   ```bash
   npm run dev
   ```

4. Abra o navegador e acesse `http://localhost:5173` (ou a porta indicada no terminal).

## Estrutura do Projeto

```
src/
├── components/
│   ├── Banner/
│   ├── Botao/
│   ├── CampoDeEntrada/
│   ├── CampoDeFormulario/
│   ├── CardEvento/
│   ├── FormularioDeEvento/
│   ├── Label/
│   ├── ListaSuspensa/
│   ├── Tema/
│   └── TituloFormulario/
├── assets/
├── App.jsx
├── main.jsx
└── index.css
```

## Scripts Disponíveis

- `npm run dev`: Inicia o servidor de desenvolvimento.
- `npm run build`: Gera a build de produção.
- `npm run lint`: Executa o ESLint para verificar o código.
- `npm run preview`: Visualiza a build de produção localmente.

## Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests no repositório.

## Licença

Este projeto está sob a licença MIT.
