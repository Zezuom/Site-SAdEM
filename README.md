# Site da SAdEM

Portal institucional estático da **Secretaria Acadêmica da Engenharia Mecatrônica (SAdEM)** da EESC-USP.  
Construído apenas com **HTML5, CSS3 e JavaScript puro** — sem frameworks, bundlers ou backend — para facilitar a manutenção por futuras gestões e co-autores.

---

## Como rodar localmente

1. Clone ou baixe o repositório.
2. Abra `index.html` no navegador (ou use o **Live Server** no VS Code para simular um servidor local).
3. Para publicar, basta enviar para o GitHub e ativar o **GitHub Pages** na branch principal (`/`).

---

## Estrutura de arquivos

```text
Site-SAdEM/
├── index.html                    # Página inicial (logo do Super Pato e atalhos principais)
├── usp.html                      # Guia USP São Carlos, mapas, EESC, curso, grade e extracurriculares
├── nucleos.html                  # Subabas da SAdEM: Núcleos, Coordenadores e Eventos
├── alumni.html                   # Página da Rede Alumni (pronta, atualmente oculta no menu)
├── iniciacoes-cientificas.html   # Guia de Iniciações Científicas (pronta, atualmente oculta no menu)
├── contato.html                  # Página de contato avulsa (com modelo de formulário visual)
├── pokecrime.html                # Página secreta (desbloqueada via Konami Code)
├── css/
│   └── estilo.css                # Toda a estilização, tipografia, responsividade e animações
├── js/
│   └── script.js                 # Menu mobile, subabas, scrollspy da USP, destaque de contatos e easter-eggs
├── audio/
│   └── quack.mp3                 # Áudio oficial do Super Pato
├── img/
│   ├── logo-sadem-branca.svg     # Logo branca com fundo transparente (para fundos escuros)
│   ├── logo-sadem-branca.png     # Versão PNG da logo branca
│   ├── logo-sadem-preta.svg      # Logo preta com fundo transparente (para fundos claros)
│   ├── logo-sadem-preta.png      # Versão PNG da logo preta (usada também como apple-touch-icon)
│   ├── nucleos/                  # Logos dos 8 núcleos em .png (minúsculas)
│   ├── usp/                      # Fotos de pontos do campus e da EESC (Área 1, Área 2, CDCC, EESC, etc.)
│   └── extracurriculares/        # Logos padronizadas (1000x1000) das extracurriculares
├── favicon.ico                   # Ícone da aba do navegador
├── GUIA_RAPIDO.txt               # Resumo rápido de edição e publicação
└── README.md                     # Este guia completo para co-autores
```

---

## Como editar e manter o site

### 1. Reativar as abas ocultas (`Rede Alumni` e `Iniciações Científicas`)
As páginas `alumni.html` e `iniciacoes-cientificas.html` já existem e estão estilizadas, mas foram ocultadas temporariamente da navegação. Para reativá-las:
- Em todos os arquivos HTML (`index.html`, `usp.html`, `nucleos.html`, `alumni.html`, `iniciacoes-cientificas.html`, `contato.html`), procure o bloco comentado dentro de `<nav class="menu">` e remova `<!-- ... -->`:
  ```html
  <a href="alumni.html">Rede Alumni</a>
  <a href="iniciacoes-cientificas.html">Iniciações Científicas</a>
  ```
- Em `index.html`, descomente também os dois blocos de atalho (`Rede Alumni` e `Iniciações Científicas`) dentro da seção *"Comece por aqui"*.

### 2. Atualizar gestão (Coordenadores, Tesouraria, Secretaria e Gestores)
Tudo fica centralizado em `nucleos.html`:
- **Gestores de cada núcleo**: dentro de cada `<article class="detalhe-nucleo">`, altere o texto em `<p class="coordenador-responsavel">`.
- **Coordenação Geral, Secretaria e Tesouraria**: na subaba `#painel-coordenadores`, edite os nomes em `<p class="coordenador-responsavel">`.
- **Imagens dos núcleos**: salve a nova logo em `img/nucleos/` com o nome em minúsculas (ex.: `quack.png`, `educk.png`) para manter compatibilidade com servidores Linux / GitHub Pages.

### 3. Adicionar ou remover Extracurriculares (`usp.html`)
Na seção `#extracurriculares` de `usp.html`:
- Adicione ou remova `<article class="card-lista card-extracurricular">` dentro de `.grade-extracurriculares`.
- A grade usa Flexbox centralizado automático em `css/estilo.css`:
  - **Quantidades pares** se organizam em linhas completas e iguais.
  - **Quantidades ímpares** formam triângulo invertido com o último card centralizado abaixo dos demais.
