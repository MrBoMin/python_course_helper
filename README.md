# Python Learning Playground

A clean, professional static website serving as a practice playground and reference for students in the **Programming Foundation with Python** course at Technortal.

## 🎯 Purpose

- Provide organized, accessible code examples for each course module
- Give students a professional reference they can bookmark and revisit
- Eliminate the need to manually share code examples every batch
- Create a scalable learning asset for Technortal

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Styling:** Tailwind CSS (via CDN)
- **Code Highlighting:** Prism.js
- **Hosting:** Ready for Vercel, Netlify, or GitHub Pages
- **Design:** Responsive, mobile-first approach

## 📚 Course Structure (9 Modules)

1. **Programming Foundation with Python** - Variables, input/output, control flow, basic programs
2. **Computer Science Foundation** - Data structures, algorithms, computational thinking
3. **Object Oriented Programming** - Classes, objects, inheritance, OOP principles
4. **Building a Console Application** - Interactive command-line applications
5. **File System & Error Handling** - File operations, exception handling
6. **Console App with File System** - Integrating file handling into applications
7. **Working with Databases** - SQLite and PostgreSQL
8. **Web Technologies** - HTML, CSS, JavaScript fundamentals
9. **Flask Web Applications** - Building web apps with Flask

## ✨ Features

### Core Features
- ✅ Clean, modern homepage with module navigation
- ✅ Individual module pages with structured content
- ✅ Syntax-highlighted Python code examples
- ✅ One-click code copying functionality
- ✅ Expected output for each example
- ✅ Key concepts highlighted for each example
- ✅ Mini projects and assignment challenges
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Progress tracking with localStorage

### Each Module Page Includes
- **Concept Overview:** Brief explanation of module topics
- **Example Programs:** 3-5 working code examples with explanations
- **Mini Project:** Guided project combining multiple concepts
- **Assignment Challenge:** Challenge for students to solve independently

## 📁 Project Structure

```
python_course_helper/
├── index.html              # Homepage with module navigation
├── modules/
│   ├── module-1.html      # Module 1: Programming Foundation (Complete)
│   ├── module-2.html      # Module 2: Computer Science Foundation
│   ├── module-3.html      # Module 3: Object Oriented Programming
│   ├── module-4.html      # Module 4: Console Application
│   ├── module-5.html      # Module 5: File System & Error Handling
│   ├── module-6.html      # Module 6: Console App with File System
│   ├── module-7.html      # Module 7: Working with Databases
│   ├── module-8.html      # Module 8: Web Technologies
│   └── module-9.html      # Module 9: Flask Web Applications
├── reference/
│   ├── cheatsheet.html    # Python syntax cheat sheet
│   ├── setup-guide.html   # Python installation and setup
│   └── troubleshooting.html # Common errors and solutions
├── assets/
│   ├── css/
│   │   └── style.css      # Custom styles
│   ├── js/
│   │   └── main.js        # Interactive functionality
│   └── images/            # Images and assets
└── README.md              # This file
```

## 🚀 Quick Start

### Local Development

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd python_course_helper
   ```

2. **Open in browser:**
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Python 3
     python -m http.server 8000

     # Python 2
     python -m SimpleHTTPServer 8000

     # Node.js (with npx)
     npx http-server
     ```

3. **View the site:**
   - Navigate to `http://localhost:8000`

## 📦 Deployment

### Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Follow the prompts and your site will be live!

### Deploy to Netlify

1. **Option 1: Drag and Drop**
   - Go to [Netlify Drop](https://app.netlify.com/drop)
   - Drag the entire project folder
   - Done! Your site is live.

2. **Option 2: GitHub Integration**
   - Push code to GitHub
   - Connect repository to Netlify
   - Netlify will auto-deploy on every push

### Deploy to GitHub Pages

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Enable GitHub Pages:**
   - Go to repository Settings
   - Navigate to Pages
   - Select branch: `main`
   - Select folder: `/ (root)`
   - Save

3. **Access your site:**
   - URL: `https://yourusername.github.io/python_course_helper`

## 🎨 Customization

### Colors
Edit the color scheme in `assets/css/style.css` or use Tailwind's configuration:
- Primary: Blue/Teal (knowledge/tech)
- Secondary: Orange/Gold (highlights)
- Background: White/Light Gray
- Code blocks: Dark theme

### Content
- **Module content:** Edit files in `modules/`
- **Homepage:** Edit `index.html`
- **Styles:** Edit `assets/css/style.css`
- **JavaScript:** Edit `assets/js/main.js`

## 📖 Adding New Examples

1. Open the relevant module HTML file
2. Copy an existing example structure
3. Update:
   - Example title and description
   - Code block
   - Expected output
   - Key concepts badges
4. Save and refresh browser

## 🔧 Features Explanation

### Copy Code Functionality
- Each code block has a "Copy" button in the top-right corner
- Click to copy code to clipboard
- Visual feedback when copied successfully

### Progress Tracking
- Checkboxes next to each example
- Progress saved in browser's localStorage
- Persists across sessions on the same device

### Responsive Design
- **Desktop:** Sidebar navigation visible
- **Tablet:** Collapsible sidebar
- **Mobile:** Hamburger menu, full-width content

## 🎓 Course Philosophy

This website supports the **Programming Foundation with Python** course at Technortal. The course emphasizes:
- Strong programming foundations
- Practical, real-world skills
- Personal development alongside technical growth
- Building tools students actually use (Personal Growth System theme)

## 📝 To-Do / Roadmap

- [x] Homepage with module navigation
- [x] Module 1 complete with examples
- [ ] Complete modules 2-9 with examples
- [ ] Reference section (cheat sheet, setup guide, troubleshooting)
- [ ] Search functionality (optional)
- [ ] Dark mode toggle (optional)

## 🤝 Contributing

This is an educational project for Technortal students. If you're a student:
1. Practice by extending examples
2. Create your own variations
3. Share improvements with your instructor

## 📄 License

This project is created for educational purposes at Technortal.

## 👨‍🏫 Contact

For questions about the course or this reference site, contact your instructor.

---

**Built with ❤️ for Technortal students who are serious about mastering Python.**
