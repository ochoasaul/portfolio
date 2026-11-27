# Portafolio — Juan Saúl Ochoa Cardozo

Landing page personal estática, bilingüe (ES/EN), minimalista y oscura, lista para desplegar en **GitHub Pages**.

## Estructura

```text
.
├── index.html
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   └── img/
│       ├── profile.jpg        # (agregar) tu foto de perfil
│       ├── sistemlab-80.png   # evidencia visual de SistemLab
│       └── sistemlab-3000.png
└── README.md
```

## Personalización rápida

1. **Foto**: agrega tu imagen en `assets/img/profile.jpg` y reemplaza el bloque `.photo-placeholder` en `index.html` por:
   ```html
   <div class="photo-placeholder">
     <img src="assets/img/profile.jpg" alt="Juan Saúl Ochoa Cardozo">
   </div>
   ```
2. **Enlaces**: en la sección `#contact` de `index.html`, reemplaza los `href="#"` de GitHub y LinkedIn por tus URLs reales.
3. **CV/Contenido**: edita los textos directamente en `index.html`. Las traducciones EN están en `assets/js/main.js` dentro del objeto `translations.en`.

## Despliegue en GitHub Pages

1. Crea un repositorio y sube el contenido de esta carpeta.
2. En GitHub: **Settings → Pages → Build and deployment**.
3. Source: **Deploy from a branch**.
4. Branch: `main` (o la que uses) / carpeta `/ (root)`.
5. Guarda y espera la publicación.

## Nota

Algunos proyectos laborales se muestran con evidencias visuales porque el código fuente es privado por contrato laboral. No se incluye código propietario de terceros.