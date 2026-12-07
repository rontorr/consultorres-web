---
title: "Remote access to SAP Business One without VPN: options and how to choose"
description: We compare VPN with remote desktop, remote support tools and browser-based application publishing, with criteria to choose the best option for your company.
date: 2026-12-01
author: Consultorres
tags: [SAP Business One, Remote access, Security]
translation: acceso-remoto-sap-business-one-sin-vpn
---

Many companies running **SAP Business One** or another ERP on their own servers need sales reps, remote branches or external accountants to connect from outside the office. These are the most common options and when each one makes sense.

## 1. VPN + remote desktop (RDP)

The best-known option: the user installs a VPN client, connects to the company network and opens a remote desktop session.

- **Pros:** familiar technology, low upfront cost.
- **Cons:** every device must be installed and configured, it drops on unstable connections, and it grants access to the whole internal network, which increases risk if a device is compromised.

## 2. Remote support tools (AnyDesk, TeamViewer and similar)

Used to take control of an office PC from somewhere else.

- **Pros:** easy to install.
- **Cons:** not designed for daily work, depend on the office PC being on, and offer limited centralized access control.

## 3. Browser-based application publishing (VDI / ZTNA)

The ERP is published through a web portal. Users log in from the browser with nothing to install, and only see authorized applications.

- **Pros:** no installs, works on any device, performs well on slow connections, and follows a **Zero Trust** security model that does not expose the internal network.
- **Cons:** requires a platform that someone must implement and operate.

## How to choose

Ask yourself:

1. **How many users connect remotely, and from which devices?** If there are many, or they use personal devices, avoid options that require installs.
2. **How stable is their connection?** For remote branches or mobile networks, prioritize solutions that only transmit screen images.
3. **What happens if a remote device gets infected?** If the answer is "it would have access to the whole network", you need a Zero Trust model.
4. **Who will provide support?** The real cost includes your IT team’s hours.

If you want to see the third option working with your ERP, [learn about TorrDesk VDI](/en/services/torrdesk-vdi) or [book a demo](/en/contact).
