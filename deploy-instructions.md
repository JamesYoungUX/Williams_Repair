# Williams Repair Website - Apache Deployment Instructions

## Prerequisites
- Apache web server installed and running
- mod_rewrite enabled
- mod_headers enabled

## Deployment Steps

### 1. Build the Static Files
```bash
npm run build
```
This creates the `out/` directory with all static files.

### 2. Upload Files to Server
Copy the entire contents of the `out/` directory to your Apache document root:
```bash
# Example for Ubuntu/Debian
sudo cp -r out/* /var/www/html/williamsrepair/

# Example for CentOS/RHEL
sudo cp -r out/* /var/www/html/williamsrepair/
```

### 3. Set Permissions
```bash
sudo chown -R www-data:www-data /var/www/html/williamsrepair/
sudo chmod -R 755 /var/www/html/williamsrepair/
```

### 4. Configure Apache
Copy the `apache-config.conf` file to your Apache configuration:
```bash
# Ubuntu/Debian
sudo cp apache-config.conf /etc/apache2/sites-available/williamsrepair.conf
sudo a2ensite williamsrepair
sudo systemctl reload apache2

# CentOS/RHEL
sudo cp apache-config.conf /etc/httpd/conf.d/williamsrepair.conf
sudo systemctl reload httpd
```

### 5. Enable Required Apache Modules
```bash
# Ubuntu/Debian
sudo a2enmod rewrite
sudo a2enmod headers
sudo systemctl reload apache2

# CentOS/RHEL
# Edit /etc/httpd/conf/httpd.conf and ensure these lines are uncommented:
# LoadModule rewrite_module modules/mod_rewrite.so
# LoadModule headers_module modules/mod_headers.so
sudo systemctl reload httpd
```

### 6. Test the Deployment
Visit your domain in a web browser to ensure everything is working correctly.

## File Structure
After deployment, your Apache document root should contain:
```
/var/www/html/williamsrepair/
├── index.html
├── about/
├── book/
├── checkout/
├── coming-soon/
├── contact/
├── courses/
├── images/
└── _next/
```

## Troubleshooting

### 404 Errors on Direct Page Access
- Ensure mod_rewrite is enabled
- Check that .htaccess rules are working
- Verify file permissions

### Static Assets Not Loading
- Check file permissions on static assets
- Verify paths in the HTML files
- Check Apache error logs

### Performance Issues
- Enable Apache compression
- Consider using a CDN for static assets
- Monitor server resources

## Security Notes
- The configuration includes security headers
- Static assets are cached for performance
- Consider adding SSL/TLS for production use 