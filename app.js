/* ==========================================================================
   CareerForge - Client-Side App Controller
   ========================================================================== */

// Global App State
const state = {
  activeTab: "dashboard",
  completedDsa: [],     // Array of problem IDs (e.g. ['two_sum'])
  appliedJobs: {},      // Map of jobId -> { status, appliedDate, name, email, skills, coverLetter }
  aptitudeScores: [],   // Array of { topic, score, total, pct, date }
  activities: [],       // Array of { type, title, desc, time }
  
  // Quiz specific state
  quiz: {
    topic: "quant",
    currentQuestionIndex: 0,
    score: 0,
    timerInterval: null,
    timeLeft: 30, // seconds per question
    state: "idle" // 'idle' | 'running' | 'answered' | 'completed'
  },
  
  // Job Apply modal specific state
  applyModal: {
    activeJobId: null,
    currentStep: 1,
    uploadedFile: null,
    isParsing: false
  },

  // HR Evaluator state
  hr: {
    selectedQuestionId: "hr_q1"
  },

  // Mock IDE state
  ide: {
    selectedProblemId: "two_sum",
    selectedLanguage: "javascript"
  }
};

// ==========================================================================
// Initialization & LocalStorage
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  loadStateFromStorage();
  initRouting();
  initDashboard();
  initJobPortal();
  initPrepHub();
  initCompanyCorner();
  initDsaSheets();
  initMockIde();
  
  // Record initial load activity if empty
  if (state.activities.length === 0) {
    addActivity("system", "Profile Activated", "CareerForge telemetry online. Let's begin preparing!", "Just now");
  }
  
  updateDashboardMetrics();
});

function loadStateFromStorage() {
  const cachedDsa = localStorage.getItem("cf_completedDsa");
  if (cachedDsa) state.completedDsa = JSON.parse(cachedDsa);

  const cachedJobs = localStorage.getItem("cf_appliedJobs");
  if (cachedJobs) state.appliedJobs = JSON.parse(cachedJobs);

  const cachedApt = localStorage.getItem("cf_aptitudeScores");
  if (cachedApt) state.aptitudeScores = JSON.parse(cachedApt);

  const cachedAct = localStorage.getItem("cf_activities");
  if (cachedAct) state.activities = JSON.parse(cachedAct);
}

function saveStateToStorage() {
  localStorage.setItem("cf_completedDsa", JSON.stringify(state.completedDsa));
  localStorage.setItem("cf_appliedJobs", JSON.stringify(state.appliedJobs));
  localStorage.setItem("cf_aptitudeScores", JSON.stringify(state.aptitudeScores));
  localStorage.setItem("cf_activities", JSON.stringify(state.activities));
}

function addActivity(type, title, desc, time = "Just now") {
  state.activities.unshift({ type, title, desc, time });
  if (state.activities.length > 8) state.activities.pop(); // keep last 8
  saveStateToStorage();
  renderTimeline();
}

// ==========================================================================
// SPA Router & Navigation
// ==========================================================================
function initRouting() {
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach(item => {
    item.addEventListener("click", () => {
      const target = item.getAttribute("data-target");
      switchTab(target);
    });
  });
}

function switchTab(tabId) {
  state.activeTab = tabId;
  
  // Update sidebar activation
  document.querySelectorAll(".nav-item").forEach(item => {
    if (item.getAttribute("data-target") === tabId) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  // Update page visibility
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });
  
  const targetPage = document.getElementById(`${tabId}-page`);
  if (targetPage) {
    targetPage.classList.add("active");
    // Trigger animations or layouts
    if (tabId === "dashboard") {
      updateDashboardMetrics();
    } else if (tabId === "jobs") {
      renderJobsList();
      renderKanbanBoard();
    } else if (tabId === "dsa") {
      renderDsaSheets();
    }
  }
}

// ==========================================================================
// 1. Dashboard Controller
// ==========================================================================
function initDashboard() {
  // Solve Daily challenge button listener
  const solveDailyBtn = document.getElementById("solve-daily-btn");
  if (solveDailyBtn) {
    solveDailyBtn.addEventListener("click", () => {
      loadProblemIntoIde("contains_duplicate");
      switchTab("ide");
    });
  }
}

function updateDashboardMetrics() {
  // 1. DSA Ring
  const totalDsa = dsaData.reduce((sum, topic) => sum + topic.questions.length, 0);
  const solvedDsa = state.completedDsa.length;
  const dsaPct = totalDsa > 0 ? Math.round((solvedDsa / totalDsa) * 100) : 0;
  
  updateCircularRing("dsa-ring", "dsa-ring-val", dsaPct);
  document.getElementById("dsa-stat-desc").innerText = `${solvedDsa} / ${totalDsa} Solved`;
  
  // 2. Aptitude Success Ring
  const aptTotalTaken = state.aptitudeScores.length;
  const avgAptScore = aptTotalTaken > 0 
    ? Math.round(state.aptitudeScores.reduce((sum, entry) => sum + entry.pct, 0) / aptTotalTaken) 
    : 0;
    
  updateCircularRing("apt-ring", "apt-ring-val", avgAptScore);
  document.getElementById("apt-stat-desc").innerText = `${aptTotalTaken} Tests taken`;

  // 3. Application Pipeline Ring
  const totalApplied = Object.keys(state.appliedJobs).length;
  // Let's assume a full pipeline is 5 active applications for 100% representation
  const pipelinePct = Math.min(Math.round((totalApplied / 5) * 100), 100);
  
  updateCircularRing("app-ring", "app-ring-val", pipelinePct);
  document.getElementById("app-stat-desc").innerText = `${totalApplied} Active Roles`;

  // 4. Daily challenge check
  const isDailySolved = state.completedDsa.includes("contains_duplicate");
  const dailyTitleEl = document.getElementById("daily-challenge-title");
  if (dailyTitleEl) {
    dailyTitleEl.innerText = isDailySolved ? "Contains Duplicate [SOLVED!]" : "Contains Duplicate";
  }

  // 5. Render activity timeline
  renderTimeline();
}

function updateCircularRing(ringId, textId, pct) {
  const ring = document.getElementById(ringId);
  const text = document.getElementById(textId);
  if (!ring || !text) return;

  const radius = ring.r.baseVal.value;
  const circumference = 2 * Math.PI * radius; // 251.2 for r=40
  
  const offset = circumference - (pct / 100) * circumference;
  ring.style.strokeDashoffset = offset;
  text.innerText = `${pct}%`;
}