- **Padrão das imagens**: as imagens em `img/extracurriculares/` seguem o formato quadrado `1000x1000` (`.png`) com moldura branca sobre fundo `#f2f5f9`.

### 4. Adicionar fotos de pontos da USP (`usp.html`)
O CSS já está preparado para receber novas fotos sem quebrar a diagramação. Salve as imagens em `img/usp/` e use uma das três classes prontas em `css/estilo.css`:
- **Foto dentro de um bloco de texto** (`.foto-ponto`, proporção `16:10`):
  ```html
  <figure class="foto-ponto">
    <img src="img/usp/nome-da-foto.jpg" alt="Descrição do local" loading="lazy"/>
    <figcaption>Legenda opcional</figcaption>
  </figure>
  ```
- **Foto panorâmica de destaque de seção** (`.foto-destaque-secao`, proporção `21:9` no desktop e `16:10` no mobile): ideal logo abaixo de `.titulo-secao` (como na seção da EESC).
- **Galeria de vários pontos** (`.galeria-pontos`): grade de 2 colunas centralizadas (com item ímpar final centralizado automaticamente) para agrupar várias fotos com legenda.

### 5. Barra seletora flutuante (`usp.html`)
A página `usp.html` conta com a barra `.barra-flutuante-secoes`, que acompanha a leitura e destaca automaticamente a seção ativa via `IntersectionObserver` em `js/script.js`.  
Se criar uma nova seção em `usp.html`, dê um `id` único a ela com a classe `manual-secao` e adicione o `<a href="#novo-id">` correspondente dentro de `<nav class="manual-indice">`.

### 6. Contatos e Redes Sociais no rodapé
A aba **Contatos** do menu leva suavemente até o rodapé (`#contatos`) e dispara a animação de destaque `.fx-68` no bloco `#destaqueContatos` (controlada por `animarDestaqueContatos()` em `js/script.js`).  
Os canais atuais configurados em todas as páginas são:
- **E-mail**: `sadem@eesc.usp.br`
- **Instagram**: `https://www.instagram.com/sadem.usp`
- **Facebook**: `https://www.facebook.com/share/1A5vsfnLuj/`

> **Importante**: como o site é estático, alterações no cabeçalho (`<header>`) ou no rodapé (`<footer id="contatos">`) precisam ser replicadas em todos os arquivos `.html` principais.

---

## Design System (`css/estilo.css`)

As variáveis principais ficam em `:root` no topo de `css/estilo.css`:

- **Cores**:
  - `--roxo-sadem`: `#1f0139`
  - `--verde-sadem`: `#043901`
- **Tipografia** (carregada via Google Fonts):
  - `--fonte-titulo`: `Hind` (`h1`, `h2`)
  - `--fonte-subtitulo`: `Padauk` (`h3`, `h4`, rótulos e subtítulos)
  - `--fonte-texto`: `Proza Libre` (parágrafos, listas, menus e botões)
- **Componentes e alinhamento**:
  - Botões em formato **squircle** (`--raio-squircle: 14px` + `corner-shape: squircle`).
  - Links com animação de sublinhado crescendo a partir do centro (*underline center*).
  - Blocos informativos em duas colunas centralizadas sem linhas divisórias; listas (`ul` e `ol`) alinhadas à esquerda para melhor leitura.

---

## Easter-eggs implementados (`js/script.js`)

O site possui alguns segredos interativos ligados ao mascote **Super Pato**:

1. **Som do Super Pato**: clicar na logo principal em `index.html` reproduz `audio/quack.mp3` com uma animação na logo.
2. **10 cliques no Super Pato**: clicar 10 vezes na logo principal faz o mascote girar 360° e exibe um aviso verde na tela.
3. **Chuva de Super Patos**: digitar `quack` no teclado (fora de campos de texto) dispara uma chuva de logos pela tela com o som do pato.
4. **Konami Code → Aba Secreta (`pokecrime.html`)**: digitar `↑ ↑ ↓ ↓ ← → ← → B A` no teclado toca um efeito sonoro 8-bit e redireciona para `pokecrime.html` (página reservada para a paródia de Pokémon da SAdEM).
5. **Charada no Console (`F12`)**: abrir o DevTools exibe uma mensagem estilizada com a charada do Konami Code.
6. **Título dinâmico da aba**: ao trocar de aba no navegador, o título muda para *"O Super Pato te espera! | SAdEM"* e volta ao normal ao retornar.
