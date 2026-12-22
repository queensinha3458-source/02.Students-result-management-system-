// EduTrack — LocalStorage Student Management System
const STORAGE_KEY = "edutrack_sms_data_v1";

function todayStr() {
  return new Date().toISOString().split("T")[0];
}

function seedData() {
  const today = todayStr();
  return {
    students: [
      { id: "s1", roll: "STU-101", name: "Rafiqul Islam", dept: "CSE", semester: "3rd", contact: "rafiq@example.com", status: "Active" },
      { id: "s2", roll: "STU-102", name: "Nusrat Jahan", dept: "CSE", semester: "3rd", contact: "01711-000001", status: "Active" },
      { id: "s3", roll: "STU-103", name: "Tanvir Ahmed", dept: "EEE", semester: "5th", contact: "tanvir@example.com", status: "Active" },
      { id: "s4", roll: "STU-104", name: "Sadia Afrin", dept: "BBA", semester: "2nd", contact: "01812-000002", status: "Inactive" }
    ],
    attendance: {
      [today]: { s1: "Present", s2: "Present", s3: "Absent", s4: "Absent" }
    },
    grades: [
      { id: "g1", studentId: "s1", subject: "Data Structures", score: 86 },
      { id: "g2", studentId: "s2", subject: "Data Structures", score: 92 },
      { id: "g3", studentId: "s3", subject: "Circuits", score: 78 }
    ]
  };
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedData();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.students) && typeof parsed.attendance === "object" && Array.isArray(parsed.grades)) {
      return parsed;
    }
    return seedData();
  } catch {
    return seedData();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(msg) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function scoreToGrade(score) {
  if (score >= 80) return { letter: "A+", gpa: 4.0 };
  if (score >= 70) return { letter: "A", gpa: 3.5 };
  if (score >= 60) return { letter: "A-", gpa: 3.0 };
  if (score >= 50) return { letter: "B", gpa: 2.5 };
  if (score >= 40) return { letter: "C", gpa: 2.0 };
  return { letter: "F", gpa: 0.0 };
}

function switchTab(tab) {
  document.querySelectorAll(".tab-section").forEach((s) => s.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
  document.getElementById("tab-" + tab)?.classList.add("active");
  document.querySelector(`.nav-btn[data-tab="${tab}"]`)?.classList.add("active");

  const titles = {
    dashboard: "Dashboard",
    students: "Student Management",
    attendance: "Attendance",
    grades: "Grades & GPA"
  };
  document.getElementById("pageTitle").textContent = titles[tab] || "Dashboard";
  document.getElementById("sidebar").classList.remove("open");
}

function renderAll() {
  renderDashboard();
  renderStudents();
  renderAttendance();
  renderGrades();
}

function renderDashboard() {
  const activeCount = state.students.filter((s) => s.status === "Active").length;
  const depts = new Set(state.students.map((s) => s.dept));
  const today = todayStr();
  const todayAtt = state.attendance[today] || {};
  const presentToday = Object.values(todayAtt).filter((v) => v === "Present").length;

  const avgGpa = state.grades.length
    ? (state.grades.reduce((sum, g) => sum + scoreToGrade(g.score).gpa, 0) / state.grades.length).toFixed(2)
    : "0.00";

  document.getElementById("statTotalStudents").textContent = state.students.length;
  document.getElementById("statActiveStudents").textContent = `${activeCount} active`;
  document.getElementById("statDepartments").textContent = depts.size;
  document.getElementById("statPresentToday").textContent = presentToday;
  document.getElementById("statAttendanceDate").textContent = today;
  document.getElementById("statAvgGpa").textContent = avgGpa;

  const tbody = document.getElementById("recentStudentsBody");
  const recent = [...state.students].reverse().slice(0, 5);
  if (!recent.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-cell">No students found.</td></tr>`;
    return;
  }
  tbody.innerHTML = recent.map((s) => `
    <tr>
      <td>${s.roll}</td>
      <td><strong>${s.name}</strong></td>
      <td>${s.dept}</td>
      <td>${s.semester}</td>
      <td><span class="badge badge-${s.status.toLowerCase()}">${s.status}</span></td>
    </tr>
  `).join("");
}

function renderStudents() {
  const search = document.getElementById("studentSearch").value.toLowerCase();
  const deptFilter = document.getElementById("deptFilter").value;

  const depts = [...new Set(state.students.map((s) => s.dept))];
  const deptSel = document.getElementById("deptFilter");
  deptSel.innerHTML = `<option value="">All Departments</option>` + depts.map(
    (d) => `<option value="${d}" ${d === deptFilter ? "selected" : ""}>${d}</option>`
  ).join("");

  const filtered = state.students.filter((s) => {
    const matchText =
      s.roll.toLowerCase().includes(search) ||
      s.name.toLowerCase().includes(search) ||
      s.dept.toLowerCase().includes(search) ||
      s.contact.toLowerCase().includes(search);
    const matchDept = !deptFilter || s.dept === deptFilter;
    return matchText && matchDept;
  });

  const tbody = document.getElementById("studentsTableBody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="empty-cell">No matching students.</td></tr>`;
    return;
  }
  tbody.innerHTML = filtered.map((s) => `
    <tr>
      <td>${s.roll}</td>
      <td><strong>${s.name}</strong></td>
      <td>${s.dept}</td>
      <td>${s.semester}</td>
      <td>${s.contact}</td>
      <td><span class="badge badge-${s.status.toLowerCase()}">${s.status}</span></td>
      <td class="actions-cell">
        <button class="btn btn-sm btn-outline" onclick="editStudent('${s.id}')">Edit</button>
        <button class="btn btn-sm btn-danger-outline" onclick="deleteStudent('${s.id}')">Delete</button>
      </td>
    </tr>
  `).join("");
}

function renderAttendance() {
  const dateInput = document.getElementById("attendanceDateInput");
  if (!dateInput.value) dateInput.value = todayStr();
  const date = dateInput.value;
  const dayMap = state.attendance[date] || {};

  const tbody = document.getElementById("attendanceTableBody");
  if (!state.students.length) {
    tbody.innerHTML = `<tr><td colspan="4" class="empty-cell">Add students first to mark attendance.</td></tr>`;
    return;
  }
  tbody.innerHTML = state.students.map((s) => {
    const status = dayMap[s.id] || "Absent";
    return `
      <tr>
        <td>${s.roll}</td>
        <td><strong>${s.name}</strong></td>
        <td>${s.dept}</td>
        <td>
          <select class="input select-sm att-select" data-student-id="${s.id}">
            <option value="Present" ${status === "Present" ? "selected" : ""}>Present</option>
            <option value="Absent" ${status === "Absent" ? "selected" : ""}>Absent</option>
          </select>
        </td>
      </tr>
    `;
  }).join("");
}

function renderGrades() {
  const sel = document.getElementById("gradeStudentSelect");
  sel.innerHTML = state.students
    .map((s) => `<option value="${s.id}">${s.roll} — ${s.name}</option>`)
    .join("") || `<option value="">No students</option>`;

  const tbody = document.getElementById("gradesTableBody");
  if (!state.grades.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="empty-cell">No grades recorded yet.</td></tr>`;
    return;
  }
  tbody.innerHTML = [...state.grades].reverse().map((g) => {
    const s = state.students.find((x) => x.id === g.studentId);
    const info = scoreToGrade(g.score);
    return `
      <tr>
        <td>${s ? s.roll : "—"}</td>
        <td><strong>${s ? s.name : "Deleted Student"}</strong></td>
        <td>${g.subject}</td>
        <td>${g.score}</td>
        <td>${info.letter}</td>
        <td>${info.gpa.toFixed(2)}</td>
        <td><button class="btn btn-sm btn-danger-outline" onclick="deleteGrade('${g.id}')">Delete</button></td>
      </tr>
    `;
  }).join("");
}

window.editStudent = (id) => {
  const s = state.students.find((x) => x.id === id);
  if (!s) return;
  document.getElementById("studentModalTitle").textContent = "Edit Student";
  document.getElementById("studentDocIdInput").value = s.id;
  document.getElementById("studentRollInput").value = s.roll;
  document.getElementById("studentNameInput").value = s.name;
  document.getElementById("studentDeptInput").value = s.dept;
  document.getElementById("studentSemInput").value = s.semester;
  document.getElementById("studentContactInput").value = s.contact;
  document.getElementById("studentStatusInput").value = s.status;
  document.getElementById("studentModal").classList.add("open");
};

window.deleteStudent = (id) => {
  if (!confirm("Delete this student and their grade records?")) return;
  state.students = state.students.filter((s) => s.id !== id);
  state.grades = state.grades.filter((g) => g.studentId !== id);
  saveState();
  renderAll();
  showToast("Student deleted.");
};

window.deleteGrade = (id) => {
  state.grades = state.grades.filter((g) => g.id !== id);
  saveState();
  renderAll();
  showToast("Grade deleted.");
};

function openAddModal() {
  document.getElementById("studentModalTitle").textContent = "Add Student";
  document.getElementById("studentForm").reset();
  document.getElementById("studentDocIdInput").value = "";
  document.getElementById("studentModal").classList.add("open");
}

// Events
document.querySelectorAll(".nav-btn").forEach((b) =>
  b.addEventListener("click", () => switchTab(b.dataset.tab))
);
document.querySelectorAll("[data-goto]").forEach((b) =>
  b.addEventListener("click", () => switchTab(b.dataset.goto))
);
document.querySelectorAll("[data-close]").forEach((b) =>
  b.addEventListener("click", () => document.getElementById(b.dataset.close).classList.remove("open"))
);

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});
document.getElementById("quickAddStudentBtn").addEventListener("click", openAddModal);
document.getElementById("openAddStudentModal").addEventListener("click", openAddModal);

document.getElementById("studentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("studentDocIdInput").value;
  const roll = document.getElementById("studentRollInput").value.trim();
  const name = document.getElementById("studentNameInput").value.trim();
  const dept = document.getElementById("studentDeptInput").value.trim();
  const semester = document.getElementById("studentSemInput").value.trim();
  const contact = document.getElementById("studentContactInput").value.trim();
  const status = document.getElementById("studentStatusInput").value;

  const duplicate = state.students.some((s) => s.roll.toLowerCase() === roll.toLowerCase() && s.id !== id);
  if (duplicate) {
    showToast("Roll / Student ID already exists.");
    return;
  }

  if (id) {
    const s = state.students.find((x) => x.id === id);
    Object.assign(s, { roll, name, dept, semester, contact, status });
    showToast("Student updated.");
  } else {
    state.students.push({ id: "s" + Date.now(), roll, name, dept, semester, contact, status });
    showToast("Student added.");
  }
  saveState();
  renderAll();
  document.getElementById("studentModal").classList.remove("open");
});

document.getElementById("studentSearch").addEventListener("input", renderStudents);
document.getElementById("deptFilter").addEventListener("change", renderStudents);
document.getElementById("attendanceDateInput").addEventListener("change", renderAttendance);

document.getElementById("markAllPresentBtn").addEventListener("click", () => {
  document.querySelectorAll(".att-select").forEach((sel) => (sel.value = "Present"));
});

document.getElementById("saveAttendanceBtn").addEventListener("click", () => {
  const date = document.getElementById("attendanceDateInput").value || todayStr();
  const dayMap = {};
  document.querySelectorAll(".att-select").forEach((sel) => {
    dayMap[sel.dataset.studentId] = sel.value;
  });
  state.attendance[date] = dayMap;
  saveState();
  renderDashboard();
  showToast(`Attendance saved for ${date}.`);
});

document.getElementById("gradeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const studentId = document.getElementById("gradeStudentSelect").value;
  const subject = document.getElementById("gradeSubjectInput").value.trim();
  const score = Math.min(100, Math.max(0, Number(document.getElementById("gradeScoreInput").value)));
  if (!studentId) return;

  const existing = state.grades.find(
    (g) => g.studentId === studentId && g.subject.toLowerCase() === subject.toLowerCase()
  );
  if (existing) {
    existing.score = score;
    showToast("Grade updated.");
  } else {
    state.grades.push({ id: "g" + Date.now(), studentId, subject, score });
    showToast("Grade added.");
  }
  e.target.reset();
  saveState();
  renderAll();
});

document.getElementById("themeToggle").addEventListener("click", () => {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  document.getElementById("themeToggle").textContent = next === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
});

document.getElementById("resetDemoBtn").addEventListener("click", () => {
  if (!confirm("Reset all data back to demo records?")) return;
  state = seedData();
  saveState();
  renderAll();
  showToast("Demo data restored.");
});

document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "edutrack-backup.json";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("importJsonInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (Array.isArray(parsed.students) && typeof parsed.attendance === "object" && Array.isArray(parsed.grades)) {
        state = parsed;
        saveState();
        renderAll();
        showToast("Backup imported successfully.");
      } else {
        showToast("Invalid JSON structure.");
      }
    } catch {
      showToast("Failed to parse JSON file.");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

document.getElementById("attendanceDateInput").value = todayStr();
renderAll();
