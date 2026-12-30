// ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR
window.TOTEM = {
  // Vídeos tocados em sequência, em loop. Ponha os arquivos na pasta video/ e liste aqui, na ordem.
  // MP4 (H.264), na vertical 1080x1920. Para vídeo deitado, use { arquivo: "video/x.mp4", inteiro: true }.
  // "capa" (opcional): foto mostrada enquanto o vídeo não começa, de preferência o 1º quadro dele.
  videos: [
    { arquivo: "video/01-perspectivas.mp4", capa: "video/01-perspectivas.jpg" }
  ],

  // Botão de site de fora só aparece enquanto o site responde (conferido a cada 5 minutos).
  // Botões. "iframe: false" abre o site direto, sem moldura: use só se o site recusar a moldura
  // (nesse caso, quem traz de volta ao início é o app de quiosque).
  botoes: [
    { titulo: "Escolha seu apartamento", url: "/reserva-da-mata/" },
    { titulo: "Tour virtual do lazer", url: "https://www.tour3djobs.com/Tours/26-ReservaDaMataLazer/" },
    { titulo: "Tour virtual do apartamento", url: "https://www.tour3djobs.com/Tours/26-ReservaDaMataApartamento/" },
    { titulo: "O empreendimento", url: "https://www.reservadamatabarueri.com.br/" },
    { titulo: "A construtora", url: "https://www.kreng.com.br/" }
  ],

  // Depois de quantos segundos em um conteúdo a tela pergunta "Você ainda está aí?"
  segundosAtePerguntar: 180,
  // Quantos segundos a pessoa tem para responder antes de voltar ao vídeo
  segundosParaResponder: 20,

  // Senha da saída escondida (5 toques seguidos no canto inferior direito).
  // Este arquivo é público: a senha evita curiosos. O bloqueio de verdade é o PIN do app de quiosque.
  senhaSaida: "706252",

  // Texto do registro da incorporação. Preencha com a certidão em mãos, por exemplo:
  // "Incorporação registrada sob o R.__ da matrícula nº ____ do Registro de Imóveis de Barueri/SP."
  registro: ""
};
