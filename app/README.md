# 01V96 Remote Mobile Wrapper

Este diretório contém um projeto Capacitor mínimo para empacotar a interface web existente do **01V96 Remote** em Android/iOS.

O backend Node **continua sendo iniciado pela raiz do repositório**:

```bash
cd ..
npm start
```

O app mobile não executa o servidor Node nem duplica o frontend. Ele apenas abre uma WebView apontando para o backend, que já serve `public/` via Express e Socket.IO. Por isso, a URL configurada no Capacitor precisa ser o endereço de rede acessível pelo dispositivo ou emulador.

## Antes de abrir no Android/iOS: configure o IP do backend

1. Descubra o IP da máquina que está executando o backend Node na mesma rede do dispositivo/emulador.
   - Exemplo: `192.168.0.42`.
2. Edite `capacitor.config.ts`.
3. Troque o valor de `server.url`:

```ts
server: {
  url: 'http://192.168.0.42:4000',
  cleartext: true,
},
```

> Use `http://<IP_DO_BACKEND>:4000`, substituindo `<IP_DO_BACKEND>` pelo IP real durante o desenvolvimento. Em dispositivo físico, `localhost` aponta para o próprio aparelho, não para o computador do backend.

Essa configuração preserva o comportamento same-origin esperado pelo frontend: `public/index.html` importa Socket.IO de `/socket.io/socket.io.js`, `public/modules/globals.js` usa `io()` sem URL explícita e as chamadas `fetch('/api/...')` continuam resolvendo contra o mesmo host configurado em `server.url`.


## Rede local, HTTP e produção

- O backend Node já escuta em todas as interfaces de rede (`0.0.0.0`) via `server.listen(PORT, '0.0.0.0', ...)` em `server.js`; mantenha esse comportamento para que dispositivos na LAN acessem `http://<IP_DO_BACKEND>:4000`.
- `server.cleartext: true` é intencional para permitir HTTP em rede local durante testes Android. Depois de gerar a plataforma Android, valide o projeto nativo se necessário, especialmente `android/app/src/main/AndroidManifest.xml` e a política de cleartext/network security aplicada pelo Capacitor.
- No iOS, se o app continuar apontando para HTTP local, valide as exceções de App Transport Security em `ios/App/App/Info.plist` após gerar/sincronizar a plataforma.
- Em produção, o ideal é publicar o backend por HTTPS. Se o app precisar operar apenas em rede local, documente e mantenha uma política explícita para hosts/IPs permitidos, cleartext e exceções nativas, em vez de liberar HTTP de forma ampla sem controle.

## Instalação

A partir deste diretório:

```bash
npm install
```

## Adicionar plataformas nativas

Execute em um ambiente de desenvolvimento apropriado para a plataforma desejada:

```bash
npx cap add android
npx cap add ios
```

- Android requer Android Studio/SDK para abrir, compilar e executar o projeto.
- iOS requer macOS com Xcode.

## Sincronizar mudanças de configuração

Sempre que alterar `capacitor.config.ts` ou dependências/plugins Capacitor, rode:

```bash
npx cap sync
```

Scripts equivalentes disponíveis:

```bash
npm run sync
npm run android
npm run ios
```

`npm run android` e `npm run ios` abrem os projetos nativos já adicionados. Eles não iniciam o backend; mantenha `npm start` rodando na raiz do repositório.
