# Personal Professional Portfolio Website

A modern, responsive personal portfolio website built with **React.js and Vite** to showcase my professional profile, technical skills, projects, and development experience.


## Live Demo

**Portfolio:** https://jiksa-segni-portfolio.vercel.app/

**Repository:** https://github.com/Jiksa-Segni/Jiksa-Segni-Portfolio

## About the Project

The portfolio presents my background as a Full-Stack Developer and Electrical and Computer Engineering graduate. It provides visitors with an overview of my technical capabilities, selected projects, professional experience, and contact information.

The website is designed to provide a clear and accessible way for recruiters, collaborators, and other developers to explore my work.

## Features

- **Professional Profile:** Introduction and professional background.
- **Interactive Portfolio:** Selected projects and their descriptions.
- **Technical Skills:** Overview of programming languages, frameworks, and tools.
- **Experience and Education:** Academic and professional background.
- **Contact Form:** Visitors can send messages through an integrated EmailJS service.
- **Email Notifications:** Contact form submissions are delivered through the configured email service.
- **Responsive Design:** Layout adapts to different screen sizes.
- **SEO Metadata:** Page title, description, and social-sharing metadata.
- **Social Links:** Direct access to professional platforms.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive layout |
| EmailJS | Contact form email integration |
| Lucide React | Icons |
| Git & GitHub | Version control and source code hosting |

## Getting Started

Follow these instructions to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/Jiksa-Segni/Jiksa-Segni-Portfolio.git
```

### 2. Navigate into the project

```bash
cd Jiksa-Segni-Portfolio
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root and add your EmailJS credentials:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Replace the example values with your own EmailJS credentials.

In your EmailJS template, use these parameter names to match the contact form:

```text
{{from_name}}
{{from_email}}
{{subject}}
{{message}}
{{reply_to}}
```

Set the template's **Reply To** field to `{{reply_to}}` so replies go to the sender.

**Security note:** Never commit `.env.local` or share your private configuration values.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### 6. Build for production

```bash
npm run build
```

The production files are generated in the `dist/` directory.

## Deployment

The portfolio can be deployed to Vercel, Netlify, or any static hosting provider that supports Vite builds.

For Vercel:

1. Import the GitHub repository.
2. Use `npm run build` as the build command and `dist` as the output directory.
3. Add the three `VITE_EMAILJS_*` environment variables in the project settings.
4. Deploy the production branch.

## SEO and Social Metadata

The page includes a descriptive title, meta description, keywords, robots instructions, canonical URL, and Open Graph/Twitter card metadata.

## Project Structure

```text
Jiksa-Segni-Portfolio/
├── public/
├── src/
│   ├── main.jsx
│   └── styles.css
├── .env.local
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Contact

**Jiksa Segni**

- GitHub: https://github.com/Jiksa-Segni
- Email: jiksasegni21@gmail.com
- LinkedIn:-https://www.linkedin.com/in/jiksa-segni-6a1a9a30a
- Telegram:- https://t.me/N_i_rgb_ye
- Location: Addis Ababa, Ethiopia

---

Developed by Jiksa Segni.
