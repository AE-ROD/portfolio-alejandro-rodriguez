FROM nginx:alpine

# Copiar archivos del portfolio al directorio de nginx
COPY index.html /usr/share/nginx/html/index.html
COPY css/       /usr/share/nginx/html/css/
COPY js/        /usr/share/nginx/html/js/

# Configuración de nginx para SPA / sitio estático
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 8080
