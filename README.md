# Juan Frois — Professional Portfolio

> Modern, interactive portfolio highlighting solutions in Software Engineering, RPA Automation, and Data Intelligence.

---

## 🚀 Overview

This repository contains the source code for Juan de Lucas Frois's professional portfolio. Built with **React 19** and **Vite**, it shows each project by the time it gave back, with layouts made for desktop, tablet, and mobile, and a data-driven architecture.

### ✨ Key Features

- **Before and After Bars**: Each project compares how long a routine took before and after, drawn to one scale.
- **Portuguese and English**: Every text switches language, including the resume download.
- **Light and Dark Themes**: Follows the system setting and remembers a manual choice.
- **Career Timeline**: Interactive expandable trajectory showcasing experiences at Thomson Reuters, IBM, 99 (DiDi), VOSS Automotive, QuintoAndar, and Loft.
- **Data-Driven Architecture**: Separation of concerns between UI components and structured JSON data.
- **Accessibility & Performance**: Semantic HTML5, keyboard navigation, reduced motion support, and no styling dependencies.

---

## 🛠 Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Bundler / Dev Server**: [Vite 8](https://vite.dev/)
- **Styling**: Vanilla CSS (CSS Variables, Flexbox & Grid)
- **Linting & Formatting**: [ESLint](https://eslint.org/) & [Prettier](https://prettier.io/)
- **Typography**: Archivo (Google Fonts)

---

## 📁 Project Architecture

```
professional-page/
├── public/                 # Static public assets
│   ├── curriculos/         # PDF Resumes (EN & PT-BR)
│   └── favicon.svg         # Site favicon
├── src/
│   ├── assets/             # Images and local graphic assets
│   │   └── perfillinkedin.jpeg
│   ├── components/         # Reusable React UI components
│   │   ├── About.jsx       # Story, education, certifications, and languages
│   │   ├── Contato.jsx     # Email, profiles, and resume downloads
│   │   ├── Footer.jsx      # Copyright and location
│   │   ├── Hero.jsx        # Opening statement, photo, and main actions
│   │   ├── Navbar.jsx      # Sticky header with language and theme switches
│   │   ├── ProjectCard.jsx # Expandable project row
│   │   ├── PlusIcon.jsx    # Icon of the expandable rows
│   │   ├── Projetos.jsx    # Projects list
│   │   ├── Skills.jsx      # Technical skills categorized by domain
│   │   ├── TimeBars.jsx    # Before and after bars of a project
│   │   └── Trajetoria.jsx  # Expandable career timeline
│   ├── data/               # Structured data layer
│   │   ├── experiences.json # Career history and key accomplishments
│   │   ├── profile.json    # Personal info, links, education, and certifications
│   │   ├── projects.json   # Featured projects, impacts, and technologies
│   │   └── skills.json     # Technical and domain skills
│   ├── App.jsx             # Root layout and active section
│   ├── index.css           # Design tokens and styles by section
│   └── main.jsx            # Application entry point
├── .gitignore              # Git ignore rules for Node, IDEs, and OS
├── .prettierrc             # Code formatting configuration
├── eslint.config.js        # ESLint flat config
├── index.html              # HTML5 entry template with SEO metadata
├── package.json            # Dependencies and npm scripts
└── vite.config.js          # Vite configuration
```

---

## 💻 Getting Started

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/JFrois/professional-page.git
   cd professional-page
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📜 Available Scripts

| Command           | Description                                                           |
| :---------------- | :-------------------------------------------------------------------- |
| `npm run dev`     | Runs the development server with Hot Module Replacement (HMR).        |
| `npm run build`   | Compiles and bundles production-ready assets into the `dist/` folder. |
| `npm run preview` | Locally serves the production build for testing before deployment.    |
| `npm run lint`    | Runs ESLint to verify code quality and style adherence.               |
| `npm run format`  | Runs Prettier across the codebase to ensure consistent formatting.    |

---

## 👤 Author

**Juan de Lucas Frois**

- **Role**: Desenvolvedor de Soluções | Automação RPA | Dados
- **LinkedIn**: [linkedin.com/in/jfrois](https://www.linkedin.com/in/jfrois/)
- **GitHub**: [@JFrois](https://github.com/JFrois)
- **Email**: [contatoJuanFrois@gmail.com](mailto:contatoJuanFrois@gmail.com)
