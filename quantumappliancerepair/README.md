# Quantum Appliance Repair — Static Website Project

Production-ready static HTML5, CSS3, and Vanilla JavaScript website for **Quantum Appliance Repair** (`https://quantumappliancerepair.homes`), serving Los Angeles, California.

## Business Reference
- **Business Name:** Quantum Appliance Repair
- **Domain:** https://quantumappliancerepair.homes
- **Phone:** (833) 654-1906 (`tel:+18336541906`)
- **Location:** Los Angeles, California, USA
- **Google Maps Listing:** https://maps.app.goo.gl/KzBZ1Rfhn3D9uTad8
- **Coordinates:** 34.0465294, -118.4443917

## Project Structure
- **46 indexable physical HTML pages** (`index.html`, 10 core pages, 15 appliance service pages, and 19 Los Angeles neighborhood pages under `/areas/`), plus `404.html`.
- **Shared Stylesheet:** `/assets/css/style.css`
- **Shared Script:** `/assets/js/main.js` (dropdown navigation, mobile drawer, FAQ accordion, client-side form validation)
- **Local Image Assets:** `/assets/images/*/*.jpg` (all imagery stored locally; zero external image URLs)
- **Favicons:** `/assets/favicon/favicon.svg` and `/assets/favicon/favicon.ico`
- **SEO & Apache Config:** `sitemap.xml`, `robots.txt`, and `.htaccess`

## Deploying to Hostinger (`public_html`)
1. Download and extract `quantumappliancerepair-complete.zip`.
2. Open the extracted `quantumappliancerepair/` folder so you see `index.html`, `.htaccess`, `sitemap.xml`, `robots.txt`, `assets/`, etc.
3. Log in to **Hostinger hPanel -> Files -> File Manager -> `public_html`**.
4. Upload the **contents** of `quantumappliancerepair/` directly into `public_html/` (ensure `.htaccess` is included — enable "Show Hidden Files" if needed).
5. Verify SSL/HTTPS is enabled in Hostinger hPanel.
6. Test clean URLs in your browser:
   - `https://quantumappliancerepair.homes/`
   - `https://quantumappliancerepair.homes/refrigerator-repair/`
   - `https://quantumappliancerepair.homes/areas/westwood-los-angeles-ca/`
   - `https://quantumappliancerepair.homes/sitemap.xml`

## Local Testing (HTTP Server)
Open a terminal inside `quantumappliancerepair/` and run:
```bash
python3 -m http.server 8080
```
Then visit `http://localhost:8080/`.
