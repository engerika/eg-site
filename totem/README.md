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
- Segurança: abrir ao ligar **ligado**; Modo Quiosque e launcher padrão **desligados** (ver
  "Risco conhecido"); filtro de URLs **desligado** (bloquearia os sites de fora).
- Tela: brilho em **5%**. Neste aparelho o brilho é **invertido**: em 100% a tela apaga.
- Avançado: REST API **desligada** (sem senha, comanda o totem pelo Wi-Fi do estande).
- Android: permissão "Sobrepor a outros apps".
- Retorno por inatividade **desligado**: a página já faz isso, perguntando antes.
- "Sempre carregar da rede" **desligado**: baixaria o vídeo de novo a cada recarga.

**3. Acesso remoto:** FreeKiosk Cloud, plano grátis (1 aparelho). Mostra se está online,
recarrega a página e muda as configurações do FreeKiosk. **Cuidado:** "Enviar ao
dispositivo" grava por cima do totem, inclusive campo em branco. Antes de enviar, conferir a
URL (aba Geral) e a aba Segurança.

## Risco conhecido: pode travar ao ligar

Em 22/12 o FreeKiosk foi ativado como Device Owner (dono do aparelho). Depois disso, o totem
passou a ficar preso na animação do Android (bolinhas coloridas) ao ligar, com o painel rodando
atrás, sem toque. A ligação com o Device Owner é provável, não provada: desligar o Modo Quiosque
e o launcher padrão não resolveu. O Device Owner **continua ativo**, por decisão da Erika.

- **Não desligar o totem** e **não usar "Reiniciar" na nuvem**.
- **Para destravar:** teclado USB no totem e segurar **Enter**. Funcionou uma vez; não foi
  testado de novo. O teclado fica no estande. Se abrir o navegador, abrir o app FreeKiosk.
- **Correção provável, não feita:** no totem, 5 toques + PIN > Avançado > Ações > Remover
  Device Owner. Apaga as configurações do FreeKiosk (refazer PIN, URL e nuvem). Só com alguém
  no local, com teclado, e com a depuração USB ligada até o teste da tomada passar.
- Com o Modo Quiosque desligado, o visitante pode sair do painel: abrir o app FreeKiosk.

## Se der problema

| Sintoma | O que fazer |
|---|---|
| Bolinhas coloridas por mais de 5 minutos | Teclado USB, segurar Enter (ver acima) |
| Tela preta depois de mexer no brilho | Brilho invertido: voltar para 5% na nuvem |
| Painel travado | "Recarregar página" na nuvem. Tirar da tomada só em último caso, com o teclado à mão |
| Tela azul "FreeKiosk / Começar a configuração" | Falta a URL: preencher na nuvem e enviar, ou no próprio totem |
| Foto da fachada parada, sem vídeo | Internet lenta ou vídeo com defeito: abrir o arquivo do vídeo no navegador |
| Offline na nuvem | Conferir o Wi-Fi do estande; trocar a senha da rede exige ir ao local |
| Voltou a tela do ETV | Conferir se os dois botões do ETV acima continuam desligados |

Publicou mudança: Redeploy no Coolify e "Recarregar página" na nuvem (ou esperar a
recarga diária).

## Trocar os vídeos

MP4 (H.264, 1080×1920) em `video/`, listado em `config.js`, com o 1º quadro em JPG como `capa`. Vídeo trocado precisa de
**nome novo** (cache de 30 dias).
