---
title: "Una web con animaciones que no va a tirones: lo que hemos corregido en la nuestra"
seoTitle: "Cómo hacer una web con animaciones que va fluida"
slug: "web-con-animaciones-que-va-fluida"
description: "Nuestra propia web se atascaba en la página de proyectos. Contamos qué la frenaba, cómo lo encontramos y qué puedes revisar en la tuya, sin tecnicismos."
date: "2026-12-31"
tags: ["Páginas web", "Rendimiento", "Diseño"]
readingTime: "4 min"
image: "/img/blog/animaciones-web.webp"
---

Estrenamos web con agua, una cápsula de cristal y tarjetas que se deforman al moverlas. Quedaba muy bien. También iba a tirones, sobre todo al entrar en [Proyectos](/proyectos).

Así que hicimos con nuestra web lo mismo que haríamos con la de un cliente: buscar qué la frenaba, en lugar de quitar cosas a ciegas. Esto es lo que encontramos.

## Fluido quiere decir 16 milisegundos

Para que un movimiento se vea suave, el navegador tiene que dibujar unas 60 imágenes por segundo. Eso deja unos 16 milisegundos para cada una. Si un efecto tarda más, se salta imágenes, y eso es exactamente lo que notas como tirón.

El problema casi nunca es «tener animaciones». Es animar cosas que obligan a repintar mucha pantalla cada vez.

## Lo que frenaba la nuestra

**Un efecto líquido que nadie veía.** Las tarjetas de proyectos pasaban por un filtro de distorsión. El filtro estaba activo siempre, también con todo quieto, y una de las tarjetas es un vídeo: había que deformarlo entero, imagen a imagen. Lo hemos quitado, y el movimiento de las tarjetas se entiende igual.

**Animaciones que nunca descansaban.** La galería se recalculaba sin parar aunque no la tocaras. Ahora se dibuja solo mientras algo se mueve.

**Vídeos y carruseles fuera de la pantalla.** Seguían funcionando sin que nadie los mirase. Ahora se paran al salir de la vista y vuelven al entrar.

**Una escena 3D igual de exigente para todos.** Un portátil potente y uno de hace seis años no pueden con lo mismo. Ahora la portada mide cómo va y, si hace falta, baja la resolución sola.

**Esperas de adorno.** La transición entre páginas era bonita y larga. La hemos acortado, y la página siguiente empieza a cargarse antes de que hagas clic.

## Qué puedes mirar en tu web

No hace falta saber programar para una primera revisión:

1. **Pruébala en un móvil normal**, no en el mejor de la oficina.
2. **Haz scroll rápido** de arriba abajo. ¿Se atasca siempre en el mismo sitio? Ahí hay algo.
3. **Déjala abierta sin tocarla.** Si el ventilador se pone en marcha, hay algo trabajando para nada.
4. **Cuenta los segundos** desde que tocas un enlace hasta que puedes leer. Las animaciones de entrada también cuentan.
5. **Activa «reducir movimiento»** en los ajustes del móvil. Una web bien hecha lo respeta.

## La animación tiene que ganarse el sitio

Una animación útil te dice de dónde viene algo, a dónde va o qué ha pasado al tocar. Si no cuenta nada de eso, solo es tiempo que le quitas a quien ha entrado a buscar un teléfono.

No se trata de hacer webs aburridas. Se trata de que lo bonito no estorbe. Si la tuya va lenta y no sabes por qué, [cuéntanoslo](/contacto).
