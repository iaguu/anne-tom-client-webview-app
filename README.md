Anne & Tom

`Anne & Tom` é uma aplicação Expo que encapsula `https://annetom.com/` dentro de um WebView nativo, com carregamento estilizado e suporte ao botão voltar em Android.

## Como iniciar

1. Instale dependências:

   ```bash
   npm install
   ```

2. Execute o app:

   ```bash
   npx expo start
   ```

   Use as opções exibidas para abrir a aplicação em um dispositivo Android, iOS ou web.

## Atualizações em breve

- A tela de carregamento já mostra o nome "Anne & Tom" e mantém o ícone personalizado.
- O comando `npm run web` agora abre uma mensagem amigável no navegador, porque `react-native-webview` não funciona lá.

## Contribuições

- Leia a [documentação da Expo](https://docs.expo.dev/) para detalhes mais profundos.
- Use `npm run lint` para verificar o estilo do código antes de enviar mudanças.
