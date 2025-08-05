🎓 Tech Challenge - Blog de Professores
Este é o repositório do Back-end para a plataforma de blogging desenvolvida como parte do Tech Challenge da Pós-Graduação em Full Stack Development.

✒️ Autor
Luan Omodei Marinheiro - GitHub

💡 Descrição do Projeto
O objetivo deste projeto é fornecer uma API RESTful robusta para uma plataforma de blogging, permitindo que professores da rede pública criem, gerenciem e compartilhem conteúdo educacional de forma centralizada e tecnológica. A aplicação foi desenvolvida utilizando Node.js e segue as melhores práticas de arquitetura e desenvolvimento.

⚙️ Funcionalidades (Endpoints da API)
POST /api/posts: 📝 Cria uma nova postagem.

GET /api/posts: 📚 Lista todas as postagens existentes.

GET /api/posts/:id: 🔎 Exibe o conteúdo completo de uma postagem específica.

PUT /api/posts/:id: 🔄 Edita uma postagem existente.

DELETE /api/posts/:id: 🗑️ Exclui uma postagem.

GET /api/posts/search?q={termo}: 🔍 Busca postagens por uma palavra-chave no título ou conteúdo.

🚀 Tecnologias Utilizadas
Back-end: Node.js

Framework: Express.js

Banco de Dados: PostgreSQL

Containerização: Docker e Docker Compose

Testes: Jest e Supertest

CI/CD: GitHub Actions

🏗️ Arquitetura
A aplicação segue uma arquitetura baseada no padrão MVC (Model-View-Controller), adaptada para uma API REST:

Models: Camada responsável pela comunicação com o banco de dados (queries, manipulação de dados).

Controllers: Camada que contém a lógica de negócio. Recebe as requisições, utiliza os Models para interagir com os dados e envia a resposta.

Routes: Camada que define os endpoints da API e os direciona para os Controllers correspondentes.

🛠️ Setup e Instalação
Existem duas maneiras de rodar este projeto:

1. Usando Docker (Recomendado)

Pré-requisitos: Docker e Docker Compose instalados.

Clone o repositório:

git clone https://github.com/LuanOmodei/Projeto-3.git
cd Projeto-3

Suba os contêineres:

docker-compose up --build

A aplicação estará disponível em http://localhost:3000.

2. Localmente

Pré-requisitos: Node.js e PostgreSQL instalados.

Clone o repositório e instale as dependências:

git clone https://github.com/LuanOmodei/Projeto-3.git
cd Projeto-3
npm install

Crie um arquivo .env na raiz do projeto e configure as variáveis de ambiente (use o .env.example como base).

Execute o script de criação da tabela (init.sql) no seu banco de dados PostgreSQL.

Inicie o servidor:

npm run dev

✅ Testes
Para executar os testes unitários e de integração, utilize o comando:

npm test

🤔 Relato de Experiências e Desafios
Durante o desenvolvimento deste projeto, enfrentei alguns desafios interessantes. A configuração inicial do ambiente Docker, especialmente a comunicação entre o contêiner da aplicação e o do banco de dados, exigiu uma atenção especial ao mapeamento de portas e à ordem de inicialização dos serviços com depends_on.

Outro ponto de grande aprendizado foi a implementação do script de inicialização do banco de dados (init.sql), que se mostrou uma solução elegante para garantir que a estrutura do banco estivesse sempre correta ao iniciar os contêineres do zero. A escrita dos testes com Jest e Supertest, utilizando mocks para o banco de dados, foi fundamental para garantir a qualidade e a estabilidade do código.

Finalmente, a configuração do workflow de CI/CD com GitHub Actions foi um passo crucial para automatizar a verificação de qualidade do projeto, assegurando que cada alteração no código passasse pelos testes antes de ser integrada.