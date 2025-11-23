# Product Requirements Document (PRD)
## Project: EcoBrief — Environment & Energy Issue Summary Webpage

---

## 1. Product Overview

**EcoBrief** is a web-based summary tool designed to help users quickly understand major issues in the environmental and energy sectors.  
Users can browse the latest issues in a card-style layout and organize essential references or notes in one place for study or project preparation.  
The website is built as a static-content platform, and all information is manually updated by the user.

### Target Users
- University students majoring in energy or environmental engineering  
- General users who want concise summaries of environment/energy issues  
- Study teams or project groups who need a simple platform to organize materials

### Core Purpose
To allow users to quickly grasp key environmental and energy issues at a glance and conveniently organize related resources in a single webpage.

---

## 2. Project Goals

1. Present major environment and energy issues in an easy-to-read card format  
2. Provide category-based filtering (Policy, Technology, Market, Domestic, International, etc.)  
3. Allow users to add or delete reference items (links + short notes)  
4. Reduce the time spent visiting multiple websites to gather information  

---

## 3. Feature List

### 3.1 Must-Have Features
| Feature | Description | Priority |
|--------|-------------|----------|
| Issue Cards | Display issue title, date, tags, and summary in card format | Must-have |
| Category Filter | Filter issues by category using JavaScript | Must-have |
| Resource List Management | Add/delete reference items (title + memo/link) | Must-have |
| Minimum 3-page Structure | Home / Issues / Resources pages | Must-have |
| Basic Design | Clean UI implemented with HTML + CSS | Must-have |

---

### 3.2 Should-Have Features
| Feature | Description |
|--------|-------------|
| Auto-select category when clicking tags | Improves UX |
| Responsive design | Optimized for mobile screens |
| Highlight 1–3 major issues on Home page | Enhances information visibility |

---

## 4. Technical & Design Requirements

### Technology Stack
- **HTML5**: Page structure  
- **CSS3**: Layout and visual styling  
- **JavaScript**: Filtering and resource interaction logic  

### UI/UX Guidelines
- Clear card-style layout  
- Consistent spacing, fonts, and color palette  
- Category-specific colors (Policy = blue, Technology = green, Market = orange)  
- Unified navigation bar across all pages  

### Integration Requirements
- Navigation bar connecting all pages  
- JavaScript stored in a separate file (`script.js`)  
- Styles unified in `style.css`  

---

## 5. Page Structure

| Page | Description | Key Elements |
|------|-------------|--------------|
| Home | Site introduction + preview of key issues | Title, 2–3 cards, About section |
| Issues | Full list of issues + category filter | Issue cards, filter buttons/dropdown |
| Resources | Reference and memo management | Input form, add/delete list function |

---

## 6. Development Milestones

| Milestone | Schedule |
|-----------|----------|
| Draft PRD completed | Day 1 |
| Build HTML structure | Day 2 |
| Apply CSS styling | Day 3 |
| Implement JavaScript features | Day 4 |
| Testing + GitHub upload | Day 5 |
| Final submission | Due: 2025-11-23 |

---

## 7. Risks & Limitations

- Resource notes reset upon page refresh (no database support)  
- Issues must be manually updated  
- Only a small number of curated issues will be included  
- Future versions may expand into a dynamic website with crawling and database integration  

