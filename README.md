# 🎬 CineTrack - Catálogo de Filmes

<div align="center">

![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TMDB](https://img.shields.io/badge/TMDB_API-01D277?style=for-the-badge&logo=themoviedatabase&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Aplicação React para explorar, buscar e salvar filmes favoritos consumindo a API do TMDB (The Movie Database).**

[🚀 Demo ao Vivo](https://cinetrack-cmzp.vercel.app/) · [📖 Documentação](#funcionalidades) · [🐛 Reportar Bug](../../issues)

</div>

---

## 📸 Screenshots

<img width="1869" height="946" alt="Screenshot 2026-02-18 at 21-06-20 CineTrack - Catálogo de Filmes" src="https://github.com/user-attachments/assets/e394e8fa-0286-4beb-adeb-51e45df07490" />
<img width="1869" height="946" alt="Screenshot 2026-02-18 at 21-06-36 CineTrack - Catálogo de Filmes" src="https://github.com/user-attachments/assets/e62f64c3-fef9-488c-b10e-35d929e04aab" />


## ✨ Funcionalidades

- **Filmes em Alta** — Lista de filmes populares e em cartaz atualizados diariamente
- **Busca em Tempo Real** — Pesquise filmes por título com debounce otimizado
- **Detalhes do Filme** — Página completa com sinopse, nota, elenco, trailer e recomendações
- **Lista de Favoritos** — Salve filmes favoritos com persistência em LocalStorage
- **Filtragem por Gênero** — Explore filmes por gênero (ação, comédia, terror, etc.)
- **Paginação Infinita** — Carregamento dinâmico com botão "Carregar mais"
- **Design Responsivo** — Interface adaptável para todos os dispositivos
- **Tema Escuro** — Interface escura elegante e confortável
- **Tratamento de Erros** — Loading states, mensagens de erro e estados vazios
- **Integração com API Externa** — Consumo real da API TMDB com async/await

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Descrição |
|------------|-----------|
| **React 18** | Biblioteca para construção de interfaces |
| **Vite** | Build tool ultrarrápido |
| **Tailwind CSS** | Framework CSS utilitário |
| **React Router v6** | Navegação SPA |
| **Context API** | Gerenciamento de estado global |
| **TMDB API** | API externa de filmes e séries |
| **Axios** | Cliente HTTP para requisições |
| **Lucide React** | Ícones modernos |

## 🚀 Como Executar

### Pré-requisitos

- Node.js 16+ instalado
- Chave da API do TMDB (gratuita)

### Obtendo a API Key do TMDB

1. Crie uma conta gratuita em [themoviedb.org](https://www.themoviedb.org/signup)
2. Vá em **Configurações** → **API** → **Criar** → **Developer**
3. Copie a **API Key (v3 auth)**

### Instalação

```bash
# Clone o repositório
git clone https://github.com/joaosousa51/cinetrack.git

# Entre na pasta do projeto
cd cinetrack

# Instale as dependências
npm install

# Copie o arquivo de ambiente
cp .env.example .env

# Cole sua API Key no .env
# VITE_TMDB_API_KEY=sua_chave_aqui

# Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

## 📁 Estrutura do Projeto

```
cinetrack/
├── public/
├── src/
│   ├── components/
│   │   ├── MovieCard.jsx        # Card de filme reutilizável
│   │   ├── MovieGrid.jsx        # Grid responsivo de filmes
│   │   ├── SearchBar.jsx        # Barra de busca com debounce
│   │   ├── GenreFilter.jsx      # Filtro por gênero
│   │   ├── CastList.jsx         # Lista do elenco
│   │   ├── TrailerModal.jsx     # Modal com trailer do YouTube
│   │   ├── Header.jsx           # Navegação principal
│   │   ├── Footer.jsx           # Rodapé
│   │   ├── LoadingSpinner.jsx   # Indicador de carregamento
│   │   └── FavoriteButton.jsx   # Botão de favoritar
│   ├── contexts/
│   │   └── FavoritesContext.jsx  # Estado global de favoritos
│   ├── hooks/
│   │   ├── useMovies.js         # Hook para buscar filmes
│   │   ├── useDebounce.js       # Hook de debounce
│   │   └── useLocalStorage.js   # Hook de persistência
│   ├── services/
│   │   └── tmdb.js              # Configuração e chamadas da API
│   ├── utils/
│   │   └── helpers.js           # Funções auxiliares
│   ├── pages/
│   │   ├── HomePage.jsx         # Página inicial
│   │   ├── SearchPage.jsx       # Resultados de busca
│   │   ├── MoviePage.jsx        # Detalhes do filme
│   │   └── FavoritesPage.jsx    # Lista de favoritos
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── tailwind.config.js
├── vite.config.js
├── .env.example
└── README.md
```

## 📡 API Utilizada

Este projeto consome a [TMDB API](https://developers.themoviedb.org/3) (The Movie Database), uma API REST gratuita com dados de milhões de filmes e séries.

### Endpoints Utilizados

| Endpoint | Descrição |
|----------|-----------|
| `GET /movie/popular` | Filmes populares |
| `GET /movie/now_playing` | Em cartaz |
| `GET /movie/top_rated` | Mais bem avaliados |
| `GET /search/movie` | Buscar por título |
| `GET /movie/{id}` | Detalhes do filme |
| `GET /movie/{id}/credits` | Elenco e equipe |
| `GET /movie/{id}/videos` | Trailers e vídeos |
| `GET /movie/{id}/recommendations` | Filmes similares |
| `GET /genre/movie/list` | Lista de gêneros |
| `GET /discover/movie` | Descobrir por gênero |

## 🧠 Conceitos Aplicados

- **Consumo de API REST** — Requisições HTTP com Axios e async/await
- **Custom Hooks** — Lógica reutilizável (useMovies, useDebounce, useLocalStorage)
- **Context API** — Estado global para lista de favoritos
- **Debounce** — Otimização da busca evitando requisições excessivas
- **Paginação** — Carregamento sob demanda de resultados
- **Loading/Error States** — UX completa com estados de carregamento e erro
- **Roteamento SPA** — Navegação sem reload com React Router
- **Variáveis de Ambiente** — API Key segura com .env
- **Responsividade** — Mobile-first com Tailwind CSS
- **Clean Code** — Código limpo e bem organizado


## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir uma issue ou enviar um pull request.

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<div align="center">

Feito com ❤️ por **[João Victor Teixeira Sousa](https://github.com/joaosousa51)**

</div>