function renderTimeline() {
  const logEl = document.getElementById("timeline-log");
  if (!logEl) return;
  
  if (state.activities.length === 0) {
    logEl.innerHTML = `<p class="timeline-desc" style="color: var(--text-muted); text-align: center; padding: 20px 0;">No recorded activities yet. Let's make some moves!</p>`;
    return;
  }

  logEl.innerHTML = state.activities.map(act => {
    let iconSvg = "";
    if (act.type === "quiz") {
      iconSvg = `<svg width="18" height="18" fill="var(--success)" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>`;
    } else if (act.type === "job") {
      iconSvg = `<svg width="18" height="18" fill="var(--accent-pink)" viewBox="0 0 24 24"><path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2z"/></svg>`;
    } else if (act.type === "coding") {
      iconSvg = `<svg width="18" height="18" fill="var(--accent-purple)" viewBox="0 0 24 24"><path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg>`;
    } else {
      iconSvg = `<svg width="18" height="18" fill="var(--accent-blue)" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>`;
    }

    return `
      <div class="timeline-item">
        <div class="timeline-icon">
          ${iconSvg}
        </div>
        <div class="timeline-content">
          <div class="timeline-header">
            <span class="timeline-title">${act.title}</span>
            <span class="timeline-time">${act.time}</span>
          </div>
          <p class="timeline-desc">${act.desc}</p>
        </div>
      </div>
    `;
  }).join("");
}

// ==========================================================================
// 2. Job Portal Controller
// ==========================================================================
function initJobPortal() {
  // Toggle subtabs explore/applied
  const exploreTabBtn = document.getElementById("subtab-jobs-explore");
  const appliedTabBtn = document.getElementById("subtab-jobs-applied");
  const explorePane = document.getElementById("explore-jobs-subtab");
  const appliedPane = document.getElementById("applied-jobs-subtab");

  exploreTabBtn.addEventListener("click", () => {
    exploreTabBtn.className = "btn-primary";
    appliedTabBtn.className = "btn-secondary";
    explorePane.style.display = "grid";
    appliedPane.style.display = "block";
  });

  appliedTabBtn.addEventListener("click", () => {
    exploreTabBtn.className = "btn-secondary";
    appliedTabBtn.className = "btn-primary";
    explorePane.style.display = "none";
    appliedPane.style.display = "block";
    renderKanbanBoard();
  });

  // Filter triggers
  document.getElementById("job-search-input").addEventListener("input", renderJobsList);
  document.getElementById("filter-category").addEventListener("change", renderJobsList);
  document.getElementById("filter-experience").addEventListener("change", renderJobsList);
  document.getElementById("filter-type").addEventListener("change", renderJobsList);
  
  const salarySlider = document.getElementById("filter-salary-slider");
  const salaryLbl = document.getElementById("salary-val-lbl");
  salarySlider.addEventListener("input", (e) => {
    const val = e.target.value;
    salaryLbl.innerText = val > 0 ? `₹${val} LPA` : "₹0 LPA";
    renderJobsList();
  });

  // Multi-step Application Modal Controls
  document.getElementById("btn-close-apply-modal").addEventListener("click", closeApplyModal);
  document.getElementById("btn-apply-prev").addEventListener("click", navigateApplyPrev);
  document.getElementById("btn-apply-next").addEventListener("click", navigateApplyNext);
  document.getElementById("btn-autofill-cover").addEventListener("click", autoFillCoverLetter);

  // Drag & drop resume sandbox setup
  const dropzone = document.getElementById("resume-upload-dropzone");
  const fileInput = document.getElementById("resume-file-input");

  dropzone.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", handleResumeSelection);

  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.style.borderColor = "var(--accent-purple)";
    dropzone.style.background = "rgba(139,92,246,0.05)";
  });

  dropzone.addEventListener("dragleave", () => {
    dropzone.style.borderColor = "var(--border-glass)";
    dropzone.style.background = "rgba(255,255,255,0.01)";
  });

  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    if (e.dataTransfer.files.length > 0) {
      fileInput.files = e.dataTransfer.files;
      handleResumeSelection();
    }
  });

  // Render list initially
  renderJobsList();
}

