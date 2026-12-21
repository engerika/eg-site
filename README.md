# EG Engenharia e Construção — site institucional

Site estático de `egenharia.com.br`, servido pela VPS própria (Coolify + nginx).
Até 11/2026 era publicado pelo GitHub Pages, que nunca emitiu o HTTPS do domínio. Substitui o
tema WordPress [`eg-tema-erika-barros`](https://github.com/engerika/eg-tema-erika-barros),
que rodava na VPS: sem servidor, sem banco e sem assinatura. O visual segue
o brief cinematográfico da marca (`projetodesign/brief-landing-cinematografica.md`).

## Arquivos

- `index.html` — a página inteira. O conteúdo editável está marcado com
  `<!-- EDITAR -->`: números do hero, texto do "Sobre", etapas, links da Área
  do Cliente, parcerias.
- `style.css` — visual, com os tokens de `projetodesign/tokens.css` (Preset A).
- `site.js` — abertura, menu, revelação no scroll e vídeo do hero. Sem dependências.
- `assets/img/`, `assets/video/` — fotos e vídeo (lista abaixo).
- `assets/marca/` — símbolo e logotipo oficiais.
- `simuladores/` — Obra (CUB/m²), Projeto (R$/m² por disciplina) e Materiais. JS puro,
  tudo roda no navegador e nada é enviado; o contato sai por e-mail (`mailto:`). Os números
  ficam no topo do `<script>` de cada página: CUB do Sinduscon-SP (sem desoneração, mês em
  `REFERENCIA`), acréscimos da obra, R$/m² de projeto e fator de reforma. Atualizar o CUB =
  trocar os valores e o mês.
- `totem/` — painel do totem de toque do estande da Reserva da Mata ([`totem/README.md`](totem/README.md)).
- `Dockerfile`, `deploy/nginx.conf`, `deploy/cabecalhos.conf` — como o Coolify monta e serve o site
  (nginx; o HTTPS é do Traefik do Coolify). `www` redireciona para o domínio principal.

## Imagens e vídeo

Enquanto um arquivo não existe, o lugar dele mostra um degradê da marca.
Basta salvar com o nome certo; não precisa mexer no código.

| Arquivo | Onde aparece | Formato |
|---|---|---|
| `assets/img/hero.jpg` | fundo do topo | horizontal, ≥ 2400 px de largura |
| `assets/video/hero.mp4` | por cima do fundo, em loop | sem som, 10–20 s, até ~6 MB |
| `assets/img/bim.jpg` | cartão grande "Projeto BIM 3D" | horizontal; o objeto no terço de baixo |
| `assets/img/servico-reforma.jpg`, `-projeto`, `-obra`, `-credito` | cartões de Serviços | horizontal; some para a esquerda |
| `assets/img/etapa-01.jpg` … `etapa-04.jpg` | Como trabalhamos | horizontal; o pé some no branco |
| `assets/img/modelo.jpg` | bloco "Projeto 3D", com cartões de vidro | horizontal, ≥ 2000 px |
| `assets/img/acompanhamento-fotos.jpg` | slide "Fotos" da Área do Cliente | 16:9 |
| `assets/img/sobre.jpg` | bloco Sobre | vertical 4:5 |
| `assets/img/contato.jpg` | fundo do contato, preso ao pé | horizontal |

JPG até ~400 KB cada (imagem não é recomprimida no servidor). O vídeo não carrega para
quem pediu menos movimento ou economia de dados no aparelho.

## Publicar uma alteração

Editar, fazer commit e push no `main`. No Coolify, o recurso do site
reconstrói a imagem: sozinho, se o deploy automático (webhook) estiver
ligado; senão, botão **Redeploy**. Leva cerca de um minuto.

## Ver antes de publicar

```bash
python3 -m http.server 8000
```

e abrir `http://localhost:8000`. Para ver exatamente como o servidor serve:

```bash
docker build -t eg-site . && docker run --rm -p 8000:80 eg-site
```
