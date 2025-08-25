PRD: Ghostbusters AR - Edição para Gemini CLI
1. Visão Geral

Nome do Projeto: Ghostbusters AR

Conceito: Um jogo de Realidade Aumentada (Web AR) multiplayer e baseado em geolocalização, com a temática do filme Ghostbusters (1984). Os jogadores usam a câmera de seus celulares para caçar, capturar e conter fantasmas em locais do mundo real, como parques e praças.

Público-Alvo: Fãs de Ghostbusters, jogadores casuais de mobile, entusiastas de AR e grupos de amigos que procuram uma atividade ao ar livre.

Objetivos Principais:

Criar uma experiência de AR imersiva e divertida em navegadores mobile (foco em Android).

Incentivar a exploração de espaços públicos e a interação social.

Construir um projeto 100% open-source, demonstrando o potencial da Web AR.

2. Pilha de Tecnologia (Tech Stack)

Frameworks de Frontend:

A-Frame (v1.5.0): Para a criação da cena 3D principal, manipulação de objetos e lógica de câmera.

Mind AR (v1.2.5): Para o rastreamento de imagem (Image Tracking) do QR Code da "Unidade de Contenção".

Linguagens: HTML5, CSS3, JavaScript (ES6+).

APIs do Navegador:

Geolocation API: Para obter as coordenadas GPS do jogador em tempo real.

Device Orientation API: Para detectar a direção para a qual o celular está apontando (bússola).

getUserMedia / WebRTC: Para acessar o feed da câmera do dispositivo.

Backend as a Service (BaaS):

Google Firebase:

Authentication: Para login de usuários via conta Google.

Firestore: Banco de dados NoSQL para armazenar dados de jogadores (pontuação, inventário) e estado do jogo (localização de fantasmas fortes).

Hosting: Para hospedar a aplicação web.

Ferramentas de Otimização (Workflow):

glTF-Transform: Para compressão Draco e otimização de modelos 3D (.glb).

TinyPNG: Para compressão de assets de imagem (texturas, ícones de UI).

3. Requisitos Funcionais (User Stories)

Agrupados por módulos para facilitar o desenvolvimento iterativo.

Módulo 1: Onboarding e Configuração

US-1.1 (Login): Como um novo jogador, eu quero fazer login com minha conta Google para que meu progresso seja salvo de forma segura.

US-1.2 (Seleção de Local): Como jogador, eu quero ver uma lista de locais de jogo disponíveis (ex: "Parque Ibirapuera") e escolher um para iniciar a partida.

US-1.3 (Carregamento): Como jogador, eu quero ver uma barra de carregamento enquanto o jogo pré-carrega todos os assets (modelos 3D, sons, texturas) para garantir uma experiência fluida.

US-1.4 (Permissões): Como jogador, ao iniciar o jogo, eu quero ser solicitado a conceder as permissões necessárias (câmera, localização, movimento) para que o jogo funcione corretamente.

Módulo 2: Gameplay Principal (Single-Player)

US-2.1 (Visão AR): Como jogador, eu quero ver o mundo real através da minha câmera, com a interface do jogo sobreposta.

US-2.2 (UI Principal): Como jogador, eu quero ver a arma de prótons na parte inferior da tela, um botão de configurações/logo no canto superior esquerdo e um botão de inventário (Ghost Trap) no canto superior direito.

US-2.3 (Caça): Como jogador, eu quero que fantasmas apareçam em locais aleatórios dentro da área de jogo definida, para que eu possa explorá-la para encontrá-los.

US-2.4 (Captura): Como jogador, eu quero poder mirar no fantasma (centro da tela) e segurar o botão de disparo para atirar um feixe de prótons. Se eu mantiver a mira por 5 segundos, o fantasma deve ser capturado e adicionado ao meu inventário.

US-2.5 (Inventário Cheio): Como jogador, eu quero ser notificado quando meu inventário (capacidade: 5 fantasmas) estiver cheio, e que a arma de prótons seja substituída pelo P.K.E. Meter para me guiar.

US-2.6 (Fora da Área): Como jogador, se eu sair do raio de jogo delimitado, eu quero que a arma de prótons desapareça e o P.K.E. Meter apareça, me mostrando a direção e a distância para voltar à área de jogo.

Módulo 3: Depósito e Progressão

US-3.1 (Guia para Contenção): Com o inventário cheio, eu quero que o P.K.E. Meter me mostre a direção e a distância até a "Unidade de Contenção" (local do QR Code).

US-3.2 (Depósito): Como jogador, eu quero escanear o QR Code da Unidade de Contenção para abrir uma interface, depositar todos os fantasmas capturados e esvaziar meu inventário.

US-3.3 (Pontuação): Como jogador, após depositar os fantasmas, eu quero que minha pontuação seja atualizada e salva no ranking geral.

US-3.4 (Easter Eggs): Como jogador, após depositar um total de 5 fantasmas, eu quero que o modelo 3D do Ecto-1 apareça em um local fixo na área de jogo como uma recompensa visual.

Módulo 4: Funcionalidades Multiplayer e Sociais

US-4.1 (Ranking): Como jogador, eu quero acessar um site ou uma tela no jogo que mostre um ranking com os jogadores que mais capturaram fantasmas.

US-4.2 (Captura Cooperativa): Como jogador, eu quero encontrar "fantasmas fortes" que só podem ser capturados se dois jogadores mirarem e atirarem nele simultaneamente por 5 segundos. Ambos devem receber o fantasma e os pontos.

US-4.3 (Modo Foto): Como jogador, eu quero um botão na interface para tirar uma foto da cena (mundo real + elementos de AR) para compartilhar nas redes sociais.

Módulo 5: Modo Offline

US-5.1 (Jogo Contínuo): Como jogador, se minha conexão com a internet cair após o carregamento inicial, eu quero poder continuar caçando e capturando fantasmas.

US-5.2 (Sincronização): Como jogador, eu quero que os fantasmas capturados enquanto eu estava offline sejam salvos localmente (no dispositivo) e enviados para o servidor assim que a conexão for restabelecida.

4. Estrutura de Dados (Firestore)

Coleção users:

Documento ID: firebase_auth_uid

Campos:

displayName (String)

email (String)

photoURL (String)

totalPoints (Number)

ghostsCaptured (Map/Object)

Coleção game_locations:

Documento ID: location_slug (ex: "parque-ibirapuera")

Campos:

name (String)

center (GeoPoint)

radius (Number, em metros)

containmentUnitTarget (String, nome do arquivo .mind)

ecto1_location (GeoPoint)

5. Fluxo do Usuário (Simplificado)

Acessa o site -> Tela de Login (Google Auth).

Login com sucesso -> Tela de Seleção de Local de Jogo.

Escolhe o local -> Tela de Carregamento.

Carregamento completo -> Solicitação de Permissões (Câmera, GPS).

Permissões concedidas -> Jogo Inicia (Visão AR).

Jogador explora a área de jogo.

Encontra um fantasma -> Mira e segura o botão de disparo por 5s -> Fantasma capturado.

Inventário chega a 5 -> Arma some, P.K.E. Meter aparece e guia para a Unidade de Contenção.

Jogador encontra o QR Code -> Escaneia com a câmera.

Sucesso -> Fantasmas são depositados, pontos são sincronizados com o Firebase, inventário é esvaziado.

Jogador volta a caçar.