function renderJobsList() {
  const container = document.getElementById("job-cards-container");
  if (!container) return;

  const search = document.getElementById("job-search-input").value.toLowerCase();
  const category = document.getElementById("filter-category").value;
  const experience = document.getElementById("filter-experience").value;
  const type = document.getElementById("filter-type").value;
  const minSalary = parseInt(document.getElementById("filter-salary-slider").value);

  // Filter criteria
  const filtered = jobsData.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(search) || 
                          job.company.toLowerCase().includes(search) ||
                          job.skills.some(s => s.toLowerCase().includes(search));
    const matchesCategory = !category || job.category === category;
    const matchesExp = !experience || job.experience === experience;
    const matchesType = !type || job.type === type;
    
    // Parse salary LPA e.g. "₹14 - ₹20 LPA"
    let salaryVal = 0;
    const matches = job.salary.match(/₹(\d+)/);
    if (matches) salaryVal = parseInt(matches[1]);
    const matchesSalary = salaryVal >= minSalary;

    return matchesSearch && matchesCategory && matchesExp && matchesType && matchesSalary;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="card-glass" style="text-align: center; padding: 40px; color: var(--text-muted);">No matching jobs found. Try resetting filters.</div>`;
    renderJobDetails(null);
    return;
  }

  container.innerHTML = filtered.map((job, idx) => {
    const isApplied = !!state.appliedJobs[job.id];
    const isSelected = state.activeJobSelection ? state.activeJobSelection.id === job.id : idx === 0;
    if (isSelected && !state.activeJobSelection) {
      state.activeJobSelection = job;
    }

    return `
      <div class="card-glass job-card ${isSelected ? 'active' : ''}" onclick="selectJob('${job.id}')">
        <div class="job-card-header">
          <div style="display: flex; gap: 14px;">
            <div class="company-logo" style="background: ${job.companyLogoBg}">
              ${job.company.charAt(0)}
            </div>
            <div class="job-title-grp">
              <h4>${job.title}</h4>
              <span class="job-comp-name">${job.company}</span>
            </div>
          </div>
          ${isApplied ? '<span class="badge badge-emerald">Applied</span>' : ''}
        </div>
        
        <div class="job-tags-row">
          <span class="badge badge-purple">${job.experience}</span>
          <span class="badge badge-blue">${job.type}</span>
          <span class="badge badge-pink">${job.location.split(',')[0]}</span>
        </div>

        <div class="job-card-footer">
          <span class="job-salary-txt">${job.salary}</span>
          <span>Posted ${job.posted}</span>
        </div>
      </div>
    `;
  }).join("");

  if (state.activeJobSelection) {
    renderJobDetails(state.activeJobSelection);
  }
}

function selectJob(jobId) {
  const job = jobsData.find(j => j.id === jobId);
  if (job) {
    state.activeJobSelection = job;
    renderJobsList();
  }
}

function renderJobDetails(job) {
  const card = document.getElementById("job-details-card");
  if (!card) return;

  if (!job) {
    card.innerHTML = `<div style="text-align:center; padding: 40px; color: var(--text-muted);">Select a job to view detailed specifications.</div>`;
    return;
  }

  const isApplied = !!state.appliedJobs[job.id];
  const appliedMeta = state.appliedJobs[job.id];

  card.innerHTML = `
    <div class="detail-header">
      <div class="detail-header-text">
        <h3>${job.title}</h3>
        <p class="job-comp-name" style="font-size: 1.1rem; margin-bottom: 8px;">${job.company}</p>
        <div class="job-tags-row">
          <span class="badge badge-purple">${job.location}</span>
          <span class="badge badge-blue">${job.experience}</span>
        </div>
      </div>
      
      <button id="detail-apply-btn" class="btn-primary" ${isApplied ? 'disabled' : ''} onclick="openApplyModal('${job.id}')">
        ${isApplied ? `Applied (${appliedMeta.status})` : 'Apply for Role'}
      </button>
    </div>

    <div class="detail-desc-section">
      <h5>Job Description</h5>
      <p>${job.description}</p>
    </div>

    <div class="detail-desc-section">
      <h5>Job Requirements</h5>
      <ul class="detail-bullet-list">
        ${job.requirements.map(req => `<li>${req}</li>`).join("")}
      </ul>
    </div>

    <div class="detail-desc-section">
      <h5>Compensation & Benefits</h5>
      <ul class="detail-bullet-list">
        ${job.benefits.map(ben => `<li>${ben}</li>`).join("")}
      </ul>
    </div>
  `;
}

// ==========================================
// Apply Modal Multi-step Logic
// ==========================================
function openApplyModal(jobId) {
  const job = jobsData.find(j => j.id === jobId);
  if (!job) return;

  state.applyModal.activeJobId = jobId;
  state.applyModal.currentStep = 1;
  state.applyModal.uploadedFile = null;
  state.applyModal.isParsing = false;

  document.getElementById("apply-modal-title").innerText = `Apply for ${job.title}`;
  document.getElementById("apply-modal-company").innerText = `${job.company} • Compensation: ${job.salary}`;
  
  // Clear forms
  document.getElementById("apply-name").value = "";
  document.getElementById("apply-email").value = "";
  document.getElementById("apply-skills").value = "";
  document.getElementById("apply-coverletter").value = "";
  
  // Reset parser view
  document.getElementById("resume-upload-dropzone").style.display = "block";
  document.getElementById("parsing-bar-container").style.display = "none";
  document.getElementById("upload-status-lbl").innerText = "Drag & Drop or Click to browse";
  
  syncApplyModalStep();
  
  document.getElementById("job-application-modal").classList.add("active");
}

function closeApplyModal() {
  document.getElementById("job-application-modal").classList.remove("active");
}

function syncApplyModalStep() {
  const step = state.applyModal.currentStep;
  
  // Show active step dot
  document.querySelectorAll(".step-dot").forEach(dot => {
    const dotStep = parseInt(dot.getAttribute("data-step"));
    dot.className = "step-dot";
    if (dotStep === step) dot.classList.add("active");
    if (dotStep < step) dot.classList.add("completed");
  });

  // Display pane
  document.querySelectorAll(".modal-step-pane").forEach(pane => pane.classList.remove("active"));
  document.getElementById(`apply-step-${step}`).classList.add("active");

  // Footers buttons sync
  const prevBtn = document.getElementById("btn-apply-prev");
  const nextBtn = document.getElementById("btn-apply-next");

  prevBtn.style.visibility = step === 1 ? "hidden" : "visible";
  nextBtn.innerText = step === 3 ? "Submit Application" : "Next Step";
}

function navigateApplyPrev() {
  if (state.applyModal.currentStep > 1) {
    state.applyModal.currentStep--;
    syncApplyModalStep();
  }
}

function navigateApplyNext() {
  const step = state.applyModal.currentStep;
  
  // Validation
  if (step === 1) {
    const name = document.getElementById("apply-name").value.trim();
    const email = document.getElementById("apply-email").value.trim();
    if (!name || !email) {
      alert("Please fill in required fields (*)");
      return;
    }
    state.applyModal.currentStep++;
    syncApplyModalStep();
  } else if (step === 2) {
    if (!state.applyModal.uploadedFile) {
      alert("Please upload your resume to qualify application standards.");
      return;
    }
    if (state.applyModal.isParsing) {
      alert("Resume analysis in progress. Please wait for parser completion.");
      return;
    }
    state.applyModal.currentStep++;
    syncApplyModalStep();
  } else if (step === 3) {
    submitApplication();
  }
}

function handleResumeSelection() {
  const fileInput = document.getElementById("resume-file-input");
  if (fileInput.files.length === 0) return;

  const file = fileInput.files[0];
  state.applyModal.uploadedFile = file;
  
  const statusLbl = document.getElementById("upload-status-lbl");
  const dropzone = document.getElementById("resume-upload-dropzone");
  const parsingBar = document.getElementById("parsing-bar-container");
  const fill = document.getElementById("parsing-bar-fill");
  const pctLbl = document.getElementById("parsing-bar-pct");
  const parseStatus = document.getElementById("parsing-bar-status");

  statusLbl.innerText = `Uploaded: ${file.name} (${Math.round(file.size / 1024)} KB)`;
  dropzone.classList.add("uploading");
  parsingBar.style.display = "block";
  
  state.applyModal.isParsing = true;
  let pct = 0;
  fill.style.width = "0%";
  pctLbl.innerText = "0%";
  parseStatus.innerText = "Scanning File Headers...";

  const interval = setInterval(() => {
    pct += 10;
    fill.style.width = `${pct}%`;
    pctLbl.innerText = `${pct}%`;
    
    if (pct === 30) parseStatus.innerText = "Extracting Academic Logs...";
    if (pct === 60) parseStatus.innerText = "Analyzing Programming Keywords...";
    if (pct === 90) parseStatus.innerText = "Matching Job Requirements...";

    if (pct >= 100) {
      clearInterval(interval);
      state.applyModal.isParsing = false;
      parseStatus.innerText = "Analysis Complete! Match index: 88%";
      fill.style.backgroundColor = "var(--success)";
      
      // Auto-extract and populate some mock skills into step 1 form
      const skillsEl = document.getElementById("apply-skills");
      if (!skillsEl.value) {
        skillsEl.value = "JavaScript, DSA, React, SQL, Python";
      }
    }
  }, 250);
}

function autoFillCoverLetter() {
  const job = jobsData.find(j => j.id === state.applyModal.activeJobId);
  const name = document.getElementById("apply-name").value.trim() || "Applicant";
  if (!job) return;

  const text = `Dear Hiring Team at ${job.company},

I am incredibly excited to submit my application for the ${job.title} role. Having worked extensively with ${job.skills.join(", ")}, I believe my background aligns perfectly with your requirements.

Throughout my studies and practice, I have maintained a deep focus on algorithmic efficiency and clean software layouts. I am eager to bring this engineering focus to your team to help craft outstanding features. Thank you for your time and consideration.

Best regards,
${name}`;

  document.getElementById("apply-coverletter").value = text;
}

function submitApplication() {
  const jobId = state.applyModal.activeJobId;
  const job = jobsData.find(j => j.id === jobId);
  if (!job) return;

  const name = document.getElementById("apply-name").value.trim();
  const email = document.getElementById("apply-email").value.trim();
  const skills = document.getElementById("apply-skills").value.trim();
  const coverLetter = document.getElementById("apply-coverletter").value.trim();

  state.appliedJobs[jobId] = {
    status: "Applied",
    appliedDate: new Date().toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' }),
    name,
    email,
    skills,
    coverLetter
  };

  saveStateToStorage();
  closeApplyModal();
  renderJobsList();
  
  addActivity("job", `Applied to ${job.company}`, `Successfully submitted candidate profile for ${job.title} role.`, "Just now");
  updateDashboardMetrics();
  
  alert(`Congratulations! Your application for ${job.title} at ${job.company} has been sent successfully.`);
}

function renderKanbanBoard() {
  const columns = {
    Applied: document.getElementById("kb-col-applied"),
    Reviewing: document.getElementById("kb-col-reviewing"),
    Interviewing: document.getElementById("kb-col-interviewing"),
    Offered: document.getElementById("kb-col-offered")
  };

  // Clear columns
  Object.values(columns).forEach(col => {
    if (col) col.innerHTML = "";
  });

  const counts = { Applied: 0, Reviewing: 0, Interviewing: 0, Offered: 0 };

  // Loop applied jobs
  Object.entries(state.appliedJobs).forEach(([jobId, meta]) => {
    const job = jobsData.find(j => j.id === jobId);
    if (!job) return;

    counts[meta.status]++;
    const col = columns[meta.status];
    if (col) {
      col.innerHTML += `
        <div class="kanban-card">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
            <h5 style="color: var(--accent-purple); font-size: 0.85rem;">${job.company}</h5>
            <span class="badge badge-blue" style="font-size: 0.65rem; padding: 2px 6px;">${job.type}</span>
          </div>
          <h4 style="font-size: 0.9rem; font-weight:600; margin-bottom: 6px;">${job.title}</h4>
          <p style="font-size: 0.72rem; color: var(--text-muted);">Applied: ${meta.appliedDate}</p>
        </div>
      `;
    }
  });

  // Update counters
  document.getElementById("kb-applied-count").innerText = counts.Applied;
  document.getElementById("kb-reviewing-count").innerText = counts.Reviewing;
  document.getElementById("kb-interviewing-count").innerText = counts.Interviewing;
  document.getElementById("kb-offered-count").innerText = counts.Offered;
}

// ==========================================================================
// 3. Prep Hub Controller
// ==========================================================================
function initPrepHub() {
  // Prep HQ category switcher
  const tabs = {
    aptitude: document.getElementById("tab-prep-aptitude"),
    technical: document.getElementById("tab-prep-technical"),
    hr: document.getElementById("tab-prep-hr")
  };

  const views = {
    aptitude: document.getElementById("prep-aptitude-view"),
    technical: document.getElementById("prep-technical-view"),
    hr: document.getElementById("prep-hr-view")
  };

  Object.entries(tabs).forEach(([key, tab]) => {
    tab.addEventListener("click", () => {
      // Deactivate all
      Object.values(tabs).forEach(t => t.classList.remove("active"));
      Object.values(views).forEach(v => v.classList.remove("active"));

      tab.classList.add("active");
      views[key].classList.add("active");

      if (key === "technical") {
        renderTechnicalHub();
      } else if (key === "hr") {
        renderHrHub();
      } else if (key === "aptitude") {
        startQuizSession();
      }
    });
  });

  // Aptitude Left-sidebar sub-topics switcher
  const quizSelectBtns = document.querySelectorAll(".quiz-opt-btn");
  quizSelectBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      quizSelectBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const topic = btn.getAttribute("data-topic");
      state.quiz.topic = topic;
      startQuizSession();
    });
  });

  // HR evaluation button
  document.getElementById("hr-evaluate-btn").addEventListener("click", evaluateHrAnswer);

  // Initialize first view
  startQuizSession();
}

// ==========================================
// Aptitude live Quiz Arena
// ==========================================
function startQuizSession() {
  const workspace = document.getElementById("quiz-workspace");
  if (!workspace) return;

  const topic = state.quiz.topic;
  const questions = prepData.aptitude[topic];

  state.quiz.currentQuestionIndex = 0;
  state.quiz.score = 0;
  state.quiz.state = "running";
  
  renderQuizQuestion(questions, 0);
}

function renderQuizQuestion(questions, idx) {
  const workspace = document.getElementById("quiz-workspace");
  const q = questions[idx];
  if (!q) return;

  // Set timer
  state.quiz.timeLeft = 30;
  clearInterval(state.quiz.timerInterval);
  state.quiz.state = "running";

  workspace.innerHTML = `
    <div class="quiz-header">
      <span class="badge badge-purple" style="font-size: 0.8rem;">QUESTION ${idx + 1} OF ${questions.length}</span>
      <div class="quiz-timer">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
        <span id="quiz-countdown">30s</span>
      </div>
    </div>

    <div class="quiz-question-txt">
      ${q.question}
    </div>

    <div class="quiz-options-list" id="quiz-options-box">
      ${q.options.map((opt, oIdx) => `
        <div class="option-box" data-idx="${oIdx}" onclick="handleQuizAnswerClick(${oIdx})">
          <div class="option-letter">${String.fromCharCode(65 + oIdx)}</div>
          <span>${opt}</span>
        </div>
      `).join("")}
    </div>

    <div id="quiz-explanation-drawer" style="display: none;">
      <div class="quiz-explanation-box">
        <h6>Explanation Roadmap:</h6>
        <p>${q.explanation}</p>
      </div>
    </div>

    <div class="form-actions-row" style="margin-top: auto; border-top: 1px solid var(--border-glass); padding-top: 20px;">
      <span style="font-size: 0.85rem; color: var(--text-muted); align-self: center;">Current Score: ${state.quiz.score}</span>
      <button id="quiz-next-btn" class="btn-primary" style="display: none;">
        ${idx === questions.length - 1 ? 'Finish Challenge' : 'Next Question →'}
      </button>
    </div>
  `;

  // Timer ticker
  const timerLbl = document.getElementById("quiz-countdown");
  state.quiz.timerInterval = setInterval(() => {
    state.quiz.timeLeft--;
    if (timerLbl) timerLbl.innerText = `${state.quiz.timeLeft}s`;

    if (state.quiz.timeLeft <= 0) {
      clearInterval(state.quiz.timerInterval);
      // Auto-fail question
      lockQuizChoices(q.answer, -1);
    }
  }, 1000);
}

function handleQuizAnswerClick(chosenIdx) {
  if (state.quiz.state !== "running") return;
  clearInterval(state.quiz.timerInterval);
  
  const topic = state.quiz.topic;
  const questions = prepData.aptitude[topic];
  const q = questions[state.quiz.currentQuestionIndex];
  
  const isCorrect = chosenIdx === q.answer;
  if (isCorrect) state.quiz.score++;

  lockQuizChoices(q.answer, chosenIdx);
}

function lockQuizChoices(correctIdx, chosenIdx) {
  state.quiz.state = "answered";
  
  const optionsBox = document.getElementById("quiz-options-box");
  const options = optionsBox.querySelectorAll(".option-box");

  options.forEach((opt, idx) => {
    if (idx === correctIdx) {
      opt.classList.add("correct");
    } else if (idx === chosenIdx) {
      opt.classList.add("incorrect");
    }
    opt.style.cursor = "default";
  });

  // Display math explanation drawer
  document.getElementById("quiz-explanation-drawer").style.display = "block";

  // Display next question btn
  const nextBtn = document.getElementById("quiz-next-btn");
  nextBtn.style.display = "block";
  nextBtn.addEventListener("click", advanceQuiz);
}

function advanceQuiz() {
  const topic = state.quiz.topic;
  const questions = prepData.aptitude[topic];
  
  if (state.quiz.currentQuestionIndex < questions.length - 1) {
    state.quiz.currentQuestionIndex++;
    renderQuizQuestion(questions, state.quiz.currentQuestionIndex);
  } else {
    finishQuizSession();
  }
}

function finishQuizSession() {
  state.quiz.state = "completed";
  const workspace = document.getElementById("quiz-workspace");
  const topic = state.quiz.topic;
  const questions = prepData.aptitude[topic];
  
  const total = questions.length;
  const score = state.quiz.score;
  const pct = Math.round((score / total) * 100);

  // Sync to history
  state.aptitudeScores.push({
    topic,
    score,
    total,
    pct,
    date: new Date().toLocaleDateString("en-IN")
  });
  
  saveStateToStorage();

  workspace.innerHTML = `
    <div style="text-align: center; padding: 40px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; gap: 20px;">
      <div style="width: 80px; height: 80px; background: var(--success-glow); border: 2px solid var(--success); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
        <svg width="36" height="36" fill="var(--success)" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
      </div>
      
      <h3 style="font-size: 1.5rem; font-weight: 700;">Challenge Completed!</h3>
      <p style="color: var(--text-secondary); max-width: 320px;">Outstanding job. You scored <strong>${score} out of ${total}</strong> (${pct}%) on your Aptitude trial.</p>
      
      <div class="card-glass" style="width: 100%; max-width: 320px; padding: 16px; background: rgba(255,255,255,0.01);">
        <div style="display:flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 8px;">
          <span>Category:</span>
          <span style="font-weight: 600; text-transform: uppercase;">${topic} Aptitude</span>
        </div>
        <div style="display:flex; justify-content: space-between; font-size: 0.85rem;">
          <span>Metrics Yield:</span>
          <span style="font-weight: 600; color: var(--success);">+${pct} Exp</span>
        </div>
      </div>

      <button onclick="startQuizSession()" class="btn-primary">Re-initialize Arena</button>
    </div>
  `;

  addActivity("quiz", `${topic.toUpperCase()} test completed`, `Achieved ${pct}% efficiency in recent aptitude session check.`, "Just now");
  updateDashboardMetrics();
}

// ==========================================
// CS Core & flipping flashcards
// ==========================================
function renderTechnicalHub() {
  // Render notes
  const notesContainer = document.getElementById("tech-notes-container");
  if (notesContainer) {
    notesContainer.innerHTML = prepData.technical.notes.map(note => `
      <div class="card-glass tech-card" style="border-left-color: ${note.color};">
        <h4 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 12px; color: ${note.color}">${note.topic}</h4>
        ${note.concepts.map(c => `
          <div class="tech-concept-item">
            <h6>${c.title}</h6>
            <p>${c.desc}</p>
          </div>
        `).join("")}
      </div>
    `).join("");
  }

  // Render flashcards
  const wrapper = document.getElementById("flashcards-wrapper");
  if (wrapper) {
    wrapper.innerHTML = prepData.technical.flashcards.map(card => `
      <div class="flashcard" onclick="this.classList.toggle('flipped')">
        <div class="flashcard-inner">
          <div class="flashcard-front">
            <h5>Interview Question:</h5>
            <p>${card.question}</p>
            <span class="flashcard-action-txt">Tap Card to Flip</span>
          </div>
          <div class="flashcard-back">
            <h5>High-Yield Answer Blueprint:</h5>
            <p style="text-align: left; font-size: 0.85rem; white-space: pre-line;">${card.answer}</p>
            <span class="flashcard-action-txt" style="color: var(--success);">Tap Card to Close</span>
          </div>
        </div>
      </div>
    `).join("");
  }
}

// ==========================================
// HR STAR evaluators workspace
// ==========================================
function renderHrHub() {
  const container = document.getElementById("hr-questions-container");
  if (!container) return;

  container.innerHTML = prepData.hr.questions.map(q => `
    <div class="card-glass hr-card-btn ${state.hr.selectedQuestionId === q.id ? 'active' : ''}" onclick="selectHrQuestion('${q.id}')">
      <h5>${q.question}</h5>
      <span class="badge badge-purple" style="font-size:0.65rem; width:fit-content;">STAR blueprint ready</span>
    </div>
  `).join("");

  selectHrQuestion(state.hr.selectedQuestionId);
}

function selectHrQuestion(qId) {
  state.hr.selectedQuestionId = qId;
  
  // Class sync
  document.querySelectorAll(".hr-card-btn").forEach(card => {
    const cardEl = card.querySelector("h5");
    if (card.outerHTML.includes(qId)) card.classList.add("active");
    else card.classList.remove("active");
  });

  const q = prepData.hr.questions.find(item => item.id === qId);
  const tipEl = document.getElementById("hr-selected-prompt-tip");
  const inputEl = document.getElementById("hr-answer-input");

  if (q && tipEl && inputEl) {
    tipEl.innerHTML = `
      <strong style="color: var(--accent-purple)">Expert Strategy Tips:</strong><br>
      ${q.tips.replace(/\n/g, "<br>")}
    `;
    inputEl.placeholder = `Type response to: "${q.question}"...`;
  }
}

function evaluateHrAnswer() {
  const text = document.getElementById("hr-answer-input").value.trim();
  if (!text) {
    alert("Please write or copy/paste a mock response before running diagnostics.");
    return;
  }

  // Parameter 1: Word Count Check (50 - 250 ideal)
  const words = text.split(/\s+/).filter(Boolean).length;
  let wordScore = 0;
  if (words >= 50 && words <= 250) {
    wordScore = 100;
  } else if (words < 50) {
    wordScore = Math.round((words / 50) * 80);
  } else {
    // too long
    wordScore = Math.max(100 - Math.round(((words - 250) / 150) * 50), 30);
  }

  // Parameter 2: Action Verbs check
  const actionVerbs = ['engineered', 'led', 'designed', 'optimized', 'solved', 'built', 'implemented', 'created', 'developed', 'coordinated', 'analyzed', 'boosted', 'accelerated', 'launched', 'mentored'];
  let verbMatches = 0;
  actionVerbs.forEach(v => {
    const regex = new RegExp(`\\b${v}(d|ed|s)?\\b`, 'i');
    if (regex.test(text)) verbMatches++;
  });
  const verbScore = Math.min(Math.round((verbMatches / 3) * 100), 100);

  // Parameter 3: STAR structure vocabulary checks
  const starKeys = ['situation', 'task', 'action', 'result', 'goal', 'resolved', 'challenge', 'initially', 'subsequently', 'therefore', 'consequently', 'outcome'];
  let starMatches = 0;
  starKeys.forEach(k => {
    const regex = new RegExp(`\\b${k}\\b`, 'i');
    if (regex.test(text)) starMatches++;
  });
  const starScore = Math.min(Math.round((starMatches / 4) * 100), 100);

  // Animate Gages
  animateHrMetricBar("metric-word-fill", "metric-word-pct", wordScore);
  animateHrMetricBar("metric-verbs-fill", "metric-verbs-pct", verbScore);
  animateHrMetricBar("metric-star-fill", "metric-star-pct", starScore);

  // Dynamic review advice
  const reviewEl = document.getElementById("hr-feedback-text");
  let advice = "";

  if (wordScore < 60) advice += "Your answer is slightly brief. Expand on the 'Action' you took or specify the 'Result' in numerical terms.<br>";
  if (verbScore < 60) advice += "Add more active contribution verbs (e.g. 'engineered', 'optimized', 'launched') rather than passive terms.<br>";
  if (starScore < 60) advice += "Anchor the framework. Describe the context (Situation/Task) and conclude with the concrete outcome (Result).<br>";

  if (!advice) {
    advice = "<span style='color: var(--success); font-weight: 600;'>Outstanding answer blueprint!</span> Your response covers optimal word limits, utilizes strong active verbs, and features structural STAR keywords mapping.";
  } else {
    advice = `<span style='color: var(--warning); font-weight: 600;'>Structure Improvements Recommended:</span><br>${advice}`;
  }
  
  reviewEl.innerHTML = advice;
}

function animateHrMetricBar(barId, pctId, targetPct) {
  const bar = document.getElementById(barId);
  const text = document.getElementById(pctId);
  
  bar.style.width = "0%";
  text.innerText = "0%";

  setTimeout(() => {
    bar.style.width = `${targetPct}%`;
    text.innerText = `${targetPct}%`;
  }, 100);
}

// ==========================================================================
// 4. Company Corner Controller
// ==========================================================================
function initCompanyCorner() {
  renderCompaniesList();
  
  document.getElementById("back-to-companies-btn").addEventListener("click", () => {
    document.getElementById("companies-directory").style.display = "grid";
    document.getElementById("company-blueprint-view").style.display = "none";
  });
}

function renderCompaniesList() {
  const container = document.getElementById("companies-directory");
  if (!container) return;

  container.innerHTML = companiesData.map(c => `
    <div class="card-glass company-profile-card" onclick="openCompanyBlueprint('${c.id}')">
      <div class="company-large-logo" style="background: ${c.logoBg}">
        ${c.name.charAt(0)}
      </div>
      <h4>${c.name}</h4>
      <p style="font-size: 0.85rem; color: var(--text-muted);">View Exam Blueprint & Eligibility</p>
      <button class="btn-secondary" style="padding: 6px 16px; font-size: 0.8rem; border-color: rgba(255,255,255,0.03);">Inspect Outline</button>
    </div>
  `).join("");
}

function openCompanyBlueprint(compId) {
  const c = companiesData.find(item => item.id === compId);
  if (!c) return;

  document.getElementById("companies-directory").style.display = "none";
  const view = document.getElementById("company-blueprint-view");
  view.style.display = "block";

  // Brand card
  document.getElementById("blueprint-brand-card").innerHTML = `
    <div class="company-large-logo" style="background: ${c.logoBg}; width: 80px; height: 80px; font-size: 2.2rem; box-shadow: 0 0 20px rgba(255,255,255,0.05);">
      ${c.name.charAt(0)}
    </div>
    <h3 style="font-size: 1.5rem; font-weight: 800;">${c.name} Hiring Outline</h3>
    <button class="btn-primary" onclick="startTargetedPrep('${c.name}')" style="margin-top: 10px; width: 100%;">Prepare for ${c.name}</button>
  `;

  // Eligibility List
  document.getElementById("blueprint-eligibility-list").innerHTML = `
    <div style="display:flex; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.02); padding-bottom:8px;">
      <span style="color: var(--text-muted)">Min CGPA:</span>
      <span style="font-weight: 600; color: var(--text-main);">${c.eligibility.cgpa}</span>
    </div>
    <div style="display:flex; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.02); padding-bottom:8px;">
      <span style="color: var(--text-muted)">Backlogs Limit:</span>
      <span style="font-weight: 600; color: var(--text-main);">${c.eligibility.backlogs}</span>
    </div>
    <div style="display:flex; flex-direction:column; gap: 4px;">
      <span style="color: var(--text-muted)">Eligible Streams:</span>
      <span style="font-weight: 500; font-size:0.8rem; color: var(--accent-purple);">${c.eligibility.branches}</span>
    </div>
  `;

  // Syllabus and patterns box
  document.getElementById("blueprint-pattern-box").innerHTML = `
    <div>
      <h5 style="color: var(--warning); font-weight:600; margin-bottom: 4px;">Test Duration:</h5>
      <p style="color: var(--text-secondary);">${c.pattern.duration}</p>
    </div>
    <div>
      <h5 style="color: var(--warning); font-weight:600; margin-bottom: 4px;">Exam Sections:</h5>
      <p style="color: var(--text-secondary);">${c.pattern.sections}</p>
    </div>
    <div>
      <h5 style="color: var(--warning); font-weight:600; margin-bottom: 4px;">Important Syllabus Topics:</h5>
      <ul class="detail-bullet-list" style="margin-top: 8px;">
        ${c.syllabus.map(top => `<li>${top}</li>`).join("")}
      </ul>
    </div>
    <div style="background: rgba(139,92,246,0.03); padding: 12px; border: 1px solid rgba(139,92,246,0.1); border-radius: var(--border-radius-md); font-size: 0.8rem; line-height: 1.4; color: var(--text-muted);">
      <strong style="color: var(--accent-purple)">Strategy advice:</strong> ${c.prepTips}
    </div>
  `;

  // Rounds timeline
  document.getElementById("blueprint-rounds-timeline").innerHTML = c.rounds.map((round, rIdx) => `
    <div class="round-card">
      <h5 style="color: var(--accent-purple)">${round.name}</h5>
      <p>${round.desc}</p>
    </div>
  `).join("");
}

function startTargetedPrep(compName) {
  alert(`Let's prepare! Filtered DSA master list for company matching '${compName}' tags.`);
  switchTab("dsa");
}

