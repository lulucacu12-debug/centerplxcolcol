# Usamos la imagen oficial de PHP con Apache
FROM php:8.2-apache

# Habilitar el módulo de reescritura de Apache (mod_rewrite) y .htaccess
RUN a2enmod rewrite && echo "DirectoryIndex index.php index.html" >> /etc/apache2/apache2.conf && \
    sed -i '/<Directory \/var\/www\/>/,/<\/Directory>/ s/AllowOverride None/AllowOverride All/' /etc/apache2/apache2.conf

# Render asigna el puerto en la variable PORT (por defecto 10000)
# Configuramos Apache para escuchar en ese puerto
ENV PORT=10000
RUN sed -i "s/Listen 80/Listen \${PORT}/g" /etc/apache2/ports.conf && \
    sed -i "s/:80/:\${PORT}/g" /etc/apache2/sites-available/000-default.conf

# Copiar todos los archivos de tu proyecto al directorio web de Apache
COPY . /var/www/html/

# Ajustar los permisos para que Apache funcione correctamente
RUN chown -R www-data:www-data /var/www/html

# Exponer el puerto dinámico de Render
EXPOSE $PORT

# Apache corre en primer plano
CMD ["apache2-foreground"]
