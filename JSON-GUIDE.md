# Beginner's Guide to Updating Your Portfolio (`portfolio.json`)

All text, links, skills, experience, projects, education, certifications, and theme settings live in a single file:

`public/data/portfolio.json`

You do **not** need to edit any React (`.jsx`) files.

---

## 1. Change Your Name
Edit `profile.fullName`, `profile.brandInitial`, and `settings.author`:
```json
"profile": {
  "fullName": "AARAV SHARMA",
  "brandInitial": "A"
}
```

## 2. Change Your Professional Title
Edit `profile.designation`, `profile.roles` (used for the Hero typewriter animation), and `profile.footerRole`:
```json
"profile": {
  "designation": "Senior Full Stack Developer",
  "roles": [
    "Senior Full Stack Developer",
    "Cloud Architect",
    "React & Node.js Specialist"
  ],
  "footerRole": "Senior Full Stack Developer | Cloud Architect"
}
```

## 3. Update Your Profile Image
1. Copy your photo (e.g. `profile.jpg`) into `public/assets/images/`.
2. Set `profile.profileImage`:
```json
"profile": {
  "profileImage": "assets/images/profile.jpg"
}
```
*(Leave `""` to display your initials automatically.)*

## 4. Update Your Professional Summary (Hero & About Me)
Edit `profile.headline`, `profile.intro`, and `about.paragraphs`:
```json
"about": {
  "paragraphs": [
    "First paragraph about your background and expertise.",
    "Second paragraph about key domains or achievements."
  ]
}
```

## 5. Add or Remove Skills
Edit `skills.categories`. Each category has a `title`, a Bootstrap Icon (`bi-...`), and an `items` array:
```json
{
  "title": "Cloud & DevOps",
  "icon": "bi-cloud-arrow-up",
  "items": [
    { "name": "AWS", "icon": "bi bi-cloud" },
    { "name": "Docker", "icon": "devicon-docker-plain colored" }
  ]
}
```

## 6. Add Work Experience
Add a new object to `experience.items`:
```json
{
  "role": "Software Engineer",
  "company": "Acme Corp",
  "startDate": "January 2024",
  "endDate": "Present",
  "current": true,
  "project": "Enterprise Analytics Platform",
  "responsibilities": [
    "Built scalable REST APIs using FastAPI.",
    "Improved query performance by 35%."
  ]
}
```

## 7. Add Projects
Add a new object to `projects.items`. Optional `image`, `githubUrl`, and `demoUrl` fields are supported:
```json
{
  "id": "my-new-project",
  "title": "Smart Resume Analyzer",
  "category": "Generative AI",
  "icon": "bi-file-earmark-text",
  "description": "Short summary shown on the project card.",
  "technologies": [
    { "name": "Python", "icon": "devicon-python-plain colored" },
    { "name": "FastAPI", "icon": "devicon-fastapi-plain colored" }
  ],
  "contributions": [
    "Designed the RAG pipeline.",
    "Deployed API with Docker."
  ],
  "image": "assets/images/project-1.png",
  "githubUrl": "https://github.com/username/repo",
  "demoUrl": "https://demo.example.com",
  "featured": true
}
```

## 8. Update Education
Add or edit entries in `education.items`:
```json
{
  "degree": "B.Tech — Computer Science",
  "institution": "Pune University",
  "icon": "bi-mortarboard-fill"
}
```

## 9. Add Certifications
Add or edit entries in `certifications.items`:
```json
{
  "name": "AWS Certified Developer",
  "issuer": "Amazon Web Services",
  "icon": "bi bi-patch-check",
  "credentialUrl": "https://www.credly.com/..."
}
```

## 10. Update Social Media Links
Edit `socialLinks`. Set `"enabled": false` to hide a link, or paste your profile URL:
```json
{
  "id": "linkedin",
  "name": "LinkedIn",
  "url": "https://www.linkedin.com/in/your-profile",
  "icon": "bi-linkedin",
  "enabled": true,
  "contactValue": "View Profile"
}
```

## 11. Change the Resume PDF
1. Place your PDF file in `public/assets/documents/` (for example `Prekshita_Resume.pdf`).
2. Update `profile.resumeFile` and `profile.resumeFileName`:
```json
"profile": {
  "resumeFile": "assets/documents/Prekshita_Resume.pdf",
  "resumeFileName": "Prekshita_Resume.pdf"
}
```

## 12. Change Theme Colours
Edit `settings.defaultTheme` (`"dark"` or `"light"`) and `settings.theme`:
```json
"settings": {
  "defaultTheme": "dark",
  "theme": {
    "primaryColor": "#3b82f6",
    "secondaryColor": "#a855f7",
    "accentColor": "#00d4ff"
  }
}
```

## 13. Hide or Show Portfolio Sections
Toggle any section in `settings.sections` between `true` and `false`:
```json
"sections": {
  "hero": true,
  "about": true,
  "aiPipeline": true,
  "skills": true,
  "experience": true,
  "projects": true,
  "education": true,
  "certifications": true,
  "achievements": false,
  "services": true,
  "opportunities": true,
  "contact": true
}
```

## 14. Publish Changes on GitHub Pages
1. Save `public/data/portfolio.json`.
2. Commit and push to `main` (or edit directly in GitHub's web editor and commit).
3. GitHub Actions will automatically rebuild and deploy your updated portfolio within ~1–2 minutes.
