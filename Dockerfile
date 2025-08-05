# Usa uma imagem base oficial do Node.js. Alpine é uma versão leve.
FROM node:18-alpine

# Define o diretório de trabalho dentro do contêiner
WORKDIR /usr/src/app

# Copia o package.json e o package-lock.json para o diretório de trabalho
# O asterisco (*) garante que ambos os arquivos sejam copiados
COPY package*.json ./

# Instala as dependências do projeto
RUN npm install

# Copia o resto do código da aplicação para o diretório de trabalho
COPY . .

# Expõe a porta que a aplicação vai rodar dentro do contêiner
EXPOSE 3000

# Comando para iniciar a aplicação quando o contêiner for executado
CMD [ "node", "server.js" ]