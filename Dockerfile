# Site institucional da EG servido pelo Coolify (VPS própria), sem GitHub Pages.
# Imagem pequena (nginx), só arquivos estáticos; o HTTPS é do Traefik do Coolify.
FROM nginx:1.27-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY deploy/cabecalhos.conf /etc/nginx/cabecalhos.conf
COPY index.html style.css site.js /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/
COPY reserva-da-mata/ /usr/share/nginx/html/reserva-da-mata/
COPY totem/ /usr/share/nginx/html/totem/
COPY simuladores/ /usr/share/nginx/html/simuladores/
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
