 <div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=2563EB&height=200&section=header&text=EduTrack&fontSize=60&fontColor=ffffff&desc=Student%20Management%20System&descAlignY=62" width="100%" alt="EduTrack — Student Management System" />

**Students, attendance, grades and GPA, all managed right in your browser.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

[Features](#-features) • [How It Works](#-how-it-works) • [Grading Scale](#-grading-scale) • [Quick Start](#-quick-start) • [Roadmap](#-roadmap)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 📊 Dashboard
Total and active students, departments, today's attendance, average GPA and the five most recently added students.

</td>
<td width="50%" valign="top">

### 🎓 Students
Add, edit, delete, search and filter by department. Duplicate roll numbers are blocked.

</td>
</tr>
<tr>
<td valign="top">

### 📅 Attendance
Pick a date, mark each student Present or Absent, or mark everyone present, then save.

</td>
<td valign="top">

### 📝 Grades
Record subject scores with automatic letter grade and GPA. Saving the same subject again updates the score.

</td>
</tr>
<tr>
<td valign="top">

### 💾 Data
Saved in `localStorage`, with JSON export, import and demo data reset.

</td>
<td valign="top">

### 🎨 Experience
Light and dark themes and a mobile-friendly layout with a collapsible sidebar.

</td>
</tr>
</table>

---

## 🔄 How It Works

```mermaid
flowchart LR
    A[🎓 Add Student] --> B[📅 Mark Attendance]
    A --> C[📝 Enter Score]
    C --> D[🏅 Grade and GPA]
    B --> E[📊 Dashboard]
    D --> E
```

---

## 🏅 Grading Scale

| Score       | Letter Grade | GPA  |
|:-----------:|:------------:|:----:|
| 80 and above | A+          | 4.00 |
| 70 to 79    | A            | 3.50 |
| 60 to 69    | A-           | 3.00 |
| 50 to 59    | B            | 2.50 |
| 40 to 49    | C            | 2.00 |
| Below 40    | F            | 0.00 |

The dashboard's average GPA is the mean of all recorded subject grades.

---

## 🚀 Quick Start

No installation or build step is needed.

```bash
git clone https://github.com/queensinha3458-source/02.Students-result-management-system-.git
cd 02.Students-result-management-system-
```

Open `index.html` in a modern browser. Sample data is loaded on first run.

<details>
<summary><b>🌐 Deploy with GitHub Pages</b></summary>
<br>

1. Go to **Settings → Pages**.
2. Choose **Deploy from a branch**.
3. Select `main` and `/ (root)`, then click **Save**.

</details>

<details>
<summary><b>📁 Project Structure</b></summary>
<br>

| File         | Purpose                        |
|--------------|--------------------------------|
| `index.html` | Layout, views and modal        |
| `style.css`  | Themes and responsive styles   |
| `script.js`  | App logic, rendering, storage  |
| `README.md`  | Documentation                  |

</details>

<details>
<summary><b>⚠️ Known Limitations</b></summary>
<br>

- Data stays in the current browser. Clearing site data removes it.
- There is no login or user role system.
- The theme choice resets on reload.
- Input and imported files are not sanitized, so only import backups you trust.
- Dates are calculated in UTC, so they may differ from your local date near midnight.
- Deleting a student keeps their old attendance entries, which can affect the present count.

</details>

---

## 🎯 Roadmap

- [ ] Sanitize user input and imported data
- [ ] Use local time for dates
- [ ] Remove attendance records with deleted students
- [ ] Add per-student result sheets and GPA
- [ ] Add authentication, backend and database

---

<div align="center">

### 🤝 Contributions are welcome

Fork the repository, create a branch and open a pull request.

**Made by [queensinha3458-source](https://github.com/queensinha3458-source)**

⭐ Star this repository if you find it useful

</div>
