---
title: "Pera Arcade: cómo funciona un juego en el que cada móvil es un mando"
seoTitle: "Pera Arcade: un juego en el que cada móvil es un mando"
slug: "pera-arcade-cada-movil-es-un-mando"
description: "Qué hay detrás de Pera Arcade, los juegos de fiesta que hacemos con Grupo Pera: una pantalla compartida, un código QR y todos los móviles conectados en tiempo real."
date: "2026-12-31"
tags: ["Pera Arcade", "Tiempo real", "Desarrollo de software"]
readingTime: "5 min"
image: "/img/blog/pera-arcade.webp"
---

[Pera Arcade](https://peraarcade.com) es una colección de juegos de fiesta para mayores de 18 años que hacemos con [Grupo Pera](https://grupopera.es). La idea se explica en una frase: **una pantalla para todos y cada móvil es un mando**. Alguien abre un juego en la tele o en el ordenador, los demás escanean un QR y ya están dentro.

Ya se puede jugar en la web, y las apps de iPhone y Android llegarán próximamente. Mientras tanto, contamos qué decisiones hay detrás, porque muchas sirven para cualquier producto en tiempo real, sea un juego o una herramienta de trabajo.

## Entrar tiene que costar diez segundos

En una fiesta nadie se registra. Si para jugar hay que crear una cuenta, confirmar un correo y elegir contraseña, la mitad del salón se ha ido a por hielo.

Por eso la primera versión es web: se escanea el código, se elige personaje y se juega. La app es una comodidad para quien repite, no un peaje para quien prueba.

Vale para casi cualquier producto: **pide lo mínimo para llegar al primer momento bueno**, y deja lo demás para después.

## El servidor manda

Cuando hay varios móviles en la misma partida, la pregunta importante es quién tiene razón. ¿Qué pasa si dos personas pulsan a la vez? ¿Y si a una le va mal el wifi?

La respuesta es que la partida vive en el servidor. Los móviles solo dicen «he pulsado esto», y el servidor decide si vale y se lo cuenta a todos. Así nadie ve una partida distinta, y además es mucho más difícil hacer trampas: tu móvil no sabe las cartas de los demás, porque nunca se las han enviado.

## Una conexión abierta, no mil preguntas

Una web normal funciona preguntando: pides una página y te la devuelven. En un juego eso no sirve, porque tu pantalla tiene que cambiar cuando actúa otra persona.

Para eso están los **WebSockets**: una conexión que se queda abierta entre cada móvil y el servidor, por la que los dos pueden hablar en cualquier momento. Es la misma técnica que hay detrás de un chat, de un panel de pedidos o de una agenda compartida que se actualiza sola.

## Los móviles se bloquean, y no pasa nada

Alguien contesta un mensaje, se le apaga la pantalla o entra en el ascensor. La conexión se corta. En un producto en tiempo real esto no es un error raro: es lo normal, y hay que diseñar para ello.

La regla es que **reconectar tiene que ser invisible**. Al volver, el móvil recibe el estado actual de la partida y sigue donde estaba, sin mensajes de error ni volver a escanear nada.

## De la web a las apps

El servidor es el mismo para la web y para las apps nativas. Las reglas de cada juego están en un único sitio, así que corregir una cosa la corrige para todos, juegue cada uno desde donde juegue.

Es una decisión que recomendamos a menudo: si crees que un día tendrás app además de web, separa desde el principio las reglas del negocio de las pantallas. Cuesta poco al empezar y mucho después.

## ¿Y si no haces juegos?

Cambia «partida» por «pedido», «cita» o «incidencia» y el problema es el mismo: varias personas mirando lo mismo a la vez, cada una desde su dispositivo. Si tu equipo todavía se avisa a voces o recarga la página para ver si hay algo nuevo, [cuéntanoslo](/contacto).

Y si lo que quieres es jugar, reúne a unos cuantos y entra en [peraarcade.com](https://peraarcade.com).
