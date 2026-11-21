<div align="center">

![Banner Catálogo de Doces](https://capsule-render.vercel.app/api?type=waving&color=0:DBA5E8,50:F4B6CF,100:FFE0EC&height=210&section=header&text=Cat%C3%A1logo%20de%20Doces%20%F0%9F%8D%AC&fontSize=38&fontColor=59376B&animation=fadeIn&fontAlignY=37&desc=Desenvolvimento%20Web%201%20%E2%80%A2%202%C2%BA%20Bimestre&descAlignY=59&descSize=18)

**Uma aplicação web para consultar doces cadastrados em um banco de dados.**

![HTML5](https://img.shields.io/badge/HTML5-59376B?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-9A65B3?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-D58AB4?style=for-the-badge&logo=javascript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-59376B?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-9A65B3?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-D58AB4?style=for-the-badge&logo=postgresql&logoColor=white)

</div>

## 🍬 Sobre o projeto

O **Catálogo de Doces** foi desenvolvido durante o **2º bimestre da disciplina de Desenvolvimento Web 1**, com o objetivo de praticar a integração entre uma página web, um servidor construído com **Node.js e Express** e um banco de dados **PostgreSQL**.

A aplicação consulta informações armazenadas no banco e as apresenta de forma organizada e intuitiva. O projeto permitiu exercitar requisições HTTP, uso de `fetch()`, respostas JSON e consultas ao banco de dados.

## 🛠️ Tecnologias utilizadas

| Camada | Tecnologias |
| --- | --- |
| Interface | HTML, CSS e JavaScript |
| Servidor e API | Node.js e Express.js |
| Banco de dados | PostgreSQL |
| Integração | Biblioteca `pg` |
| Configuração | `dotenv` e variáveis de ambiente |

## ✨ Funcionalidades

- Listagem dos doces cadastrados.
- Consulta das informações armazenadas no PostgreSQL.
- Exibição de nome, preço e categoria dos doces.
- Comunicação entre frontend, API e banco de dados.

## 🗂️ Estrutura do projeto

```text
Projeto/
├── Database/
│   └── scripts.sql
├── Public/
│   ├── index.html
│   ├── index.css
│   └── imagens/
├── server.js
├── package.json
├── .env              # Configuração local; não publicar credenciais
└── README.md
```

## 🗄️ Banco de dados

O banco de dados contém **duas tabelas relacionadas**:

| Tabela | Campos | Finalidade |
| --- | --- | --- |
| `Categorias` | `id_categoria`, `nome_categoria` | Armazenar categorias dos doces |
| `Doces` | `id_doce`, `nome_doce`, `preco`, `descricao`, `id_categoria` | Armazenar os doces cadastrados |

Cada doce pertence a uma categoria. Assim, a relação de **Doces para Categorias é N:1**, utilizando `id_categoria` como chave estrangeira.

## 🔄 Como a aplicação funciona

```mermaid
flowchart TD
    A[Usuário acessa a página] --> B[Clica no botão de consulta]
    B --> C[JavaScript envia requisição com fetch]
    C --> D[API Node.js e Express]
    D --> E[(PostgreSQL)]
    E --> D
    D --> F[Resposta em JSON]
    F --> G[Dados exibidos na página]
```

O navegador acessa o `index.html` e, quando o usuário solicita uma consulta, o JavaScript envia uma requisição HTTP para a API. O servidor consulta o PostgreSQL, retorna os resultados em **JSON** e a página exibe os dados dinamicamente.

<details>
<summary><strong>▶️ Como executar o projeto</strong></summary>

### 1. Clonar o repositório

```bash
git clone https://github.com/Dudamartioli/Maria-Eduarda-Martioli_2bim_Catalogo-de-doces.git
```

### 2. Acessar a pasta

```bash
cd Maria-Eduarda-Martioli_2bim_Catalogo-de-doces
```

### 3. Instalar as dependências

Tenha Node.js e PostgreSQL instalados. Depois execute:

```bash
npm install
```

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, com os dados do seu ambiente local:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=trabalho-dw1-2bimestre
DB_USER=postgres
DB_PASSWORD=sua_senha
PORT=3001
```

> **Segurança:** não publique seu arquivo `.env` com senhas reais. Inclua `.env` no `.gitignore` e, se desejar, disponibilize um `.env.example` sem credenciais.

### 5. Preparar o banco de dados

Crie o banco configurado em `DB_NAME` e execute o script SQL localizado em `Database/scripts.sql` para criar as tabelas e inserir os registros.

### 6. Iniciar o servidor

```bash
node server.js
```

A API utilizará a porta configurada no `.env`. Abra a página da aplicação conforme a forma de disponibilização dos arquivos estáticos definida no projeto.

</details>

## 🎓 Aprendizados

Este projeto foi uma oportunidade de compreender, na prática, como diferentes partes de uma aplicação web se comunicam: a **interface**, o **servidor** e o **banco de dados**. Também ajudou a consolidar conceitos de consultas SQL, requisições HTTP e organização básica de uma aplicação com Node.js.

---

<div align="center">

**Desenvolvido por Maria Eduarda Brito Lucheti Martioli**  
Disciplina de Desenvolvimento Web 1 • UTFPR

![Rodapé](https://capsule-render.vercel.app/api?type=waving&color=0:DBA5E8,50:F4B6CF,100:FFE0EC&height=100&section=footer)

</div>
