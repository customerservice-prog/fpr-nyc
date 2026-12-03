FROM nginx:stable-alpine
COPY opening/nginx.conf /etc/nginx/nyc.template
COPY opening/index.html /site/index.html
COPY app/nyc-opening/opening.module.css /site/opening.css
COPY public/brand/friendly-party-rental-nyc-logo-v8.png /site/brand/
COPY public/images/sc-event-reception.jpg /site/images/
RUN sed 's/PORT_HERE/8080/g' /etc/nginx/nyc.template >/tmp/site.conf && nginx -t -c /tmp/site.conf
ENTRYPOINT []
CMD ["sh","-c","sed \"s/PORT_HERE/${PORT:-8080}/g\" /etc/nginx/nyc.template >/tmp/site.conf && exec nginx -c /tmp/site.conf -g 'daemon off;'"]