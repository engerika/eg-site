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
  é público; o bloqueio de verdade é o PIN do app de quiosque.

## No totem (instalado em 22/12/2026, Android 11)

**1. ETV** (app de fábrica): continua instalado, mas parado. O guardião dele,
que confere a cada 60 segundos, trazia o ETV de volta por cima da página. Em Configurações de funções > Processo de
daemon ficaram **desligados**: 守护状态 (guardião) e 开机启动 (abrir ao ligar). O resto está
como veio. Não desinstalar nem restaurar o totem de fábrica.

**2. FreeKiosk 2.2.0** (gratuito, código aberto, `RushB-fr/freekiosk`), instalado pelo APK:
- Geral: URL `https://egenharia.com.br/totem/`, PIN próprio (o de fábrica é público:
  nunca deixar), recarregar em caso de erro.
- Segurança: modo bloqueio, abrir ao ligar, FreeKiosk como tela inicial (launcher padrão),
  filtro de URLs **desligado** (bloquearia os sites de fora).
- Android: permissão "Sobrepor a outros apps".
- Retorno por inatividade **desligado**: a página já faz isso, perguntando antes.
- "Sempre carregar da rede" **desligado**: baixaria o vídeo de novo a cada recarga.

**3. Acesso remoto:** FreeKiosk Cloud, plano grátis (1 aparelho). Mostra se está online,
recarrega a página e muda as configurações do FreeKiosk. **Cuidado:** "Enviar ao
dispositivo" grava por cima do totem, inclusive campo em branco. Antes de enviar, conferir a
URL (aba Geral) e a aba Segurança.

## Se der problema

| Sintoma | O que fazer |
|---|---|
| Tela travada | Tirar da tomada, esperar 10 segundos, ligar; volta sozinho |
| Tela azul "FreeKiosk / Começar a configuração" | Falta a URL: preencher na nuvem e enviar, ou no próprio totem |
| Foto da fachada parada, sem vídeo | Internet lenta ou vídeo com defeito: abrir o arquivo do vídeo no navegador |
| Offline na nuvem | Conferir o Wi-Fi do estande; trocar a senha da rede exige ir ao local |
| Voltou a tela do ETV | Conferir se os dois botões do ETV acima continuam desligados |

Publicou mudança: Redeploy no Coolify e "Recarregar página" na nuvem (ou esperar a
recarga diária).

## Trocar os vídeos

MP4 (H.264, 1080×1920) em `video/`, listado em `config.js`, com o 1º quadro em JPG como `capa`. Vídeo trocado precisa de
**nome novo** (cache de 30 dias).
