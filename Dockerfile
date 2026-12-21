# Kantor 3D Universal by MasJavas — image statis ringan (nginx alpine)
FROM nginx:alpine
COPY index.html /usr/share/nginx/html/
COPY js /usr/share/nginx/html/js
COPY vendor /usr/share/nginx/html/vendor
COPY examples /usr/share/nginx/html/examples
COPY docs /usr/share/nginx/html/docs
EXPOSE 80
