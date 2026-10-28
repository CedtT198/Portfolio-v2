 <div align="center">

# Cedric — Developer Portfolio

### Software Developer Portfolio

A terminal-inspired, responsive portfolio showcasing software projects, technical skills, and development work. Built with plain HTML, CSS, and JavaScript, with no build step or dependency installation required.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Responsive](https://img.shields.io/badge/Design-Responsive-009AFF)](#key-features)
[![Dependencies](https://img.shields.io/badge/Dependencies-None-2E7D32)](#requirements)
[![Deployment](https://img.shields.io/badge/Deployment-Static%20Hosting-555555)](#deployment)

[Features](#key-features) · [Projects](#featured-projects) · [Requirements](#requirements) · [Quick start](#quick-start) · [Customization](#customization) · [Deployment](#deployment)

</div>

---

## Overview

**Cedric's Developer Portfolio** is a personal website designed to present software projects in a clean, terminal-inspired interface. It provides an accessible way to explore development work, discover technical implementations, and find contact information.

The portfolio is built with standard web technologies and can be hosted on any static web hosting service without a backend or compilation process.

## Key features

| Capability | Details |
|---|---|
| **Terminal-inspired interface** | A developer-oriented design with terminal-style elements and interactions. |
| **Responsive layout** | Adapts to different screen sizes and devices. |
| **Project showcase** | Presents software projects, their purposes, and their technical stacks. |
| **Interactive terminal** | Includes a demonstration terminal with lightweight JavaScript interactions. |
| **Project documentation links** | Provides access to project repositories when their public URLs are configured. |
| **Contact information** | Allows visitors to find and contact the developer. |
| **Lightweight architecture** | Uses plain HTML, CSS, and JavaScript without a framework or build tools. |
| **Print styles** | Includes CSS rules for print-friendly rendering. |
| **Customizable content** | Supports updates to personal information, project descriptions, and links. |

---

## Featured projects

### IDLink

A multi-tenant identity and access management platform built around authentication and authorization.

- **Backend:** NestJS
- **Identity infrastructure:** Ory Hydra
- **Protocols:** OAuth 2.0 and OpenID Connect
- **Focus:** Identity management, authentication flows, and application integration

### WalletCore

An early-stage fintech backend foundation designed around a modular server-side architecture.

- **Backend:** Spring Boot
- **Database:** PostgreSQL
- **Caching:** Redis
- **Messaging:** Kafka
- **Focus:** Backend architecture and financial application infrastructure

Project descriptions reflect the implementations represented in the development workspace. Update them as the projects evolve and provide public repository links when available.

---

## Requirements

- A modern web browser.
- No Node.js or package manager required.
- No dependency installation or build process required.
- Python 3 is optional for running a local development server.

---

## Quick start

### 1. Clone the repository

```sh
git clone <your-portfolio-repository-url>
cd <your-portfolio-directory>
```

Replace the placeholder URL and directory with your actual repository details.

### 2. Open the portfolio

Open `index.html` directly in your browser.

Alternatively, start a local HTTP server:

```sh
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

---

## Customization

Before publishing, update the sample information in `index.html` and `main.js`.

| Item | Action |
|---|---|
| **Email address** | Replace `your.email@example.com` with your actual contact email. |
| **LinkedIn profile** | Replace `yourname` with your LinkedIn profile identifier. |
| **GitHub profile** | Verify the GitHub URL and repository owner used by the portfolio. |
| **Displayed name** | Update the name if necessary. |
| **Project repositories** | Add the public WalletCore repository URL when available and verify the IDLink repository link. |
| **Résumé** | Add your actual résumé before enabling a résumé download link. |
| **Project descriptions** | Keep descriptions, technologies, and project status consistent with the current implementations. |

---

## Project structure

```text
.
├── index.html          # Page content and metadata
├── styles.css          # Layout, colors, responsive and print styles
├── main.js             # Interactions and demo terminal
└── assets/
    └── favicon.svg     # Browser icon
```

---

## Deployment

The portfolio is a static website and can be deployed using any compatible static hosting provider.

### GitHub Pages

1. Push the portfolio files to a GitHub repository.
2. Open the repository's **Settings → Pages**.
3. Select **Deploy from a branch**.
4. Choose the branch containing your website and the appropriate folder.
5. Save the configuration and wait for deployment.

### Netlify

1. Import the repository or upload the portfolio directory.
2. Configure the publishing directory as the folder containing `index.html`.
3. Leave the build command empty.
4. Deploy the site.

No server-side runtime or build pipeline is necessary.

---