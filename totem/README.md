# Totem do estande — Reserva da Mata Barueri

Painel de toque em `https://egenharia.com.br/totem/`: vídeo vertical em loop e botões
para os conteúdos. Só `config.js` precisa ser editado (vídeos, botões, tempos, senha e
texto do registro da incorporação).

Precisa ficar neste domínio: o servidor recusa abrir `/reserva-da-mata/` dentro de
página de outro endereço (`X-Frame-Options: SAMEORIGIN`).

## Comportamento

- Conteúdo abre em moldura, sem abas novas. Após 3 minutos pergunta "Você ainda está
  aí?" e, sem resposta em 20 segundos, volta ao vídeo.
- Botão de site de fora só aparece enquanto o site responde (conferido a cada 5 min).
  Isso não detecta site que responde com erro ou recusa a moldura: testar botão novo.
- O vídeo começa enquanto baixa, com uma foto (`capa`) até o primeiro quadro. Depois de
  baixado inteiro, continua tocando se a internet cair.
- A página se recarrega uma vez por dia, parada, para pegar o que foi publicado.
- Saída da equipe: 5 toques no canto inferior direito e a senha de `config.js`. O arquivo
  é público; o bloqueio de verdade é o PIN do Fully Kiosk.

## No totem

**1. Parar o ETV** (app de fábrica, provável causa de a tela azul voltar; a confirmar)
1. Abrir o menu do ETV: botão direito de um mouse USB, ou a tecla voltar do controle.
2. Configurações > configurações de função > processo guardião (功能设置 > 守护进程).
3. Desligar o guardião e a inicialização automática (开机启动).
4. Em configurações gerais, apagar horário de liga/desliga, se houver.
5. Teste: Chrome aberto por 30 minutos sem a tela azul voltar.

**2. Fully Kiosk Browser**
1. Instalar pela Play Store do totem. Start URL: `https://egenharia.com.br/totem/`.
2. Ligar: reprodução automática de vídeos, manter a tela ligada, Launch on Boot e
   recarregar em caso de erro.
3. Ligar o Kiosk Mode, definir um PIN e aceitar o Fully como tela inicial. Anotar o PIN.
4. Teste: tirar da tomada e ligar; tem de voltar sozinho para o vídeo.

## Trocar os vídeos

MP4 (H.264, 1080×1920) em `video/`, listado em `config.js`. Vídeo trocado precisa de
**nome novo** (cache de 30 dias).