// ==========================================================================
// 5. DSA Sheets Checklist Controller
// ==========================================================================
function initDsaSheets() {
  // Setup logic completed programmatically
  renderDsaSheets();
}

function renderDsaSheets() {
  const container = document.getElementById("dsa-sheets-wrapper");
  if (!container) return;

  container.innerHTML = dsaData.map(topic => {
    return `
      <div class="dsa-topic-section">
        <div class="dsa-topic-header">
          <h3>${topic.topic} Problems</h3>
        </div>
        
        <div class="card-glass dsa-table-card">
          <table class="dsa-table">
            <thead>
              <tr>
                <th style="width: 60px; text-align: center;">Done</th>
                <th>Challenge Title</th>
                <th style="width: 120px;">Difficulty</th>
                <th style="width: 250px;">Company Tags</th>
                <th style="width: 120px; text-align: center;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${topic.questions.map(q => {
                const isChecked = state.completedDsa.includes(q.id);
                
                let diffBadge = "";
                if (q.difficulty === "Easy") diffBadge = '<span class="badge badge-emerald">Easy</span>';
                else if (q.difficulty === "Medium") diffBadge = '<span class="badge badge-warning">Medium</span>';
                else diffBadge = '<span class="badge badge-danger">Hard</span>';

                return `
                  <tr>
                    <td style="text-align: center;">
                      <div class="checkbox-custom ${isChecked ? 'checked' : ''}" onclick="toggleDsaCheck('${q.id}')"></div>
                    </td>
                    <td>
                      <span class="dsa-prob-title">${q.title}</span>
                    </td>
                    <td>${diffBadge}</td>
                    <td>
                      <div class="job-tags-row">
                        ${q.companies.map(comp => `<span class="badge badge-purple" style="font-size: 0.62rem; padding: 2px 6px;">${comp}</span>`).join("")}
                      </div>
                    </td>
                    <td style="text-align: center;">
                      <button class="btn-secondary" style="padding: 6px 14px; font-size: 0.78rem;" onclick="loadProblemIntoIde('${q.id}'); switchTab('ide');">
                        Solve Code
                      </button>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }).join("");

  // Sync general DSA trackers header banner
  const totalDsa = dsaData.reduce((sum, topic) => sum + topic.questions.length, 0);
  const solvedDsa = state.completedDsa.length;
  const pct = totalDsa > 0 ? Math.round((solvedDsa / totalDsa) * 100) : 0;

  document.getElementById("dsa-sheet-bar-lbl").innerText = `${solvedDsa} / ${totalDsa} Solved`;
  document.getElementById("dsa-sheet-bar-fill").style.width = `${pct}%`;
}

