#!/usr/bin/env node
/**
 * Parse SIMPLIFYQA_PROJECT_MANAGEMENT_V2.md and generate JS data files.
 * Handles three markdown formats found across the document:
 *   Format A (Epics 1-5):  #### US-X.X.X then table row
 *   Format B (Epics 6-10): #### US-X.X.X | P0 | 5 SP then bold lines
 *   Format C (Epics 11-20): Table rows directly (no #### header)
 */

const fs = require('fs');
const path = require('path');

const mdPath = path.resolve(__dirname, '..', 'SIMPLIFYQA_PROJECT_MANAGEMENT_V2.md');
const outDir = path.resolve(__dirname, 'js');

const content = fs.readFileSync(mdPath, 'utf-8');
const lines = content.split('\n');

function escapeJs(str) {
  if (!str) return '';
  return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n');
}

function isNoiseLine(line) {
  if (/^#\s+SimplifyQA Project Management/.test(line)) return true;
  if (/^##\s+Manual Test Cases/.test(line)) return true;
  if (/^##\s+Comprehensive Features/.test(line)) return true;
  if (/^\*End of Epic/.test(line)) return true;
  return false;
}

// ---- First pass: split document into epic blocks ----
const epicBlocks = []; // { startLine, endLine, lines[] }
let epicStartLine = -1;
for (let k = 0; k < lines.length; k++) {
  if (/^##\s+EPIC\s+\d+:/.test(lines[k])) {
    if (epicStartLine >= 0) {
      epicBlocks.push({ start: epicStartLine, end: k - 1 });
    }
    epicStartLine = k;
  }
  if (/^##\s+SUMMARY/.test(lines[k]) && epicStartLine >= 0) {
    epicBlocks.push({ start: epicStartLine, end: k - 1 });
    epicStartLine = -1;
  }
}
if (epicStartLine >= 0) {
  epicBlocks.push({ start: epicStartLine, end: lines.length - 1 });
}

console.log(`Found ${epicBlocks.length} epic blocks`);

// ---- Parse test cases from a block of lines ----
function parseTCs(block, startIdx) {
  const tcs = [];
  let i = startIdx;

  while (i < block.length) {
    const tcLine = block[i];
    const tcMatch = tcLine.match(/^\*\*(TC-[\d.]+-\d+):?\s*(.*?)\*\*\s*$/);
    if (!tcMatch) { i++; continue; }

    const tc = {
      id: tcMatch[1],
      title: tcMatch[2].replace(/:\s*$/, '').trim(),
      type: '', priority: '', preconditions: '',
      steps: [], expectedResults: [], testData: ''
    };
    i++;

    // Parse TC fields until next TC or end
    while (i < block.length && !/^\*\*TC-/.test(block[i]) && !/^####/.test(block[i]) && !/^###/.test(block[i]) && !/^##/.test(block[i]) && !/^\|\s*US-/.test(block[i]) && !/^\|\s*US#/.test(block[i])) {
      const fl = block[i].trim();

      if (fl.match(/^-\s*\*\*Type/)) {
        tc.type = fl.replace(/^-\s*\*\*Type:?\*\*:?\s*/, '').trim();
      } else if (fl.match(/^-\s*\*\*Priority/)) {
        tc.priority = fl.replace(/^-\s*\*\*Priority:?\*\*:?\s*/, '').trim();
      } else if (fl.match(/^-\s*\*\*Preconditions?/)) {
        tc.preconditions = fl.replace(/^-\s*\*\*Preconditions?:?\*\*:?\s*/, '').trim();
      } else if (fl.match(/^-\s*\*\*Test Steps?/)) {
        i++;
        while (i < block.length) {
          const sl = block[i].trim();
          const sm = sl.match(/^\d+\.\s+(.+)/);
          if (sm) { tc.steps.push(sm[1]); }
          else if (sl.match(/^-\s*\*\*/) || sl.startsWith('---') || (sl === '' && i + 1 < block.length && !block[i + 1].trim().match(/^\d+/))) break;
          i++;
        }
        continue;
      } else if (fl.match(/^-\s*\*\*Expected Results?/)) {
        i++;
        while (i < block.length) {
          const rl = block[i].trim();
          const rm = rl.match(/^\d+[-–]?\d*\.\s+(.+)/);
          if (rm) { tc.expectedResults.push(rm[1]); }
          else if (rl.match(/^-\s*\*\*/) || rl.startsWith('---') || (rl === '' && i + 1 < block.length && !block[i + 1].trim().match(/^\d+/))) break;
          i++;
        }
        continue;
      } else if (fl.match(/^-\s*\*\*Test Data/)) {
        tc.testData = fl.replace(/^-\s*\*\*Test Data:?\*\*:?\s*/, '').trim();
      }
      i++;
    }

    tcs.push(tc);
  }
  return tcs;
}

// ---- Parse a user story block (find TCs within it) ----
function parseUSBlock(usLines) {
  // Find first TC line
  let firstTC = usLines.length;
  for (let k = 0; k < usLines.length; k++) {
    if (/^\*\*TC-/.test(usLines[k])) { firstTC = k; break; }
  }
  const tcs = parseTCs(usLines, firstTC);
  return tcs;
}

// ---- Parse each epic block ----
const epics = [];

epicBlocks.forEach(eb => {
  const block = lines.slice(eb.start, eb.end + 1);
  const epicLine = block[0];
  const em = epicLine.match(/^##\s+EPIC\s+(\d+):\s+(.+?)(?:\s+\[(EXISTING|PLANNED|PARTIAL)\])?\s*$/);
  if (!em) return;

  const epic = {
    id: parseInt(em[1]),
    title: em[2].trim(),
    description: '',
    module: '',
    status: em[3] || 'EXISTING',
    priority: 'P0',
    totalSP: 0,
    features: []
  };

  // Parse metadata at start of block
  let bi = 1;
  while (bi < block.length && !/^###\s+Feature/.test(block[bi])) {
    const l = block[bi].trim();
    if (l.startsWith('**Module')) {
      const m = l.match(/\*\*Module.*?\*\*:?\s*(.*)/);
      if (m) epic.module = m[1].replace(/\*/g, '').trim();
    } else if (l.startsWith('**Priority')) {
      const p = l.match(/(P\d)/);
      if (p) epic.priority = p[1];
    } else if (l.startsWith('**Description')) {
      const d = l.match(/\*\*Description\*\*:?\s*(.*)/);
      if (d) epic.description = d[1].replace(/\*/g, '').trim();
    } else if (l.startsWith('>')) {
      const d = l.match(/>\s*(.*)/);
      if (d && d[1]) epic.description += (epic.description ? ' ' : '') + d[1].replace(/\*/g, '').trim();
    } else if (l && !l.startsWith('---') && !l.startsWith('|') && !l.startsWith('#') && !isNoiseLine(block[bi]) && epic.description === '' && l.length > 15) {
      epic.description = l.replace(/\*/g, '').trim();
    }
    bi++;
  }

  // Find all feature boundaries
  const featureStarts = [];
  for (let k = 0; k < block.length; k++) {
    const fm = block[k].match(/^###\s+Feature\s+([\d.]+):\s+(.+?)(?:\s+\[(EXISTING|PLANNED|PARTIAL)\])?\s*$/);
    if (fm) featureStarts.push({ idx: k, id: fm[1], title: fm[2].trim(), status: fm[3] || 'EXISTING' });
  }

  featureStarts.forEach((fs, fi) => {
    const fEnd = fi + 1 < featureStarts.length ? featureStarts[fi + 1].idx : block.length;
    const fBlock = block.slice(fs.idx, fEnd);

    const feature = { id: fs.id, title: fs.title, status: fs.status, userStories: [] };

    // Strategy: Find all user story start points in this feature block
    // Method 1: #### US-X.X.X headers
    // Method 2: #### US-X.X.X | PX | N SP headers
    // Method 3: | US-X.X.X | table data rows
    const usStarts = [];

    for (let k = 0; k < fBlock.length; k++) {
      const fl = fBlock[k];

      // Method 1 & 2: #### US- headers
      const usH = fl.match(/^####\s+US-([\d.]+)(?:\s*\|\s*(P\d)\s*\|\s*(\d+)\s*SP)?\s*$/);
      if (usH) {
        usStarts.push({ idx: k, usNum: usH[1], priority: usH[2] || null, sp: usH[3] ? parseInt(usH[3]) : null, type: usH[2] ? 'B' : 'A' });
        continue;
      }

      // Method 3: Table data row with US-X.X.X (not header row)
      if (/^\|\s*US-[\d.]+\s*\|/.test(fl) && !/^\|\s*US#/.test(fl)) {
        const cells = fl.split('|').map(c => c.trim()).filter(c => c);
        if (cells.length >= 4) {
          const usNum = cells[0].replace('US-', '');
          usStarts.push({ idx: k, usNum: usNum, priority: cells[1], sp: parseInt(cells[2]) || 0, story: cells[3], ac: cells[4] || '', type: 'C' });
        }
      }
    }

    // Deduplicate: If a type A/B header and type C table row exist for same US, keep only A/B
    const usNumSeen = new Set();
    const dedupedUS = [];
    // First pass: collect A/B types
    usStarts.forEach(us => {
      if (us.type === 'A' || us.type === 'B') {
        usNumSeen.add(us.usNum);
        dedupedUS.push(us);
      }
    });
    // Second pass: add C types only if not already seen
    usStarts.forEach(us => {
      if (us.type === 'C' && !usNumSeen.has(us.usNum)) {
        usNumSeen.add(us.usNum);
        dedupedUS.push(us);
      }
    });
    // Sort by position in file
    dedupedUS.sort((a, b) => a.idx - b.idx);

    // Parse each user story
    dedupedUS.forEach((us, ui) => {
      const usEnd = ui + 1 < dedupedUS.length ? dedupedUS[ui + 1].idx : fBlock.length;
      const usBlock = fBlock.slice(us.idx, usEnd);

      let usId = 'US-' + us.usNum;
      let usPriority = us.priority || 'P0';
      let usSP = us.sp || 0;
      let usStory = us.story || '';
      let usAC = us.ac || '';
      let usStatus = 'EXISTING';

      if (us.type === 'A') {
        // Format A: table row follows #### header
        for (let k = 1; k < usBlock.length && !usBlock[k].match(/^\*\*TC-/); k++) {
          const tl = usBlock[k].trim();
          if (tl.startsWith('|') && !tl.startsWith('|--') && !tl.startsWith('| US#')) {
            const cells = tl.split('|').map(c => c.trim()).filter(c => c);
            if (cells.length >= 4) {
              usId = cells[0] || usId;
              usPriority = cells[1] || usPriority;
              usSP = parseInt(cells[2]) || usSP;
              usStory = cells[3] || '';
              usAC = cells[4] || '';
            }
          }
        }
      } else if (us.type === 'B') {
        // Format B: bold story and AC lines follow #### header
        for (let k = 1; k < usBlock.length && !usBlock[k].match(/^\*\*TC-/); k++) {
          const bl = usBlock[k].trim();
          if (bl.startsWith('**As a') || bl.startsWith('**As an')) {
            usStory = bl.replace(/^\*\*/, '').replace(/\*\*$/, '').trim();
          } else if (bl.startsWith('**Acceptance Criteria')) {
            usAC = bl.replace(/^\*\*Acceptance Criteria\*\*:?\s*/, '').replace(/\*\*/g, '').trim();
          }
        }
      }
      // Format C: data already extracted from table row

      // Check for status markers
      const sm = usStory.match(/\[(EXISTING|PLANNED|PARTIAL)\]/);
      if (sm) { usStatus = sm[1]; usStory = usStory.replace(/\s*\[(EXISTING|PLANNED|PARTIAL)\]\s*/, ' ').trim(); }
      const am = (usAC || '').match(/\[(EXISTING|PLANNED|PARTIAL)\]/);
      if (am) usStatus = am[1];

      // Parse test cases
      const tcs = parseUSBlock(usBlock);

      const userStory = {
        id: usId, story: usStory, priority: usPriority, sp: usSP,
        status: usStatus, acceptanceCriteria: usAC, testCases: tcs
      };

      epic.totalSP += usSP;
      feature.userStories.push(userStory);
    });

    epic.features.push(feature);
  });

  epics.push(epic);
});

// ---- Generate JS output ----
function epicToJs(epic) {
  const features = epic.features.map(f => {
    const stories = f.userStories.map(us => {
      const tcs = us.testCases.map(tc => {
        const steps = tc.steps.map(s => `'${escapeJs(s)}'`).join(', ');
        const results = tc.expectedResults.map(r => `'${escapeJs(r)}'`).join(', ');
        return `          {
            id: '${escapeJs(tc.id)}',
            title: '${escapeJs(tc.title)}',
            type: '${escapeJs(tc.type)}',
            priority: '${escapeJs(tc.priority)}',
            preconditions: '${escapeJs(tc.preconditions)}',
            steps: [${steps}],
            expectedResults: [${results}]${tc.testData ? `,\n            testData: '${escapeJs(tc.testData)}'` : ''}
          }`;
      }).join(',\n');

      return `        {
          id: '${escapeJs(us.id)}',
          story: '${escapeJs(us.story)}',
          priority: '${escapeJs(us.priority)}',
          sp: ${us.sp},
          status: '${escapeJs(us.status)}',
          acceptanceCriteria: '${escapeJs(us.acceptanceCriteria)}',
          testCases: [
${tcs}
          ]
        }`;
    }).join(',\n');

    return `      {
        id: '${escapeJs(f.id)}',
        title: '${escapeJs(f.title)}',
        status: '${escapeJs(f.status)}',
        userStories: [
${stories}
        ]
      }`;
  }).join(',\n');

  return `  {
    id: ${epic.id},
    title: '${escapeJs(epic.title)}',
    description: '${escapeJs(epic.description)}',
    module: '${escapeJs(epic.module)}',
    status: '${escapeJs(epic.status)}',
    priority: '${escapeJs(epic.priority)}',
    totalSP: ${epic.totalSP},
    features: [
${features}
    ]
  }`;
}

// Split into 4 files
const groups = [
  { name: 'EPICS_1_5', file: 'data_epics_1_5.js', epics: epics.filter(e => e.id >= 1 && e.id <= 5) },
  { name: 'EPICS_6_10', file: 'data_epics_6_10.js', epics: epics.filter(e => e.id >= 6 && e.id <= 10) },
  { name: 'EPICS_11_15', file: 'data_epics_11_15.js', epics: epics.filter(e => e.id >= 11 && e.id <= 15) },
  { name: 'EPICS_16_20', file: 'data_epics_16_20.js', epics: epics.filter(e => e.id >= 16 && e.id <= 20) },
];

groups.forEach(group => {
  const jsContent = group.epics.map(e => epicToJs(e)).join(',\n');
  const output = `/* SimplifyQA - ${group.name} Data (Auto-generated) */\nconst ${group.name} = [\n${jsContent}\n];\n`;
  const outPath = path.join(outDir, group.file);
  fs.writeFileSync(outPath, output, 'utf-8');

  let us = 0, tc = 0, feats = 0;
  group.epics.forEach(e => { feats += e.features.length; e.features.forEach(f => f.userStories.forEach(s => { us++; tc += s.testCases.length; })); });
  console.log(`${group.file}: ${group.epics.length} epics, ${feats}F, ${us}US, ${tc}TC`);
});

// Summary
let totalUS = 0, totalTC = 0, totalF = 0;
epics.forEach(e => { totalF += e.features.length; e.features.forEach(f => f.userStories.forEach(s => { totalUS++; totalTC += s.testCases.length; })); });
console.log(`\nTotal: ${epics.length} epics, ${totalF} features, ${totalUS} user stories, ${totalTC} test cases`);
console.log(`Expected: 20 epics, 89 features, 305 user stories, 731 test cases`);

epics.forEach(e => {
  let us = 0, tc = 0;
  e.features.forEach(f => f.userStories.forEach(s => { us++; tc += s.testCases.length; }));
  console.log(`  Epic ${e.id}: ${e.features.length}F, ${us}US, ${tc}TC`);
});
