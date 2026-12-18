# Rick and Morty Mobile

Aplicação móvel híbrida desenvolvida com Ionic + Angular para consultar personagens e episódios da série usando dados reais da [Rick and Morty API](https://rickandmortyapi.com/).

## Identificação do aluno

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
| Node.js | 22 LTS (mínimo 20.19, exigido pelo Angular 20) |
| npm | versão incluída com Node.js |
| Ionic Framework | `^8.7.5` |
| Angular | `^20.3.0` |
| TypeScript | `~5.9.2` |
| Capacitor | `^7.4.4` |
| Android Studio | Ladybug (2024.2.1) ou mais recente |
| JDK | 21 (já incluso no Android Studio) |
| Android SDK | API 35 (Android 15) |
| RxJS | `~7.8.2` |

As versões efetivamente instaladas ficam registradas no `package-lock.json`, gerado no primeiro `npm install`. O projeto usa componentes standalone do Ionic/Angular.

## Requisitos de ambiente

- Windows 10/11.
- Node.js 22 LTS (mínimo 20.19) e npm.
- Git.
- **Ionic CLI global: não é necessário** para instalar dependências, executar no navegador ou compilar a versão web. O projeto utiliza o Angular CLI instalado localmente pelo `npm install`.
- Opcional: Editor de código (por exemplo, Visual Studio Code).
- Para Android: **Android Studio** (inclui JDK 21, SDK e emulador) e, opcionalmente, um celular com depuração USB. Detalhes na seção abaixo.

## Obter o código e instalar

Clone o repositório público:

```bash
git clone https://github.com/VictorribeiroGIT/mobileRickAndMorty.git
cd mobileRickAndMorty  
```

Instale as dependências (incluindo o Angular CLI local do projeto):

```bash
npm install
```

**Não é necessário instalar o Ionic CLI globalmente.**

## Executar no navegador

```bash
npm start
```

Esse comando executa o `ng serve` do Angular CLI instalado localmente no projeto. O terminal informará o endereço local (normalmente `http://localhost:4200`). Abra-o no navegador. A aplicação consulta a API em tempo de execução; portanto, é necessária conexão com a internet.

## Compilar

```bash
npm run build
```

O resultado web é gerado diretamente na pasta `www/` (com o `index.html` na raiz dela).

## Executar como aplicativo Android (Android Studio)

O app é empacotado com o **Capacitor**, que gera o projeto nativo na pasta `android/` (ela não vem no repositório; é criada no passo 2).

### 1. Pré-requisitos (uma única vez)

1. Instale o **Node.js 22 LTS** e o **Git**.
2. Instale o **Android Studio** (<https://developer.android.com/studio>), versão Ladybug (2024.2.1) ou mais recente. Ele já traz o JDK 21 (JBR), o SDK Manager e o emulador.
3. Abra o Android Studio uma vez e conclua o assistente inicial (instala o Android SDK e aceita as licenças).
4. Em **More Actions > SDK Manager > SDK Platforms**, marque **Android 15 (API 35)**; em **SDK Tools**, marque **Android SDK Build-Tools**, **Platform-Tools** e **Emulator**. Clique em *Apply*.
5. Escolha onde rodar:
   - **Emulador:** em **More Actions > Virtual Device Manager > Create Device**, crie um dispositivo (por exemplo, Pixel 8 com imagem API 35 (SE NÃO POSSUIR RAM SUFICIENTE, USE UM CELULAR FÍSICO.)) e inicie-o; ou
   - **Celular físico:** ative **Opções do desenvolvedor** e **Depuração USB**, conecte o cabo e aceite a autorização no aparelho.

### 2. Gerar o projeto Android

Na raiz do projeto, depois do `npm install`:

```bash
npm run build
npx cap add android
npx cap sync android
```

- `npm run build` gera a versão web em `www/`.
- `npx cap add android` cria a pasta `android/` (só na primeira vez).
- `npx cap sync android` copia o `www/` para o projeto Android.

### 3. Executar pelo Android Studio

```bash
npx cap open android
```

1. O Android Studio abre o projeto da pasta `android/`. Se o comando não encontrar o Android Studio, abra-o manualmente e use **File > Open** apontando para a pasta `android/` do projeto.
2. Aguarde o fim do *Gradle Sync* (barra de progresso no canto inferior; na primeira vez baixa dependências e pode levar alguns minutos).
3. No topo, selecione o emulador ou o celular conectado e clique em **Run ▶** (`Shift+F10`).

O app será instalado e aberto no dispositivo escolhido.

Depois de alterar o código, repita apenas:

```bash
npm run android:sync
```

e clique em **Run ▶** novamente.

### Alternativa pela linha de comando

Com o emulador aberto ou o celular conectado (confira com `adb devices`) e a variável `ANDROID_HOME` apontando para o SDK (no Windows, normalmente `%LOCALAPPDATA%\Android\Sdk`):

```bash
npm run android:sync
npx cap run android
```

Para apenas gerar o APK de depuração:

```bash
cd android
./gradlew assembleDebug        # no Windows: gradlew.bat assembleDebug
```

O arquivo fica em `android/app/build/outputs/apk/debug/app-debug.apk`. Para instalar: `adb install -r app/build/outputs/apk/debug/app-debug.apk`, ou copie o APK para o celular e instale permitindo fontes desconhecidas.

> O app também roda no navegador (`npm start`), inclusive no modo de dispositivo móvel das ferramentas do desenvolvedor (F12).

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
├── public/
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


## Licença

Este projeto está distribuído sob a licença MIT. Consulte o arquivo [LICENSE](./LICENSE).
