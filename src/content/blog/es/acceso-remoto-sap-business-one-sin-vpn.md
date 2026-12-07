---
title: "Acceso remoto a SAP Business One sin VPN: opciones y cómo elegir"
description: Comparamos VPN con escritorio remoto, herramientas de soporte remoto y publicación de aplicaciones en el navegador, con criterios para elegir la mejor opción para tu empresa.
date: 2026-12-01
author: Consultorres
tags: [SAP Business One, Acceso remoto, Seguridad]
translation: remote-access-sap-business-one-without-vpn
---

Muchas empresas que usan **SAP Business One** u otro ERP instalado en sus servidores necesitan que vendedores, sedes remotas o contadores externos se conecten desde fuera de la oficina. Estas son las opciones más comunes y en qué casos conviene cada una.

## 1. VPN + escritorio remoto (RDP)

Es la opción más conocida: el usuario instala un cliente VPN, se conecta a la red de la empresa y abre una sesión de escritorio remoto.

- **A favor:** tecnología conocida, bajo costo inicial.
- **En contra:** requiere instalar y configurar cada equipo, se corta con conexiones inestables y da acceso a toda la red interna, lo que aumenta el riesgo si un equipo se ve comprometido.

## 2. Herramientas de soporte remoto (AnyDesk, TeamViewer y similares)

Se usan para tomar control de una PC de la oficina desde otro lugar.

- **A favor:** fáciles de instalar.
- **En contra:** no fueron diseñadas para trabajo diario, dependen de que la PC de la oficina esté encendida y su control centralizado de accesos es limitado.

## 3. Publicación de aplicaciones en el navegador (VDI / ZTNA)

El ERP se publica a través de un portal web. El usuario entra desde el navegador, sin instalar nada, y solo ve las aplicaciones autorizadas.

- **A favor:** sin instalaciones, funciona en cualquier dispositivo, buen desempeño con conexiones lentas y un modelo de seguridad **Zero Trust** que no expone la red interna.
- **En contra:** requiere una plataforma que alguien debe implementar y operar.

## ¿Cómo elegir?

Hazte estas preguntas:

1. **¿Cuántos usuarios se conectan desde fuera y desde qué dispositivos?** Si son muchos o usan equipos propios, evita las opciones que requieren instalaciones.
2. **¿Qué tan estable es su conexión?** Para sedes en provincias o redes móviles, prioriza soluciones que solo transmiten la imagen de la pantalla.
3. **¿Qué pasaría si un equipo remoto se infecta?** Si la respuesta es "tendría acceso a toda la red", necesitas un modelo Zero Trust.
4. **¿Quién va a dar soporte?** El costo real incluye las horas de tu equipo de TI.

Si quieres ver cómo funciona la tercera opción con tu ERP, [conoce TorrDesk VDI](/servicios/torrdesk-vdi) o [agenda una demo](/contacto).
