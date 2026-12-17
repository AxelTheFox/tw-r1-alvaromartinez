# Pulse Watch Pro

## Descripción
He realizado una ficha de producto tecnológico para una tienda online ficticia, utilizando React y Tailwind CSS 4. El objetivo es mostrar la información de un reloj inteligente, sus imágenes, características técnicas y opiniones de clientes.

## Tecnologías
- React
- JavaScript
- HTML5
- Tailwind CSS 4
- Vite

## Componentes
El proyecto está estructurado en varios componentes:

- Header
- Gallery
- ProductInfo
- Specs
- Reviews

Las imágenes de la galería, las especificaciones técnicas y las opiniones se muestran haciendo uso de arrays y el método `map()`. Además, se utiliza el hook `useState` para gestionar la imagen y el tamaño seleccionados.

## Diseño responsive
La web se adapta a móviles, tablets y ordenadores mediante las clases responsive de Tailwind CSS, utilizando Flexbox y Grid con diferentes puntos de ruptura.

La galería y la información del producto se muestran en una columna en móviles y en dos columnas en pantallas grandes. Las opiniones se distribuyen en una, dos o tres columnas según el tamaño de la pantalla.

## Funcionalidades
- Barra de navegación con el logotipo y enlaces a las diferentes secciones.
- Menú hamburguesa para dispositivos móviles.
- Galería de imágenes con miniaturas interactivas.
- Información del producto con nombre, precio, valoración y descripción.
- Selector de tamaño del reloj.
- Apartado con las características técnicas.
- Tarjetas con las opiniones y valoraciones de tres clientes.
- Efectos hover y estados focus en los elementos interactivos.
- Diseño adaptable a móviles, tablets y ordenadores.

## Instalación
Antes de clonar y ejecutar el proyecto es necesario tener Git y Node.js instalados en el equipo.

Para ejecutar el proyecto hay que realizar estos pasos en una terminal:

```bash
git clone URL_DEL_REPOSITORIO
cd tw-r1-alvaromartinez
npm install
npm run dev
```
Una vez iniciado el servidor, abrir `http://localhost:5173/` en el navegador.
