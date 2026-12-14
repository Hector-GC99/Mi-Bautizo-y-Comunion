# Invitación — Primera comunión y bautizo

Sitio web estático basado en la vista previa aprobada. No requiere servidor, paquetes, base de datos ni compilación.

## Vista local

Extrae el ZIP y abre `index.html` en tu navegador. Las fotografías, los estilos y la cuenta regresiva funcionan localmente; el enlace de Google Maps requiere conexión a internet.

## Publicar con GitHub Pages

1. Crea un repositorio público en GitHub, por ejemplo `invitacion-comunion`.
2. Extrae el ZIP. Sube **el contenido extraído** a la raíz del repositorio (no el ZIP ni una carpeta contenedora). Conserva la estructura `assets/` y el archivo `.nojekyll`.
3. En el repositorio abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Selecciona la rama `main` (o la rama que contiene los archivos), carpeta `/ (root)` y pulsa **Save**.
6. Cuando el despliegue termine, GitHub Pages mostrará la URL de tu sitio. En un repositorio de proyecto suele ser `https://TU-USUARIO.github.io/invitacion-comunion/`.

## Editar la invitación

- `index.html`: nombres, textos, fecha visible y enlace de ubicación.
- `assets/css/styles.css`: colores, decoración y diseño adaptable.
- `assets/js/main.js`: cuenta regresiva. Fecha configurada: 26 de diciembre de 2026, 2:00 p. m. (UTC−06:00).
- `assets/img/`: cuatro fotografías originales y decoración floral.

Si modificas la fecha, actualízala tanto en `index.html` como en `assets/js/main.js`.

## Privacidad

El sitio incluye nombres y fotografías personales y un enlace de ubicación. Confirma el consentimiento de las familias antes de publicar. GitHub Pages público no restringe el acceso a invitados. La etiqueta `noindex,nofollow` solicita a los buscadores no indexar el sitio, pero no lo hace privado. No se incluye el PDF original.

## Vista previa al compartir (WhatsApp y redes)

Se incluye `assets/img/portada-compartir.jpg`, JPEG de 1200 × 630 píxeles, y metadatos Open Graph en `index.html`.

**Antes de publicar o actualizar**, abre `index.html` y sustituye todas las apariciones de `https://TU-USUARIO.github.io/TU-REPOSITORIO/` por la URL real de tu GitHub Pages, incluyendo la diagonal final. Por ejemplo: `https://miusuario.github.io/invitacion-comunion/`. No cambies el sufijo `assets/img/portada-compartir.jpg`.

Sube `index.html` y la imagen en su carpeta correspondiente (o todo el ZIP extraído). Después del despliegue, comprueba que la URL pública de la imagen abre directamente y pega el enlace de la invitación en un chat de WhatsApp para comprobar la vista previa antes de enviarlo. La presentación y la caché dependen de cada aplicación. No se puede verificar una vista previa real sin la URL publicada.
