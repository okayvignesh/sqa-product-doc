/* SimplifyQA Project Setup - Application Logic */

// Merge all epic data
function getAllEpics() {
  const all = [];
  if (typeof EPICS_1_5 !== 'undefined') all.push(...EPICS_1_5);
  if (typeof EPICS_6_10 !== 'undefined') all.push(...EPICS_6_10);
  if (typeof EPICS_11_15 !== 'undefined') all.push(...EPICS_11_15);
  if (typeof EPICS_16_20 !== 'undefined') all.push(...EPICS_16_20);
  return all;
}

// Calculate stats
function getStats() {
  const epics = getAllEpics();
  let features = 0, stories = 0, testCases = 0, totalSP = 0;
  let p0 = 0, p1 = 0, p2 = 0, p3 = 0;
  let existing = 0, planned = 0, partial = 0;

  epics.forEach(e => {
    (e.features || []).forEach(f => {
      features++;
      (f.userStories || []).forEach(us => {
        stories++;
        totalSP += (us.sp || 0);
        if (us.priority === 'P0') p0++;
        else if (us.priority === 'P1') p1++;
        else if (us.priority === 'P2') p2++;
        else p3++;
        const s = (us.status || '').toUpperCase();
        if (s.includes('PLANNED')) planned++;
        else if (s.includes('PARTIAL')) partial++;
        else existing++;
        (us.testCases || []).forEach(() => testCases++);
      });
    });
  });

  return { epics: epics.length, modules: 20, subModules: 93, features, stories, testCases, totalSP, p0, p1, p2, p3, existing, planned, partial };
}

// Current view state
let currentView = 'dashboard';
let currentEpicId = null;
let searchQuery = '';

// Navigation
function navigate(view, epicId) {
  currentView = view;
  currentEpicId = epicId || null;
  renderContent();
  updateActiveNav();
}

function updateActiveNav() {
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  const sel = currentEpicId ? `[data-nav="epic-${currentEpicId}"]` : `[data-nav="${currentView}"]`;
  const el = document.querySelector(sel);
  if (el) el.classList.add('active');
}

// Render content based on current view
function renderContent() {
  const body = document.getElementById('content-body');
  const breadcrumb = document.getElementById('breadcrumb');

  switch (currentView) {
    case 'dashboard':
      breadcrumb.innerHTML = '<span>Dashboard</span>';
      body.innerHTML = renderDashboard();
      break;
    case 'modules':
      breadcrumb.innerHTML = '<a onclick="navigate(\'dashboard\')">Home</a><span class="separator">&#9656;</span><span>Modules</span>';
      body.innerHTML = renderModules();
      break;
    case 'epic':
      const epic = getAllEpics().find(e => e.id == currentEpicId);
      if (epic) {
        breadcrumb.innerHTML = `<a onclick="navigate('dashboard')">Home</a><span class="separator">&#9656;</span><a onclick="navigate('dashboard')">Epics</a><span class="separator">&#9656;</span><span>Epic ${epic.id}</span>`;
        body.innerHTML = renderEpic(epic);
      }
      break;
    case 'techstack':
      breadcrumb.innerHTML = '<a onclick="navigate(\'dashboard\')">Home</a><span class="separator">&#9656;</span><span>Technology Stack</span>';
      body.innerHTML = renderTechStack();
      break;
    case 'architecture':
      breadcrumb.innerHTML = '<a onclick="navigate(\'dashboard\')">Home</a><span class="separator">&#9656;</span><span>Architecture</span>';
      body.innerHTML = renderArchitecture();
      break;
    case 'search':
      breadcrumb.innerHTML = '<a onclick="navigate(\'dashboard\')">Home</a><span class="separator">&#9656;</span><span>Search Results</span>';
      body.innerHTML = renderSearchResults();
      break;
    default:
      body.innerHTML = renderDashboard();
  }
  document.querySelector('.main-content').scrollTop = 0;
}

