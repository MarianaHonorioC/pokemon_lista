Pokémon App - Ionic + Angular

Descrição

Este é um aplicativo simples feito com Ionic e Angular, que consome a PokeAPI, para mostrar informações de Pokémons. O usuário pode explorar a lista, ver detalhes básicos de cada Pokémon e adicionar ou remover favoritos.

Abordagem e decisões de design

Toda a lógica de negócios está nos serviços (PokemonService e FavoritosService), separando claramente a parte visual da funcional.

A lista de favoritos é reativa, usando BehaviorSubject, então qualquer alteração é refletida imediatamente na interface.

Os favoritos são persistidos no localStorage, garantindo que não se percam ao fechar o app.

A interface foi planejada para ser responsiva, mantendo uma boa experiência em diferentes tamanhos e orientações de tela.

O botão de ação é consistente: "Favoritar” para adicionar e “Remover” para remover favoritos, mantendo a UX intuitiva.

O código foi escrito pensando em clareza e manutenção, com nomes de classes e variáveis descritivos, para que seja fácil de entender e expandir.

Funcionalidades

Listar Pokémons com imagem e informações básicas (altura, peso, tipos, habilidades, estatísticas).

Adicionar ou remover Pokémons favoritos.

Visualizar favoritos em uma página dedicada, com atualização em tempo real.

Navegação entre Home, Descobrir e Favoritos.

Layout adaptável a diferentes dispositivos e orientações.

Como rodar o projeto

Clone este repositório:

git clone <URL_DO_SEU_REPOSITORIO>
cd pokemon_lista

Instale as dependências:

npm install

Rode o projeto:

ionic serve

Abra no navegador ou em um dispositivo para testar.