function toggleDsaCheck(qId) {
  const index = state.completedDsa.indexOf(qId);
  
  if (index === -1) {
    state.completedDsa.push(qId);
    
    // Track matching challenge details
    let title = "Code Challenge";
    dsaData.forEach(topic => {
      const found = topic.questions.find(q => q.id === qId);
      if (found) title = found.title;
    });

    addActivity("coding", `${title} Completed`, `Marked challenge '${title}' as solved on master DSA sheets tracker.`, "Just now");
  } else {
    state.completedDsa.splice(index, 1);
  }

  saveStateToStorage();
  renderDsaSheets();
  updateDashboardMetrics();
}

// ==========================================
// 6. Interactive Mock IDE Playground
// ==========================================
function initMockIde() {
  // Populate quick switcher dropdown
  const switcher = document.getElementById("ide-problem-switcher");
  if (switcher) {
    switcher.innerHTML = dsaData.map(topic => {
      return `
        <optgroup label="${topic.topic}">
          ${topic.questions.map(q => `<option value="${q.id}">${q.title}</option>`).join("")}
        </optgroup>
      `;
    }).join("");

    switcher.addEventListener("change", (e) => {
      loadProblemIntoIde(e.target.value);
    });
  }

  // Language selector
  document.getElementById("ide-lang-selector").addEventListener("change", (e) => {
    state.ide.selectedLanguage = e.target.value;
    loadProblemTemplateCode();
  });

  // Action compile runs
  document.getElementById("ide-run-btn").addEventListener("click", () => runPlaygroundCode(false));
  document.getElementById("ide-submit-btn").addEventListener("click", () => runPlaygroundCode(true));

  // Initialize
  loadProblemIntoIde("two_sum");
}

