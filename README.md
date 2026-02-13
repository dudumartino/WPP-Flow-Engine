# WPP Flow Engine

O **WPP Flow Engine** é um motor de automação para WhatsApp focado em disparos inteligentes e fluxos de mensagens agendados. O sistema foi projetado para ser resiliente a erros comuns de APIs de mensagens e oferece uma interface moderna para gestão de campanhas.

## Tecnologias e Linguagens
O projeto utiliza uma stack moderna baseada em JavaScript para garantir alta performance e escalabilidade:

- **Linguagens:** JavaScript (Node.js & React) e SQL (PostgreSQL).
- **Backend:** Node.js com Express.
- **Frontend:** React.js (Vite).
- **Banco de Dados:** PostgreSQL gerenciado via **Prisma ORM**.
- **Mensageria e Filas:** Redis e **BullMQ** para processamento assíncrono.
- **Integração WhatsApp:** @wppconnect-team/wppconnect.
- **Infraestrutura:** Docker e Docker Compose.

## Desafios e Soluções

Durante o desenvolvimento, foram enfrentados e resolvidos desafios críticos que demonstram a robustez da solução:

1. **Resiliência no Envio (LID Fallback):** Um dos maiores problemas encontrados foi o erro de identificação do WhatsApp (LID). Implementei uma lógica de **Fallback Inteligente** no Worker que detecta esse erro e tenta automaticamente o formato alternativo do número (com ou sem o 9º dígito), garantindo que a mensagem seja entregue mesmo com formatações inconsistentes no CSV.
2. **Sincronização de Motor:** Superação de instabilidades na inicialização do Chromium e sincronização de versão do WhatsApp Web através de otimizações de argumentos de browser e gestão de cache de sessão.
3. **Gestão de Filas:** Implementação de processamento em segundo plano para que o disparo de grandes listas não trave a interface do usuário ou o servidor principal.
4. **Execução Independente:** A independência de execução foi garantida através do uso de filas BullMQ, onde cada contato gera seu próprio Job isolado, permitindo retentativas e delays individuais sem afetar o restante da lista.

## Requisitos para Rodar

Antes de começar, você precisará ter instalado em sua máquina:
- **Node.js** (Versão 18 ou superior).
- **Docker** e **Docker Compose**.
- **Google Chrome** (Para o motor do WhatsApp utilizar o binário local).

## Como Rodar o Programa

### 1. Clonar o Repositório

git clone [https://github.com/dudumartino/WPP-Flow-Engine.git](https://github.com/dudumartino/WPP-Flow-Engine.git)

cd WPP-Flow-Engine

### 2. Configurar Variáveis de Ambiente

Crie um arquivo .env na raiz da pasta principal (backend) com as seguintes chaves:

Snippet de código  
DATABASE_URL="postgresql://johndoe:randompassword@localhost:5432/mydb?schema=public"  
REDIS_HOST="127.0.0.1"  
REDIS_PORT=6379  
REDIS_PASS="redispass"  

### 3. Subir a Infraestrutura (Docker)

Inicie o banco de dados PostgreSQL e o Redis:

docker-compose up -d  

### 4. Inicializar o Backend

npm install  
npx prisma migrate dev  
npm run dev  
Aguarde a geração do QR Code no terminal e escaneie com seu WhatsApp.  

### 5. Inicializar o Frontend  
Abra um novo terminal na pasta frontend:  

npm install  
npm run dev  
Acesse http://localhost:5173 no seu navegador.  

## Demonstração em Vídeo

Confira o funcionamento real do sistema, incluindo o processamento de filas e o envio de mensagens:  
https://youtu.be/08vT9ZiHaYw?si=um5M9qXP4Pb8gaxM