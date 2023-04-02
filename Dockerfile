FROM nginx:1.23.4

COPY build/dirhtml /usr/share/nginx/html