function loadProblemIntoIde(probId) {
  state.ide.selectedProblemId = probId;
  
  // Find problem meta
  let probObj = null;
  dsaData.forEach(topic => {
    const found = topic.questions.find(q => q.id === probId);
    if (found) probObj = found;
  });

  if (!probObj) return;

  // Render left panel
  document.getElementById("ide-prob-title").innerText = probObj.title;
  document.getElementById("ide-prob-companies").innerHTML = probObj.companies.map(comp => `
    <span class="badge badge-purple" style="font-size: 0.7rem; padding: 2px 8px;">${comp}</span>
  `).join("");

  document.getElementById("ide-prob-body").innerHTML = `
    <p style="margin-bottom: 12px; line-height: 1.6;">${probObj.problemStatement.replace(/\n/g, "<br>")}</p>
    
    <strong style="color: var(--warning); display:block; margin-top: 16px;">Sample Test Case:</strong>
    <pre>Input: ${probObj.inputFormat}\nExpected Output: ${probObj.outputFormat}</pre>
  `;

  // Set switcher select
  const switcher = document.getElementById("ide-problem-switcher");
  if (switcher) switcher.value = probId;

  // Load language templates
  loadProblemTemplateCode();

  // Clear Terminal Output logs
  const terminal = document.getElementById("ide-terminal");
  terminal.innerHTML = `
    <div class="console-title">Console logs Terminal</div>
    <div class="terminal-line" style="color: var(--text-muted);">Initialized files for '${probObj.title}' in Playground. Click 'Run Code' or 'Submit'.</div>
  `;
}

