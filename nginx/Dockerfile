FROM nginx:1.27-alpine

RUN apk add --no-cache openssl \
    && mkdir -p /etc/nginx/ssl \
    && openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
       -keyout /etc/nginx/ssl/key.pem \
       -out /etc/nginx/ssl/cert.pem \
       -subj "/C=FR/L=Paris/O=42/CN=localhost"

COPY conf/default.conf /etc/nginx/conf.d/default.conf
COPY html/ /usr/share/nginx/html/

RUN chmod -R a+rX /usr/share/nginx/html
