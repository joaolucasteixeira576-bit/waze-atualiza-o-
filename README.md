# Praias ES Social — protótipo

App colaborativo de praias do Espírito Santo com um toque social (estilo Tinder):
perfil completo, check-in nas praias com avaliação + foto, e lista de pessoas
online em cada praia. Roda 100% no **Expo Go**, sem backend — os dados ficam
salvos localmente no aparelho (AsyncStorage).

## Como rodar

```bash
npm install
npx expo start
```

Escaneie o QR code com o app **Expo Go** (Android) ou a câmera do iPhone.

## Estrutura do projeto

```
App.js                        # ponto de entrada: providers + navegação
src/
  theme/colors.js               # paleta azul-profundo do mar + cores de avaliação
  data/
    praias.js                     # catálogo de praias (função criarPraia() pra adicionar mais)
    opcoesAvaliacao.js             # opções fixas (água, lotação, segurança, interesses)
  utils/ratingColor.js          # sistema de cores verde→vermelho das avaliações
  context/
    AuthContext.js                # perfil do usuário (estilo Tinder), login/cadastro fake
    PraiasContext.js               # check-ins, avaliações, lista de "pessoas online"
  navigation/
    RootNavigator.js               # alterna entre Auth e área logada
    AuthStack.js                    # Login + Cadastro
    MainTabs.js                      # menu de abas: Descobrir / Perfil
    DescobrirStack.js                 # Home → Detalhe da praia → Check-in
    PerfilStack.js
  components/                    # botão, campo de texto, chips, cards, etc.
  screens/
    auth/                          # Login, Cadastro (3 etapas)
    descobrir/                      # Home (lista de praias), Detalhe da praia
    checkin/                         # Avaliação + Perguntas sim/não
    perfil/                           # Perfil completo
```

## Funcionalidades desta versão

- **Cadastro completo estilo Tinder**: nome, idade, cidade, fotos (via link/URL),
  bio e interesses (chips de múltipla seleção).
- **Login simulado**: qualquer e-mail/senha entra — é só pra testar o fluxo.
- **Lista de praias estilo TripAdvisor**: cards com foto, nota em bolinhas
  (verde → vermelho), tags de destaque, busca e filtro por região.
- **Detalhe da praia**: duas abas — *Avaliações* (com fotos e comentários da
  comunidade) e *Pessoas online* (quem está na praia agora).
- **Check-in em 2 etapas**:
  1. Avaliação da praia (água / lotação / segurança) + foto opcional. Adicionar
     foto avisa o usuário que ele sobe pro topo da lista de pessoas online.
  2. Perguntas sim/não: se está afim de socializar, se pode se aproximar, e se
     quer aparecer online nessa praia.
- **Sistema de cores verde-vermelho** em todas as avaliações (água, lotação,
  segurança e nota geral da praia).
- **Mapa interativo de verdade** (aba "Mapa", com Leaflet + OpenStreetMap):
  zoom e arrastar como no Google Maps, sem precisar de chave de API paga.
  Mostra todas as praias oficiais (pino coral) e os pontos criados pela
  comunidade (pino verde) com coordenadas reais. Toque em "+ Marcar novo
  ponto", depois toque no local exato do mapa pra abrir o formulário e
  cadastrar um ponto novo (nome, cidade, foto opcional e categorias). O ponto
  criado aparece na hora pra todo mundo, com sua própria página de detalhe,
  avaliações e check-in — igual as praias oficiais.
- **Visual em degradê azul-profundo** (fundo do mar) com fotos de praia de
  fundo no login, cadastro e banner da Home, sempre com overlay escuro pra
  manter o texto legível.

## Como adicionar mais praias

Abra `src/data/praias.js`. No topo do arquivo tem um comentário explicando o
formato — é só copiar uma chamada de `criarPraia({...})` e colar mais uma
logo abaixo do comentário `// 👇 ADICIONE NOVAS PRAIAS AQUI`, preenchendo
nome, cidade, região, link da foto, latitude/longitude e as tags da sua lista.

## Sobre o clima (Open-Meteo)

Cada praia mostra a **previsão do tempo real**, usando a API gratuita
[Open-Meteo](https://open-meteo.com) (não precisa de chave/cadastro) com a
latitude/longitude já salva em cada ponto:

- **Card da lista** (`WeatherBadge.js`): emoji do clima + temperatura do ar
- **Página de detalhe** (`WeatherPanel.js`): clima atual, temperatura
  **aproximada** da água (via API de clima marinho) e previsão dos próximos
  3 dias
- `src/utils/weatherApi.js` traduz os códigos de clima (padrão WMO) da API
  em emoji + texto em português
- `src/context/WeatherContext.js` guarda em cache por 30 minutos, pra não
  buscar de novo toda vez que a tela é aberta

**Nota:** a temperatura da água é uma estimativa (nem todo ponto da costa
tem cobertura no modelo marinho da Open-Meteo) — quando não disponível,
aparece "—" em vez de travar o resto do clima.

## Sobre o mapa (Leaflet + OpenStreetMap)

O mapa é implementado em dois arquivos, pra funcionar em todas as plataformas:

- **`src/screens/mapa/MapaScreen.js`** — versão nativa (iOS/Android), usa
  `react-native-webview` pra exibir o mapa dentro de um WebView.
- **`src/screens/mapa/MapaScreen.web.js`** — versão Web, usa um `<iframe>`
  comum (o `react-native-webview` não funciona em navegador). O Expo escolhe
  automaticamente o arquivo certo pra cada plataforma, graças ao sufixo
  `.web.js` — nenhum outro arquivo do projeto precisa saber disso.
- **`src/screens/mapa/mapaHtml.js`** — gera o HTML do mapa (Leaflet +
  tiles do OpenStreetMap), compartilhado pelos dois arquivos acima.

Não precisa de nenhuma chave de API nem configuração extra — o OpenStreetMap
é gratuito e não exige cadastro.

## O que é simulado (protótipo, sem backend)

- Login/cadastro não valida credenciais de verdade.
- "Pessoas online" considera check-ins feitos nas últimas 6 horas.
- Fotos (de praia e de perfil) são sempre por link/URL — não há upload de
  arquivo real nem câmera integrada nesta versão.
- Tudo fica salvo só no aparelho local (AsyncStorage), sem sincronizar entre
  usuários diferentes.
