# Rick and Morty Mobile

Aplicação móvel híbrida desenvolvida com Ionic + Angular para consultar personagens e episódios da série usando dados reais da [Rick and Morty API](https://rickandmortyapi.com/).

## Aluno:

- **Nome completo:** Victor Ribeiro Barbosa de Menezes
- **Matrícula:** 01791754


## Objetivo e funcionalidades

- Tela de personagens com imagem, nome, status, espécie, gênero, origem e localização.
- Busca por nome e filtro por status (vivo, morto ou desconhecido).
- Tela de episódios com nome, código (SxxExx), temporada/episódio e data de exibição.
- Busca por nome ou código de episódio.
- Paginação usando o campo `info.next` da API (botão “Carregar mais”).
- Estados de carregamento, lista vazia, erro e opção para tentar novamente.
- Navegação por abas entre Personagens e Episódios.
- Interface responsiva para celular e navegador.

## Tecnologias e versões

| Tecnologia | Versão declarada |
|---|---|
| Node.js | 20 LTS ou superior compatível |
| npm | versão incluída com Node.js |
| Ionic Framework | `^8.7.5` |
| Angular | `^20.3.0` |
| TypeScript | `~5.9.2` |
| Capacitor | `^7.4.4` |
| RxJS | `~7.8.2` |

As versões efetivamente instaladas ficam registradas no `package-lock.json`, gerado no primeiro `npm install`. O projeto usa componentes standalone do Ionic/Angular.

## Requisitos de ambiente

- Windows 10/11, macOS ou Linux.
- Node.js 20 LTS (ou versão compatível com Angular 20) e npm.
- Git.
- Ionic CLI: `npm install -g @ionic/cli`.
- Editor de código (por exemplo, Visual Studio Code).
- Para Android: Android Studio, Android SDK e um emulador ou dispositivo com depuração USB.


## Obter o código e instalar

Clone o repositório público:

```bash
git clone https://github.com/SEU_USUARIO/mobileRickAndMorty.git
cd mobileRickAndMorty
```

Instale as dependências:

```bash
npm install
```

Instale a CLI Ionic, caso ainda não esteja instalada:

```bash
npm install -g @ionic/cli
```

## Executar no navegador

```bash
ionic serve
```

O terminal informará o endereço local (normalmente `http://localhost:8100`). Abra-o no navegador. A aplicação consulta a API em tempo de execução; portanto, é necessária conexão com a internet.

## Compilar

```bash
ionic build
```

O resultado web é gerado na pasta `www/`.

## Executar como aplicativo Android

Adicione a plataforma Android uma única vez:

```bash
npm install @capacitor/android
npx cap add android
```

Depois de cada nova compilação web, sincronize os arquivos:

```bash
ionic build
npx cap sync android
npx cap open android
```

No Android Studio, aguarde a sincronização do Gradle, selecione um emulador ou dispositivo conectado e pressione **Run**. Também é possível executar com:

```bash
npx cap run android
```


## API utilizada

A aplicação usa requisições HTTP GET para a API pública:

- Base: `https://rickandmortyapi.com/api`
- Personagens: `https://rickandmortyapi.com/api/character`
- Episódios: `https://rickandmortyapi.com/api/episode`
- Documentação: https://rickandmortyapi.com/documentation

Filtros de personagens: `name` e `status`. Filtro de episódios: `name` ou `episode` (código como `S01E01`). A paginação usa `page` e respeita o campo `info.next` retornado pela API.

**Conexão com a internet é obrigatória** para carregar personagens e episódios. Não há backend próprio nem dados simulados locais.

## Estrutura principal

```text
mobileRickAndMorty/
├── src/
│   ├── app/
│   │   ├── app.component.html
│   │   ├── app.component.scss
│   │   ├── app.component.ts
│   │   └── rick-and-morty.service.ts
│   ├── index.html
│   ├── main.ts
│   └── global.scss
├── angular.json
├── capacitor.config.ts
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── README.md
├── LICENSE
└── .gitignore
```

## Teste em ambiente limpo antes da entrega

Em outro computador, com os requisitos acima instalados:

1. Clone o repositório.
2. Entre na pasta `mobileRickAndMorty`.
3. Execute `npm install`.
4. Execute `ionic serve` e confira as duas abas, busca, filtros, paginação e estados de erro/vazio.
5. Execute `ionic build`.
6. Para validar Android, siga a seção de execução Android e rode em emulador ou dispositivo.

Não copie `node_modules` nem a pasta `www` para o repositório. O teste deve ser feito a partir do clone e das instruções deste README.

## Compatibilidade do TypeScript com as definições do Ionic

O arquivo `tsconfig.json` já inclui `"skipLibCheck": true` em `compilerOptions`. Essa opção evita a checagem de declarações de tipos de bibliotecas (`.d.ts`) de terceiros e resolve o conflito de tipagem apresentado pelo Ionic durante a compilação. Ela não desativa a checagem de tipos do código da aplicação.

## Licença

Este projeto está distribuído sob a licença MIT. Consulte o arquivo [LICENSE](./LICENSE).