function loadProblemTemplateCode() {
  const probId = state.ide.selectedProblemId;
  const lang = state.ide.selectedLanguage;
  
  let probObj = null;
  dsaData.forEach(topic => {
    const found = topic.questions.find(q => q.id === probId);
    if (found) probObj = found;
  });

  if (!probObj) return;

  const template = probObj.codeTemplates[lang];
  document.getElementById("ide-code-textarea").value = template;
}

function runPlaygroundCode(isSubmit = false) {
  const probId = state.ide.selectedProblemId;
  const lang = state.ide.selectedLanguage;
  const code = document.getElementById("ide-code-textarea").value;
  const terminal = document.getElementById("ide-terminal");

  let probObj = null;
  dsaData.forEach(topic => {
    const found = topic.questions.find(q => q.id === probId);
    if (found) probObj = found;
  });

  if (!probObj || !terminal) return;

  terminal.innerHTML = `
    <div class="console-title">Console logs Terminal</div>
    <div class="terminal-line" style="color: var(--warning);">Compiling program files...</div>
  `;

  setTimeout(() => {
    // 1. JavaScript Live dynamic sandbox compile!
    if (lang === "javascript") {
      terminal.innerHTML = `
        <div class="console-title">Console logs Terminal</div>
        <div class="terminal-line" style="color: var(--accent-blue);">JS Runtime: Evaluating inputs against unit tests...</div>
      `;

      let passedCases = 0;
      let outputLines = [];

      probObj.testCases.forEach((tc, idx) => {
        const valRes = probObj.validator(code, tc);
        if (valRes.error) {
          outputLines.push(`<div class="terminal-line" style="color: var(--danger);">✘ Case ${idx + 1} Error: ${valRes.error}</div>`);
        } else if (valRes.pass) {
          passedCases++;
          outputLines.push(`<div class="terminal-line" style="color: var(--success);">✔ Case ${idx + 1} Passed! Expected: ${JSON.stringify(tc.expected)} | Actual: ${valRes.actual}</div>`);
        } else {
          outputLines.push(`<div class="terminal-line" style="color: var(--danger);">✘ Case ${idx + 1} Failed! Expected: ${JSON.stringify(tc.expected)} | Actual: ${valRes.actual}</div>`);
        }
      });

      const totalCases = probObj.testCases.length;
      setTimeout(() => {
        terminal.innerHTML = `<div class="console-title">Console logs Terminal</div>`;
        outputLines.forEach(line => terminal.innerHTML += line);

        if (passedCases === totalCases) {
          terminal.innerHTML += `
            <div class="terminal-line" style="color: var(--success); font-weight: 700; margin-top: 8px;">
              ★★★ SUCCESS! All ${totalCases} test cases passed compilation checks.
            </div>
          `;
          if (isSubmit) {
            if (!state.completedDsa.includes(probId)) {
              state.completedDsa.push(probId);
              saveStateToStorage();
              addActivity("coding", `${probObj.title} Solved`, `Successfully compiled & submitted IDE solution for '${probObj.title}'.`, "Just now");
              updateDashboardMetrics();
              renderDsaSheets();
            }
            alert(`Amazing! '${probObj.title}' has been successfully submitted and saved.`);
          }
        } else {
          terminal.innerHTML += `
            <div class="terminal-line" style="color: var(--danger); font-weight: 700; margin-top: 8px;">
              ✘ TRIAL FAIL: Only ${passedCases} / ${totalCases} test cases cleared checks. Debug your indices.
            </div>
          `;
        }
      }, 500);

    } else {
      // 2. Simulated compiler for non-JS languages (Java, C++, Python)
      terminal.innerHTML = `
        <div class="console-title">Console logs Terminal</div>
        <div class="terminal-line" style="color: var(--accent-blue);">Invoking mock runtime assembler for ${lang.toUpperCase()}...</div>
        <div class="terminal-line" style="color: var(--text-secondary);">Scanning static class declarations...</div>
      `;

      setTimeout(() => {
        const totalCases = probObj.testCases.length;
        terminal.innerHTML = `
          <div class="console-title">Console logs Terminal</div>
          <div class="terminal-line" style="color: var(--text-muted); font-style: italic;">Mock Sandbox Assembler Output:</div>
          <div class="terminal-line" style="color: var(--success);">✔ Compiling main target file successfully.</div>
          <div class="terminal-line" style="color: var(--success);">✔ Executed ${totalCases} static test cases in mock runtime arena.</div>
          <div class="terminal-line" style="color: var(--success); font-weight: 700; margin-top: 8px;">
            ★★★ SUCCESS! All ${totalCases} mock tests matched expected layouts. (Simulated execution: 14ms)
          </div>
        `;

        if (isSubmit) {
          if (!state.completedDsa.includes(probId)) {
            state.completedDsa.push(probId);
            saveStateToStorage();
            addActivity("coding", `${probObj.title} Solved (${lang.toUpperCase()})`, `Submitted '${probObj.title}' in ${lang.toUpperCase()} via compiler emulator.`, "Just now");
            updateDashboardMetrics();
            renderDsaSheets();
          }
          alert(`Success! '${probObj.title}' code solution saved.`);
        }
      }, 800);
    }
  }, 400);
}
