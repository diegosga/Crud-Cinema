#!/bin/sh
set -e

envsubst '${FRONTEND_PORT} ${BACKEND_PORT}' < /etc/nginx/nginx.template.conf > /etc/nginx/nginx.conf

# debug opcional:
echo "======== nginx.conf gerado ========"
cat /etc/nginx/nginx.conf
echo "==================================="

nginx -g 'daemon off;'