// Dashboard
function renderDashboard() {
  const s = getStats();
  const epics = getAllEpics();

  let epicRows = epics.map(e => {
    let fCount = (e.features || []).length;
    let usCount = 0, tcCount = 0;
    (e.features || []).forEach(f => {
      (f.userStories || []).forEach(us => {
        usCount++;
        tcCount += (us.testCases || []).length;
      });
    });
    const statusBadge = (e.status || 'EXISTING').toUpperCase().includes('PLANNED')
      ? '<span class="badge badge-planned">PLANNED</span>'
      : '<span class="badge badge-existing">EXISTING</span>';
    return `<tr onclick="navigate('epic', ${e.id})" style="cursor:pointer">
      <td><strong style="color:var(--accent)">Epic ${e.id}</strong></td>
      <td>${e.title}</td>
      <td>${statusBadge}</td>
      <td>${fCount}</td>
      <td>${usCount}</td>
      <td>${tcCount}</td>
      <td><span class="badge badge-${(e.priority||'P0').toLowerCase()}">${e.priority||'P0'}</span></td>
    </tr>`;
  }).join('');

  return `
    <h1 class="section-title">SimplifyQA Project Setup</h1>
    <p class="section-subtitle">Complete project hierarchy with modules, epics, features, user stories, and manual test cases</p>

    <div class="stats-grid">
      <div class="stat-card accent"><div class="stat-label">Modules</div><div class="stat-value">${s.modules}</div><div class="stat-sub">${s.subModules} sub-modules</div></div>
      <div class="stat-card info"><div class="stat-label">Epics</div><div class="stat-value">${s.epics}</div><div class="stat-sub">${s.features} features</div></div>
      <div class="stat-card success"><div class="stat-label">User Stories</div><div class="stat-value">${s.stories}</div><div class="stat-sub">${s.totalSP} story points</div></div>
      <div class="stat-card warning"><div class="stat-label">Test Cases</div><div class="stat-value">${s.testCases}</div><div class="stat-sub">Manual test cases</div></div>
    </div>

    <div class="stats-grid" style="grid-template-columns: repeat(auto-fit, minmax(140px, 1fr))">
      <div class="stat-card"><div class="stat-label">P0 Critical</div><div class="stat-value" style="color:var(--p0)">${s.p0}</div></div>
      <div class="stat-card"><div class="stat-label">P1 High</div><div class="stat-value" style="color:var(--p1)">${s.p1}</div></div>
      <div class="stat-card"><div class="stat-label">P2 Medium</div><div class="stat-value" style="color:var(--p2)">${s.p2}</div></div>
      <div class="stat-card"><div class="stat-label">Existing</div><div class="stat-value" style="color:var(--existing)">${s.existing}</div></div>
      <div class="stat-card"><div class="stat-label">Planned</div><div class="stat-value" style="color:var(--planned)">${s.planned}</div></div>
      <div class="stat-card"><div class="stat-label">Partial</div><div class="stat-value" style="color:var(--partial)">${s.partial}</div></div>
    </div>

    <div class="how-to-use">
      <h3>How to Use This Document</h3>
      <ol>
        <li><strong>Create the Project</strong> named "SimplifyQA" in the SimplifyQA tool</li>
        <li><strong>Create Modules</strong> (M1 through M20) under the project</li>
        <li><strong>Create Sub-Modules</strong> under their respective parent modules</li>
        <li><strong>Create Epics</strong> (Epic 1 through Epic 20) &mdash; use the description provided</li>
        <li><strong>Create Features</strong> under their respective Epic</li>
        <li><strong>Create User Stories</strong> under their respective Feature &mdash; copy the US#, Priority, SP, Story, and Acceptance Criteria</li>
        <li><strong>Create Manual Test Cases</strong> under their respective User Story &mdash; use the TC# as the external ID</li>
      </ol>
    </div>

    <div class="card">
      <div class="card-header"><h3>All Epics Overview</h3></div>
      <div class="card-body">
        <div class="table-wrapper">
          <table>
            <thead><tr><th>Epic</th><th>Title</th><th>Status</th><th>Features</th><th>User Stories</th><th>Test Cases</th><th>Priority</th></tr></thead>
            <tbody>${epicRows}</tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

// Modules
function renderModules() {
  return `
    <h1 class="section-title">Module & Sub-Module Hierarchy</h1>
    <p class="section-subtitle">20 Modules and 93 Sub-Modules organized in the SimplifyQA tool</p>
    <ul class="module-tree">${MODULE_TREE.map(m => `
      <li class="module-item">
        <div class="module-item-header" onclick="this.nextElementSibling.classList.toggle('open');this.querySelector('.chevron').classList.toggle('open')">
          <span class="chevron">&#9656;</span>
          <span class="module-code">${m.code}</span>
          <span>${m.name}</span>
          <span class="badge badge-p2" style="margin-left:auto">${(m.subModules||[]).length} sub-modules</span>
        </div>
        <ul class="sub-modules">${(m.subModules||[]).map(s =>
          `<li><span class="sub-code">${s.code}</span>${s.name}</li>`
        ).join('')}</ul>
      </li>
    `).join('')}</ul>
  `;
}

// Epic detail
function renderEpic(epic) {
  const statusClass = (epic.status || 'EXISTING').toUpperCase().includes('PLANNED') ? 'planned' : (epic.status || '').toUpperCase().includes('PARTIAL') ? 'partial' : 'existing';
  let totalUS = 0, totalTC = 0;
  (epic.features||[]).forEach(f => (f.userStories||[]).forEach(us => { totalUS++; totalTC += (us.testCases||[]).length; }));

  let featuresHTML = (epic.features || []).map(f => {
    let usHTML = (f.userStories || []).map(us => renderUserStory(us)).join('');
    const fStatusClass = (f.status || 'EXISTING').toUpperCase().includes('PLANNED') ? 'planned' : (f.status || '').toUpperCase().includes('PARTIAL') ? 'partial' : 'existing';
    return `
      <div class="feature-section">
        <div class="feature-header">
          <h4>Feature ${f.id}: ${f.title}</h4>
          <span class="badge badge-${fStatusClass}" style="margin-left:10px">${f.status || 'EXISTING'}</span>
        </div>
        ${usHTML}
      </div>
    `;
  }).join('');

  return `
    <div class="epic-header-card">
      <h2>Epic ${epic.id}: ${epic.title}</h2>
      <div class="epic-desc">${epic.description || ''}</div>
      <div class="epic-meta-row">
        <div class="epic-meta-item"><strong>${(epic.features||[]).length}</strong>Features</div>
        <div class="epic-meta-item"><strong>${totalUS}</strong>User Stories</div>
        <div class="epic-meta-item"><strong>${totalTC}</strong>Test Cases</div>
        <div class="epic-meta-item"><strong>${epic.totalSP || '—'}</strong>Story Points</div>
        <div class="epic-meta-item"><strong>${epic.priority || 'P0'}</strong>Priority</div>
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <span style="font-size:13px;color:var(--text-muted)">Module: ${epic.module || ''}</span>
      <div>
        <button class="toggle-all" onclick="toggleAllUS(true)">Expand All</button>
        <button class="toggle-all" onclick="toggleAllUS(false)" style="margin-left:4px">Collapse All</button>
      </div>
    </div>
    ${featuresHTML}
  `;
}

// User Story
function renderUserStory(us) {
  const statusClass = (us.status || 'EXISTING').toUpperCase().includes('PLANNED') ? 'planned' : (us.status || '').toUpperCase().includes('PARTIAL') ? 'partial' : 'existing';
  const tcCount = (us.testCases || []).length;

  let tcHTML = (us.testCases || []).map(tc => renderTestCase(tc)).join('');

  return `
    <div class="user-story">
      <div class="us-header" onclick="this.nextElementSibling.classList.toggle('open')">
        <span class="us-id">${us.id}</span>
        <span class="us-title">${us.story || ''}</span>
        <div class="us-meta">
          <span class="badge badge-${(us.priority||'P0').toLowerCase()}">${us.priority}</span>
          <span class="badge badge-sp">${us.sp || '—'} SP</span>
          <span class="badge badge-${statusClass}">${us.status || 'EXISTING'}</span>
          <span class="badge" style="background:rgba(67,97,238,0.08);color:var(--accent)">${tcCount} TC</span>
          <span class="chevron">&#9656;</span>
        </div>
      </div>
      <div class="us-body">
        <div class="us-section-label">Acceptance Criteria</div>
        <div class="us-ac">${us.acceptanceCriteria || '—'}</div>
        <div class="us-section-label" style="margin-top:16px">Manual Test Cases (${tcCount})</div>
        ${tcHTML}
      </div>
    </div>
  `;
}

// Test Case
function renderTestCase(tc) {
  const typeClass = (tc.type || '').toLowerCase().replace(/\s+/g, '');
  const typeBadgeClass = typeClass === 'positive' ? 'positive' : typeClass === 'negative' ? 'negative' : typeClass === 'edgecase' || typeClass === 'edge' ? 'edge' : 'security';

  let stepsHTML = (tc.steps || []).map(s => `<li>${escapeHTML(s)}</li>`).join('');
  let resultsHTML = (tc.expectedResults || []).map(r => `<li>${escapeHTML(r)}</li>`).join('');

  return `
    <div class="test-case">
      <div class="tc-header" onclick="this.nextElementSibling.classList.toggle('open')">
        <span class="tc-id">${tc.id}</span>
        <span class="tc-title">${tc.title || ''}</span>
        <span class="badge badge-${typeBadgeClass}">${tc.type || ''}</span>
        <span class="badge badge-${(tc.priority||'P0').toLowerCase()}">${tc.priority}</span>
        <span class="chevron">&#9656;</span>
      </div>
      <div class="tc-body">
        <div class="tc-field">
          <div class="tc-field-label">Preconditions</div>
          <div style="font-size:13px;color:var(--text-secondary)">${escapeHTML(tc.preconditions || '—')}</div>
        </div>
        <div class="tc-field">
          <div class="tc-field-label">Test Steps</div>
          <ol class="tc-steps">${stepsHTML}</ol>
        </div>
        <div class="tc-field">
          <div class="tc-field-label">Expected Results</div>
          <ol class="tc-steps expected">${resultsHTML}</ol>
        </div>
        ${tc.testData ? `<div class="tc-field"><div class="tc-field-label">Test Data</div><div class="tc-test-data">${escapeHTML(tc.testData)}</div></div>` : ''}
      </div>
    </div>
  `;
}

function escapeHTML(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function toggleAllUS(expand) {
  document.querySelectorAll('.us-body').forEach(el => {
    if (expand) el.classList.add('open');
    else el.classList.remove('open');
  });
}

// Tech Stack
function renderTechStack() {
  return `
    <h1 class="section-title">Technology Stack Reference</h1>
    <p class="section-subtitle">Verified from actual codebase (package.json, pom.xml)</p>
    ${TECH_STACK.map(section => `
      <div class="card" style="margin-bottom:20px">
        <div class="card-header"><h3>${section.title}</h3></div>
        <div class="card-body">
          <div class="table-wrapper">
            <table class="tech-table">
              <thead><tr><th>Technology</th><th>Version</th><th>Purpose</th></tr></thead>
              <tbody>${section.items.map(i => `<tr><td><strong>${escapeHTML(i.tech)}</strong></td><td><code>${escapeHTML(i.version)}</code></td><td>${escapeHTML(i.purpose)}</td></tr>`).join('')}</tbody>
            </table>
          </div>
        </div>
      </div>
    `).join('')}
  `;
}

// Architecture
function renderArchitecture() {
  return `
    <h1 class="section-title">Architecture Reference</h1>
    <p class="section-subtitle">Microservice ports, databases, and message queues</p>

    <div class="card" style="margin-bottom:20px">
      <div class="card-header"><h3>Microservice Port Mapping</h3></div>
      <div class="card-body">
        <div class="table-wrapper">
          <table>
            <thead><tr><th>Service</th><th>Port</th><th>Base Path</th><th>Description</th></tr></thead>
            <tbody>${PORTS.map(p => `<tr><td><strong>${escapeHTML(p.service)}</strong></td><td><code>${p.port}</code></td><td><code>${escapeHTML(p.path)}</code></td><td>${escapeHTML(p.desc)}</td></tr>`).join('')}</tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom:20px">
      <div class="card-header"><h3>MongoDB Databases</h3></div>
      <div class="card-body">
        <div class="table-wrapper">
          <table>
            <thead><tr><th>Database</th><th>Prefix</th><th>Description</th></tr></thead>
            <tbody>${DATABASES.map(d => `<tr><td><strong>${escapeHTML(d.db)}</strong></td><td><code>${escapeHTML(d.prefix)}</code></td><td>${escapeHTML(d.desc)}</td></tr>`).join('')}</tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom:20px">
      <div class="card-header"><h3>RabbitMQ Queues</h3></div>
      <div class="card-body">
        <div class="table-wrapper">
          <table>
            <thead><tr><th>Queue</th><th>Producer</th><th>Consumer</th><th>Purpose</th></tr></thead>
            <tbody>${QUEUES.map(q => `<tr><td><code>${escapeHTML(q.name)}</code></td><td>${escapeHTML(q.producer)}</td><td>${escapeHTML(q.consumer)}</td><td>${escapeHTML(q.purpose)}</td></tr>`).join('')}</tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><h3>Cross-Module Dependencies</h3></div>
      <div class="card-body">
        <div class="table-wrapper">
          <table>
            <thead><tr><th>Module</th><th>Depends On</th><th>Dependency Type</th></tr></thead>
            <tbody>${DEPENDENCIES.map(d => `<tr><td><strong>${escapeHTML(d.module)}</strong></td><td>${escapeHTML(d.dependsOn)}</td><td>${escapeHTML(d.type)}</td></tr>`).join('')}</tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

// Search
function performSearch(query) {
  searchQuery = query.toLowerCase().trim();
  if (!searchQuery || searchQuery.length < 2) return;
  currentView = 'search';
  renderContent();
  updateActiveNav();
}

function renderSearchResults() {
  const q = searchQuery;
  const results = [];
  const epics = getAllEpics();

  epics.forEach(e => {
    if ((e.title || '').toLowerCase().includes(q)) {
      results.push({ type: 'Epic', label: `Epic ${e.id}: ${e.title}`, action: `navigate('epic', ${e.id})` });
    }
    (e.features || []).forEach(f => {
      if ((f.title || '').toLowerCase().includes(q)) {
        results.push({ type: 'Feature', label: `Feature ${f.id}: ${f.title}`, action: `navigate('epic', ${e.id})` });
      }
      (f.userStories || []).forEach(us => {
        if ((us.story || '').toLowerCase().includes(q) || (us.id || '').toLowerCase().includes(q) || (us.acceptanceCriteria || '').toLowerCase().includes(q)) {
          results.push({ type: 'User Story', label: `${us.id}: ${(us.story || '').substring(0, 100)}`, action: `navigate('epic', ${e.id})` });
        }
        (us.testCases || []).forEach(tc => {
          if ((tc.title || '').toLowerCase().includes(q) || (tc.id || '').toLowerCase().includes(q)) {
            results.push({ type: 'Test Case', label: `${tc.id}: ${tc.title}`, action: `navigate('epic', ${e.id})` });
          }
        });
      });
    });
  });

  if (results.length === 0) {
    return `<h1 class="section-title">Search Results</h1><p class="section-subtitle">No results found for "${escapeHTML(searchQuery)}"</p>`;
  }

  return `
    <h1 class="section-title">Search Results</h1>
    <p class="section-subtitle">${results.length} results for "${escapeHTML(searchQuery)}"</p>
    <div class="search-results">
      ${results.slice(0, 100).map(r => `
        <div class="search-result-item" onclick="${r.action}">
          <div class="sr-type">${r.type}</div>
          <div>${r.label}</div>
        </div>
      `).join('')}
      ${results.length > 100 ? `<p style="color:var(--text-muted);font-size:13px;margin-top:10px">Showing first 100 of ${results.length} results. Refine your search.</p>` : ''}
    </div>
  `;
}

// Build sidebar navigation
function buildSidebar() {
  const epics = getAllEpics();
  const nav = document.getElementById('sidebar-nav');

  let epicItems = epics.map(e => {
    const statusDot = (e.status || '').toUpperCase().includes('PLANNED') ? '&#9900;' : '&#9679;';
    const dotColor = (e.status || '').toUpperCase().includes('PLANNED') ? 'var(--planned)' : 'var(--existing)';
    return `<div class="nav-item nav-item-child" data-nav="epic-${e.id}" onclick="navigate('epic', ${e.id})">
      <span class="nav-icon" style="color:${dotColor};font-size:8px">${statusDot}</span>
      <span class="nav-label">Epic ${e.id}: ${e.title}</span>
    </div>`;
  }).join('');

  nav.innerHTML = `
    <div class="nav-section">
      <div class="nav-item" data-nav="dashboard" onclick="navigate('dashboard')">
        <span class="nav-icon">&#9776;</span>
        <span class="nav-label">Dashboard</span>
      </div>
      <div class="nav-item" data-nav="modules" onclick="navigate('modules')">
        <span class="nav-icon">&#9632;</span>
        <span class="nav-label">Modules & Sub-Modules</span>
        <span class="nav-badge">20</span>
      </div>
    </div>

    <div class="nav-section">
      <div class="nav-section-title">Epics & Test Cases</div>
      ${epicItems}
    </div>

    <div class="nav-section">
      <div class="nav-section-title">Reference</div>
      <div class="nav-item" data-nav="techstack" onclick="navigate('techstack')">
        <span class="nav-icon">&#9881;</span>
        <span class="nav-label">Technology Stack</span>
      </div>
      <div class="nav-item" data-nav="architecture" onclick="navigate('architecture')">
        <span class="nav-icon">&#9736;</span>
        <span class="nav-label">Architecture</span>
      </div>
    </div>
  `;
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  buildSidebar();
  renderContent();
  updateActiveNav();

  // Search handler
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    let debounce;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        if (e.target.value.length >= 2) performSearch(e.target.value);
        else if (e.target.value.length === 0) navigate('dashboard');
      }, 300);
    });
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') performSearch(e.target.value);
    });
  }
});
