/* SimplifyQA - EPICS_6_10 Data (Auto-generated) */
const EPICS_6_10 = [
  {
    id: 6,
    title: 'Test Suite & Execution Plan Management',
    description: '',
    module: 'M6: Test Suite & Test Plan',
    status: 'EXISTING',
    priority: 'P0',
    totalSP: 45,
    features: [
      {
        id: '6.1',
        title: 'Test Suite Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-6.1.1',
          story: 'As a user, I want to create test suites with grouped test cases so that tests are organized logically',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Suite CRUD, TC assignment, ordering',
          testCases: [
          {
            id: 'TC-6.1.1-01',
            title: 'Successfully create a new test suite and assign test cases',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in with Test Lead role; at least 5 test cases exist in the project',
            steps: ['Navigate to Test Suites module from the left sidebar', 'Click "Create Suite" button', 'Enter suite name "Regression Suite - Login Module"', 'Enter description "Contains all login-related regression test cases"', 'Select folder location "Regression / Authentication"', 'Click "Save"', 'In the suite detail view, click "Add Test Cases"', 'Search for and select 3 test cases: TC-101, TC-102, TC-103', 'Click "Assign Selected"'],
            expectedResults: ['Test Suites module loads with existing suites listed', 'Create Suite dialog/form opens', 'Suite name field accepts the input', 'Description field accepts the input', 'Folder picker shows hierarchy and selection is confirmed', 'Suite is created; success toast "Suite created successfully" appears; suite appears in the list', 'Test case assignment modal opens with searchable TC list', 'Three test cases are highlighted/checked', 'Suite detail view shows 3 assigned TCs with their IDs, names, and order numbers (1, 2, 3)'],
            testData: 'Suite name: "Regression Suite - Login Module"; TCs: TC-101, TC-102, TC-103'
          },
          {
            id: 'TC-6.1.1-02',
            title: 'Attempt to create a test suite with duplicate name',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'User is logged in; a suite named "Smoke Suite" already exists in the project',
            steps: ['Navigate to Test Suites module', 'Click "Create Suite"', 'Enter suite name "Smoke Suite"', 'Click "Save"'],
            expectedResults: ['Test Suites module loads', 'Create Suite form opens', 'Suite name field accepts input', 'Validation error displayed: "A suite with this name already exists in this folder"; suite is not created'],
            testData: 'Suite name: "Smoke Suite" (duplicate)'
          },
          {
            id: 'TC-6.1.1-03',
            title: 'Edit an existing test suite and remove a test case',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; suite "Regression Suite - Login Module" exists with 3 assigned TCs',
            steps: ['Navigate to Test Suites module', 'Click on "Regression Suite - Login Module"', 'Click "Edit Suite" button', 'Change suite name to "Regression Suite - Auth Module"', 'Click "Save"', 'In the TC list, click the remove icon next to TC-102', 'Confirm removal in the confirmation dialog'],
            expectedResults: ['Test Suites module loads', 'Suite detail view opens showing 3 TCs', 'Suite edit form opens with pre-filled data', 'Suite name field updates', 'Suite name updates; success toast appears', 'Confirmation dialog: "Remove TC-102 from this suite?"', 'TC-102 is removed; suite now shows 2 TCs (TC-101, TC-103); remaining TCs re-ordered to 1, 2'],
            testData: 'Suite: "Regression Suite - Login Module"; TC to remove: TC-102'
          },
          {
            id: 'TC-6.1.1-04',
            title: 'Delete a test suite',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'User is logged in; suite "Temp Suite" exists and is not referenced by any execution plan',
            steps: ['Navigate to Test Suites module', 'Right-click or click the menu icon on "Temp Suite"', 'Select "Delete Suite"', 'Confirm deletion in the dialog'],
            expectedResults: ['Test Suites module loads', 'Context menu appears with Delete option', 'Confirmation dialog: "Are you sure you want to delete \'Temp Suite\'? This action cannot be undone."', 'Suite is deleted; removed from the list; success toast "Suite deleted successfully"'],
            testData: 'Suite: "Temp Suite"'
          }
          ]
        },
        {
          id: 'US-6.1.2',
          story: 'As a user, I want to reorder test cases within suites so that execution sequence is controlled',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Drag-and-drop reordering',
          testCases: [
          {
            id: 'TC-6.1.2-01',
            title: 'Reorder test cases using drag-and-drop',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; suite "Login Tests" exists with TCs in order: TC-201, TC-202, TC-203, TC-204',
            steps: ['Navigate to Test Suites and open "Login Tests"', 'Click and hold TC-204 (position 4)', 'Drag TC-204 to position 1 (above TC-201)', 'Release the mouse button', 'Click "Save Order" if prompted'],
            expectedResults: ['Suite detail view loads showing 4 TCs in original order', 'TC-204 row is visually picked up with a drag indicator', 'Drop zone indicator appears at position 1', 'TC-204 is placed at position 1; new order: TC-204, TC-201, TC-202, TC-203', 'Order is persisted; success toast "Order updated"'],
            testData: 'Suite: "Login Tests"; Original order: TC-201 (1), TC-202 (2), TC-203 (3), TC-204 (4)'
          },
          {
            id: 'TC-6.1.2-02',
            title: 'Reorder test cases in a suite with a single test case',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'User is logged in; suite "Single TC Suite" exists with only TC-301',
            steps: ['Navigate to Test Suites and open "Single TC Suite"', 'Attempt to drag TC-301'],
            expectedResults: ['Suite detail view loads showing 1 TC', 'Drag action has no effect since there is only one TC; no error is thrown; order remains unchanged'],
            testData: 'Suite: "Single TC Suite"; TC: TC-301'
          },
          {
            id: 'TC-6.1.2-03',
            title: 'Verify reordered sequence persists after page reload',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User has just reordered TCs in "Login Tests" to: TC-204, TC-201, TC-202, TC-203',
            steps: ['Refresh the browser page (F5)', 'Navigate to Test Suites and open "Login Tests"', 'Verify the TC order'],
            expectedResults: ['Page reloads', 'Suite detail view opens', 'TCs are displayed in the previously saved order: TC-204 (1), TC-201 (2), TC-202 (3), TC-203 (4)'],
            testData: 'Suite: "Login Tests"; Expected order: TC-204, TC-201, TC-202, TC-203'
          }
          ]
        },
        {
          id: 'US-6.1.3',
          story: 'As a user, I want to clone suites so that similar suites are created quickly',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Deep clone with TC references',
          testCases: [
          {
            id: 'TC-6.1.3-01',
            title: 'Clone a test suite successfully',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User is logged in; suite "Regression Suite v1" exists with 5 assigned TCs and a description',
            steps: ['Navigate to Test Suites and find "Regression Suite v1"', 'Click the menu icon on the suite row', 'Select "Clone Suite"', 'In the clone dialog, verify pre-filled name "Regression Suite v1 - Copy"', 'Change name to "Regression Suite v2"', 'Click "Clone"'],
            expectedResults: ['Suite list loads', 'Context menu appears', 'Clone dialog opens with pre-filled data', 'Name field shows "Regression Suite v1 - Copy"', 'Name is updated to "Regression Suite v2"', 'New suite "Regression Suite v2" is created with the same 5 TC references, same ordering, and same description; success toast "Suite cloned successfully"'],
            testData: 'Source suite: "Regression Suite v1" (5 TCs); Clone name: "Regression Suite v2"'
          },
          {
            id: 'TC-6.1.3-02',
            title: 'Clone a suite and verify TC references are independent',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'Suite "Original Suite" has been cloned as "Cloned Suite"; both exist with 3 TCs each',
            steps: ['Open "Cloned Suite"', 'Remove TC-101 from "Cloned Suite"', 'Open "Original Suite"', 'Verify TC list in "Original Suite"'],
            expectedResults: ['Cloned Suite detail view opens with 3 TCs', 'TC-101 is removed; Cloned Suite now shows 2 TCs', 'Original Suite detail view opens', 'Original Suite still contains all 3 TCs including TC-101; removal in clone did not affect original'],
            testData: 'Original Suite: 3 TCs (TC-101, TC-102, TC-103)'
          }
          ]
        }
        ]
      },
      {
        id: '6.2',
        title: 'Test Scenario/Plan Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-6.2.1',
          story: 'As a user, I want to organize test cases into scenarios/test plans so that business flows are mapped',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Scenario CRUD with folder hierarchy, multi-step composition',
          testCases: [
          {
            id: 'TC-6.2.1-01',
            title: 'Create a test scenario with multi-step composition',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in with Test Lead role; project has modules "Login", "Dashboard", "Reports" with test cases in each',
            steps: ['Navigate to Test Scenarios / Test Plans module', 'Click "Create Scenario"', 'Enter scenario name "End-to-End Login to Report Export"', 'Select parent folder "Business Flows / Critical Path"', 'Add Step 1: Select TC "Login with valid credentials" from Login module', 'Add Step 2: Select TC "Navigate to Dashboard" from Dashboard module', 'Add Step 3: Select TC "Generate PDF Report" from Reports module', 'Add Step 4: Select TC "Verify Report Content" from Reports module', 'Click "Save Scenario"'],
            expectedResults: ['Scenario module loads with folder tree', 'Create Scenario form opens', 'Name field accepts input', 'Folder is selected in the hierarchy', 'Step 1 added; TC name and module displayed', 'Step 2 added below Step 1', 'Step 3 added below Step 2', 'Step 4 added below Step 3', 'Scenario is saved with 4 steps in order; success toast "Scenario created successfully"; scenario appears under the selected folder'],
            testData: 'Scenario: "End-to-End Login to Report Export"; 4 TCs from 3 modules'
          },
          {
            id: 'TC-6.2.1-02',
            title: 'Create a folder hierarchy for test scenarios',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; Test Scenarios module is accessible',
            steps: ['Navigate to Test Scenarios module', 'Right-click on the root folder', 'Select "New Folder"', 'Enter folder name "Release 2.0"', 'Right-click on "Release 2.0"', 'Select "New Folder"', 'Enter subfolder name "Sprint 1"', 'Verify the hierarchy'],
            expectedResults: ['Module loads', 'Context menu appears', 'Folder creation input appears', '"Release 2.0" folder is created at root level', 'Context menu appears on "Release 2.0"', 'Subfolder creation input appears', '"Sprint 1" is created under "Release 2.0"', 'Tree shows: Root > Release 2.0 > Sprint 1'],
            testData: 'Folders: "Release 2.0" > "Sprint 1"'
          },
          {
            id: 'TC-6.2.1-03',
            title: 'Delete a scenario that is referenced by an execution plan',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Scenario "Critical Path Flow" exists and is referenced in Execution Plan "EP-Sprint1"',
            steps: ['Navigate to Test Scenarios module', 'Right-click on "Critical Path Flow"', 'Select "Delete Scenario"', 'Observe the system response'],
            expectedResults: ['Module loads', 'Context menu appears', 'Delete option selected', 'Warning dialog appears: "This scenario is referenced by 1 execution plan(s): EP-Sprint1. Please remove the reference before deleting." Deletion is blocked.'],
            testData: 'Scenario: "Critical Path Flow"; Referenced by: EP-Sprint1'
          }
          ]
        },
        {
          id: 'US-6.2.2',
          story: 'As a user, I want to map scenarios to acceptance criteria so that coverage is verified',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Scenario-to-AC linkage',
          testCases: [
          {
            id: 'TC-6.2.2-01',
            title: 'Map a scenario to acceptance criteria of a user story',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; scenario "Login Flow" exists; User Story US-101 exists with 3 acceptance criteria (AC-1, AC-2, AC-3)',
            steps: ['Open scenario "Login Flow"', 'Click "Map to Acceptance Criteria" button', 'Search for User Story "US-101"', 'Select acceptance criteria AC-1 ("User can login with valid email") and AC-2 ("Error shown for invalid password")', 'Click "Save Mapping"'],
            expectedResults: ['Scenario detail view opens', 'AC mapping dialog opens', 'US-101 appears in search results with its ACs listed', 'AC-1 and AC-2 are checked; AC-3 remains unchecked', 'Mapping is saved; scenario detail view shows "Mapped ACs: 2" badge; AC coverage indicator updates'],
            testData: 'Scenario: "Login Flow"; US: US-101; ACs: AC-1, AC-2'
          },
          {
            id: 'TC-6.2.2-02',
            title: 'View coverage report for unmapped acceptance criteria',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User Story US-101 has AC-3 not mapped to any scenario',
            steps: ['Navigate to the coverage report or AC traceability view', 'Filter by User Story "US-101"', 'Review the coverage status'],
            expectedResults: ['Coverage report loads', 'US-101 AC details are displayed', 'AC-1 shows "Covered" (mapped to "Login Flow"); AC-2 shows "Covered"; AC-3 shows "Not Covered" with a warning indicator'],
            testData: 'US: US-101; Unmapped: AC-3'
          },
          {
            id: 'TC-6.2.2-03',
            title: 'Remove an AC mapping from a scenario',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Scenario "Login Flow" is mapped to AC-1 and AC-2 of US-101',
            steps: ['Open scenario "Login Flow"', 'Click "Map to Acceptance Criteria"', 'Uncheck AC-2', 'Click "Save Mapping"', 'Verify the updated mapping'],
            expectedResults: ['Scenario detail view opens', 'AC mapping dialog opens with AC-1 and AC-2 checked', 'AC-2 is unchecked', 'Mapping is updated; success toast', 'Scenario shows "Mapped ACs: 1"; coverage report shows AC-2 as "Not Covered"'],
            testData: 'Scenario: "Login Flow"; Remove mapping: AC-2'
          }
          ]
        }
        ]
      },
      {
        id: '6.3',
        title: 'Execution Plan Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-6.3.1',
          story: 'As a user, I want to create execution plans with TC assignments so that test runs are planned',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: EP CRUD, TC assignment with source tracking (Suite/Scenario/US/Module), sequencing',
          testCases: [
          {
            id: 'TC-6.3.1-01',
            title: 'Create an execution plan with TCs from multiple sources',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; Suite "Smoke Suite" (3 TCs), Scenario "Login Flow" (2 TCs), Module "Dashboard" (4 TCs) exist',
            steps: ['Navigate to Execution Plans module', 'Click "Create Execution Plan"', 'Enter name "Sprint 5 Regression EP"', 'Select release "Release 2.0" and sprint "Sprint 5"', 'Click "Add from Suite" and select "Smoke Suite"', 'Click "Add from Scenario" and select "Login Flow"', 'Click "Add from Module" and select "Dashboard" module, pick 2 TCs', 'Review the TC list showing source tracking', 'Click "Save"'],
            expectedResults: ['Execution Plans module loads', 'Create EP form opens', 'Name field accepts input', 'Release and sprint dropdowns populated and selected', '3 TCs added with source label "Suite: Smoke Suite"', '2 TCs added with source label "Scenario: Login Flow"', '2 TCs added with source label "Module: Dashboard"', 'Total 7 TCs listed with sequence numbers 1-7 and source tracking columns', 'EP created; success toast; EP appears in the list with status "Draft"'],
            testData: 'EP: "Sprint 5 Regression EP"; Sources: Suite (3), Scenario (2), Module (2)'
          },
          {
            id: 'TC-6.3.1-02',
            title: 'Create execution plan with empty name',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'User is logged in and on Create EP form',
            steps: ['Navigate to Execution Plans module', 'Click "Create Execution Plan"', 'Leave name field empty', 'Click "Save"'],
            expectedResults: ['Module loads', 'Create EP form opens', 'Name field is empty', 'Validation error: "Execution plan name is required"; EP is not created'],
            testData: 'Name: (empty)'
          },
          {
            id: 'TC-6.3.1-03',
            title: 'Verify TC sequencing in execution plan',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'EP "Sprint 5 Regression EP" exists with 7 TCs in sequence 1-7',
            steps: ['Open EP "Sprint 5 Regression EP"', 'Drag TC at position 7 to position 2', 'Save the EP', 'Reload the page', 'Open the EP again and verify sequence'],
            expectedResults: ['EP detail view shows 7 TCs', 'TC moves to position 2; other TCs shift down', 'EP saved successfully', 'Page reloads', 'TCs maintain the updated sequence order'],
            testData: 'EP: "Sprint 5 Regression EP"'
          }
          ]
        },
        {
          id: 'US-6.3.2',
          story: 'As a user, I want to configure browser/device/environment per execution plan so that tests run on the right platform',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Platform configuration, browser selection, device selection',
          testCases: [
          {
            id: 'TC-6.3.2-01',
            title: 'Configure browser and environment for a web execution plan',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'EP "Web Smoke EP" exists with web test cases; environments "QA", "Staging", "Production" are configured',
            steps: ['Open EP "Web Smoke EP"', 'Click "Platform Configuration" tab', 'Select platform type "Web"', 'Select browser "Chrome"', 'Select browser version "Latest"', 'Select environment "Staging"', 'Set base URL to "https://staging.app.example.com"', 'Click "Save Configuration"'],
            expectedResults: ['EP detail view opens', 'Platform Configuration tab shows configuration form', 'Platform type set to "Web"', 'Browser dropdown shows Chrome selected', 'Version dropdown shows "Latest" selected', 'Environment set to "Staging"', 'Base URL field populated', 'Configuration saved; badge shows "Chrome / Staging"'],
            testData: 'Browser: Chrome Latest; Environment: Staging; URL: https://staging.app.example.com'
          },
          {
            id: 'TC-6.3.2-02',
            title: 'Configure mobile device for a mobile execution plan',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'EP "Mobile Smoke EP" exists with mobile test cases; Android device "Samsung Galaxy S23" is registered',
            steps: ['Open EP "Mobile Smoke EP"', 'Click "Platform Configuration" tab', 'Select platform type "Android"', 'Select device "Samsung Galaxy S23"', 'Select OS version "Android 14"', 'Enter app package "com.example.app"', 'Click "Save Configuration"'],
            expectedResults: ['EP detail view opens', 'Platform Configuration tab loads', 'Platform type set to "Android"; device list filters to Android devices', 'Device selected', 'OS version selected', 'App package entered', 'Configuration saved; badge shows "Android / Samsung Galaxy S23"'],
            testData: 'Device: Samsung Galaxy S23; OS: Android 14; Package: com.example.app'
          },
          {
            id: 'TC-6.3.2-03',
            title: 'Attempt to run EP without platform configuration',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'EP "Unconfigured EP" exists with TCs but no platform configuration set',
            steps: ['Open EP "Unconfigured EP"', 'Click "Execute" button'],
            expectedResults: ['EP detail view opens', 'Error message: "Platform configuration is required before execution. Please configure browser/device and environment." Execution is blocked.'],
            testData: 'EP: "Unconfigured EP" (no platform config)'
          }
          ]
        },
        {
          id: 'US-6.3.3',
          story: 'As a user, I want to set parallel execution settings so that tests run faster',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Concurrency settings, agent distribution',
          testCases: [
          {
            id: 'TC-6.3.3-01',
            title: 'Configure parallel execution with concurrency count',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'EP "Regression EP" exists with 20 TCs; 3 agents are available',
            steps: ['Open EP "Regression EP"', 'Navigate to "Execution Settings" tab', 'Set execution mode to "Parallel"', 'Set concurrency count to 3', 'Enable "Distribute across agents"', 'Save settings'],
            expectedResults: ['EP detail view opens', 'Execution Settings tab loads', 'Mode changes to "Parallel"; concurrency input field appears', 'Concurrency set to 3', 'Agent distribution toggle is enabled; agent list shows 3 available agents', 'Settings saved; summary shows "Parallel (3 threads, 3 agents)"'],
            testData: 'Concurrency: 3; Agents: 3'
          },
          {
            id: 'TC-6.3.3-02',
            title: 'Set concurrency higher than available agents',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'EP exists; only 2 agents are available',
            steps: ['Open the EP and navigate to Execution Settings', 'Set execution mode to "Parallel"', 'Set concurrency count to 10', 'Save settings'],
            expectedResults: ['EP settings open', 'Mode set to Parallel', 'Warning displayed: "Concurrency (10) exceeds available agents (2). Tests will queue on available agents."', 'Settings save successfully with the warning acknowledged'],
            testData: 'Concurrency: 10; Available agents: 2'
          }
          ]
        },
        {
          id: 'US-6.3.4',
          story: 'As a user, I want to bind test data to execution plans so that data-driven runs are configured',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Data set binding, iteration count',
          testCases: [
          {
            id: 'TC-6.3.4-01',
            title: 'Bind a data set to an execution plan and configure iterations',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'EP "Data-Driven EP" exists; data set "LoginCredentials" with 5 rows exists in the Data Management module',
            steps: ['Open EP "Data-Driven EP"', 'Navigate to "Test Data" tab', 'Click "Bind Data Set"', 'Search for and select "LoginCredentials"', 'Set iteration count to 5 (all rows)', 'Map data columns to TC parameters: "username" -> TC param "usr", "password" -> TC param "pwd"', 'Click "Save Binding"'],
            expectedResults: ['EP opens', 'Test Data tab loads showing no current binding', 'Data set selection dialog opens', '"LoginCredentials" selected; preview shows 5 rows with columns', 'Iteration count set to 5', 'Column mapping UI shows successful mapping', 'Binding saved; Test Data tab shows "LoginCredentials (5 iterations)"'],
            testData: 'Data set: "LoginCredentials" (5 rows: username, password columns)'
          },
          {
            id: 'TC-6.3.4-02',
            title: 'Set iteration count greater than available data rows',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'EP exists with bound data set "LoginCredentials" containing 5 rows',
            steps: ['Open the EP Test Data tab', 'Change iteration count to 10', 'Click "Save"'],
            expectedResults: ['Test Data tab loads with current binding', 'Iteration count changed to 10', 'Warning: "Iteration count (10) exceeds data rows (5). Data will cycle from the beginning." or validation error depending on configuration'],
            testData: 'Data rows: 5; Requested iterations: 10'
          },
          {
            id: 'TC-6.3.4-03',
            title: 'Remove data binding from execution plan',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'EP has "LoginCredentials" bound',
            steps: ['Open the EP Test Data tab', 'Click "Remove Binding" next to "LoginCredentials"', 'Confirm removal'],
            expectedResults: ['Test Data tab shows current binding', 'Confirmation dialog: "Remove data binding? TCs will no longer receive data-driven parameters."', 'Binding removed; tab shows "No data set bound"'],
            testData: 'EP with bound data set'
          }
          ]
        },
        {
          id: 'US-6.3.5',
          story: 'As a user, I want to import/export execution plans so that plans are shareable',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Excel import/export with TC mapping',
          testCases: [
          {
            id: 'TC-6.3.5-01',
            title: 'Export an execution plan to Excel',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'EP "Sprint 5 Regression EP" exists with 7 TCs, platform config, and data binding',
            steps: ['Open EP "Sprint 5 Regression EP"', 'Click "Export" button', 'Select format "Excel (.xlsx)"', 'Click "Download"', 'Open the downloaded file'],
            expectedResults: ['EP detail view opens', 'Export options appear', 'Excel format selected', 'File downloads: "Sprint_5_Regression_EP.xlsx"', 'Excel file contains sheets: "EP Details" (name, config, environment), "Test Cases" (TC ID, name, sequence, source, data binding), "Platform Config" (browser, device, environment)'],
            testData: 'EP: "Sprint 5 Regression EP"'
          },
          {
            id: 'TC-6.3.5-02',
            title: 'Import an execution plan from Excel',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User has a valid EP Excel file "Import_EP.xlsx" with 5 TCs that exist in the system',
            steps: ['Navigate to Execution Plans module', 'Click "Import" button', 'Select file "Import_EP.xlsx"', 'Review the import preview showing mapped TCs', 'Click "Import"'],
            expectedResults: ['Module loads', 'Import dialog opens with file picker', 'File is uploaded; parsing begins', 'Preview shows: EP name, 5 TCs with mapping status (all green = matched)', 'EP is created; success toast "Execution plan imported successfully with 5 test cases"'],
            testData: 'File: "Import_EP.xlsx" (5 mapped TCs)'
          },
          {
            id: 'TC-6.3.5-03',
            title: 'Import an Excel file with unmapped TC references',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'User has an Excel file "Bad_Import.xlsx" referencing TC IDs that don\'t exist in the system',
            steps: ['Navigate to Execution Plans module', 'Click "Import"', 'Select file "Bad_Import.xlsx"', 'Review the import preview'],
            expectedResults: ['Module loads', 'Import dialog opens', 'File uploaded and parsed', 'Preview shows: 3 TCs with red "Not Found" status; warning: "3 test cases could not be mapped. They will be skipped during import." User can proceed or cancel.'],
            testData: 'File: "Bad_Import.xlsx" (3 unmapped TC references)'
          }
          ]
        },
        {
          id: 'US-6.3.6',
          story: 'As a user, I want review/approval on execution plans before execution so that governance is enforced',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Approval workflow via review_approve collection, approval chain',
          testCases: [
          {
            id: 'TC-6.3.6-01',
            title: 'Submit an execution plan for approval',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'EP "Production Smoke EP" exists in "Draft" status; approval workflow is enabled; approver "manager@example.com" is configured',
            steps: ['Open EP "Production Smoke EP"', 'Click "Submit for Approval"', 'Select approver "manager@example.com"', 'Add comment "Ready for production smoke run"', 'Click "Submit"'],
            expectedResults: ['EP detail view opens showing status "Draft"', 'Submit for Approval dialog opens', 'Approver selected from the configured approval chain', 'Comment added', 'EP status changes to "Pending Approval"; approver receives notification; "Execute" button is disabled until approved'],
            testData: 'EP: "Production Smoke EP"; Approver: manager@example.com'
          },
          {
            id: 'TC-6.3.6-02',
            title: 'Approve an execution plan',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'EP "Production Smoke EP" is in "Pending Approval" status; logged in as approver (manager@example.com)',
            steps: ['Navigate to "Pending Approvals" queue or open EP directly', 'Open EP "Production Smoke EP"', 'Review the EP details and TC list', 'Click "Approve"', 'Add approval comment "Approved for production"', 'Confirm approval'],
            expectedResults: ['Approval queue shows the pending EP', 'EP opens with approval banner', 'Full EP details are visible for review', 'Approve action initiated', 'Comment added', 'EP status changes to "Approved"; "Execute" button is now enabled; submitter receives approval notification; audit log entry created'],
            testData: 'EP: "Production Smoke EP"'
          },
          {
            id: 'TC-6.3.6-03',
            title: 'Reject an execution plan with reason',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'EP "Incomplete EP" is in "Pending Approval" status; logged in as approver',
            steps: ['Open EP "Incomplete EP"', 'Click "Reject"', 'Enter rejection reason "Missing test data binding for critical TCs"', 'Confirm rejection'],
            expectedResults: ['EP opens with approval banner', 'Rejection dialog opens', 'Reason entered', 'EP status changes to "Rejected"; submitter receives rejection notification with reason; EP can be edited and resubmitted'],
            testData: 'EP: "Incomplete EP"; Reason: "Missing test data binding for critical TCs"'
          }
          ]
        }
        ]
      }
    ]
  },
  {
    id: 7,
    title: 'Test Execution Engine',
    description: '',
    module: 'M7: Test Execution Engine',
    status: 'EXISTING',
    priority: 'P0',
    totalSP: 168,
    features: [
      {
        id: '7.1',
        title: 'Manual Test Execution',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-7.1.1',
          story: 'As a user, I want to execute tests manually step-by-step so that exploratory and manual tests are tracked',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Step-by-step execution UI (35+ components), pass/fail per step',
          testCases: [
          {
            id: 'TC-7.1.1-01',
            title: 'Execute a manual test case step-by-step and mark pass/fail',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; manual execution run is initiated for TC "Login Validation" with 5 steps; EP is in "Approved" status',
            steps: ['Open the manual execution run for TC "Login Validation"', 'View Step 1: "Navigate to login page"', 'Perform the action described in Step 1', 'Mark Step 1 as "Pass"', 'Move to Step 2: "Enter valid username"', 'Mark Step 2 as "Pass"', 'Move to Step 3: "Enter invalid password"', 'Perform the action and mark Step 3 as "Pass"', 'Move to Step 4: "Click Submit"', 'Mark Step 4 as "Fail" and enter actual result "Error message not displayed"', 'Move to Step 5: "Verify error message"', 'Mark Step 5 as "Blocked"', 'Click "Complete Execution"'],
            expectedResults: ['Manual execution UI opens with step list, step details panel, and status buttons', 'Step 1 details shown: action, expected result, test data', 'User performs the action manually', 'Step 1 status changes to green "Pass" icon', 'Step 2 loads with details', 'Step 2 marked as Pass', 'Step 3 loads', 'Step 3 marked as Pass', 'Step 4 loads', 'Step 4 marked as red "Fail"; actual result field captures "Error message not displayed"', 'Step 5 loads', 'Step 5 marked as yellow "Blocked"', 'Execution summary shown: 3 Pass, 1 Fail, 1 Blocked; overall TC status = "Fail"'],
            testData: 'TC: "Login Validation" (5 steps)'
          },
          {
            id: 'TC-7.1.1-02',
            title: 'Resume a partially completed manual execution',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Manual execution for TC "Signup Flow" was started; Steps 1-3 were marked Pass; execution was paused/browser was closed',
            steps: ['Navigate to "In Progress" executions', 'Click "Resume" on the paused execution', 'Verify current step position', 'Mark Step 4 as "Pass"', 'Complete the remaining steps'],
            expectedResults: ['In-progress execution list shows the paused run', 'Execution UI opens', 'Steps 1-3 shown as "Pass" (greyed out/locked); focus is on Step 4', 'Step 4 marked as Pass', 'Execution completes; all prior step statuses are preserved'],
            testData: 'TC: "Signup Flow"; Steps 1-3: Pass (previously saved)'
          },
          {
            id: 'TC-7.1.1-03',
            title: 'Navigate between steps without marking status',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Manual execution is open for a TC with 6 steps',
            steps: ['Open manual execution', 'Click "Next" to go to Step 2 without marking Step 1', 'Click "Previous" to return to Step 1', 'Verify Step 1 status'],
            expectedResults: ['Execution UI opens at Step 1', 'Step 2 loads; Step 1 shows "Not Executed" status', 'Step 1 loads again', 'Step 1 is still "Not Executed"; no data lost'],
            testData: 'TC with 6 steps'
          }
          ]
        },
        {
          id: 'US-7.1.2',
          story: 'As a user, I want to capture screenshots during manual execution so that evidence is recorded',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Screenshot capture button, auto-attach to step',
          testCases: [
          {
            id: 'TC-7.1.2-01',
            title: 'Capture a screenshot during manual step execution',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Manual execution is in progress for a TC; currently on Step 3',
            steps: ['While on Step 3, click the "Capture Screenshot" button', 'Select the screen area or full screen', 'Confirm the capture', 'Verify screenshot is attached to Step 3', 'Click the screenshot thumbnail to view full size'],
            expectedResults: ['Screenshot tool activates (screen overlay or system capture)', 'Area selection works or full screen is captured', 'Screenshot is captured and saved', 'Screenshot thumbnail appears under Step 3 with timestamp; attachment count shows "1"', 'Full-size screenshot opens in a lightbox/modal'],
            testData: 'Step 3 of an active manual execution'
          },
          {
            id: 'TC-7.1.2-02',
            title: 'Capture multiple screenshots for a single step',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Manual execution is in progress; on Step 2',
            steps: ['Capture first screenshot for Step 2', 'Capture second screenshot for Step 2', 'Capture third screenshot for Step 2', 'Verify all screenshots are attached'],
            expectedResults: ['First screenshot attached; thumbnail shown', 'Second screenshot attached; two thumbnails shown', 'Third screenshot attached; three thumbnails shown', 'Step 2 shows "3 attachments"; all screenshots have unique timestamps and can be viewed individually'],
            testData: '3 screenshots for Step 2'
          }
          ]
        },
        {
          id: 'US-7.1.3',
          story: 'As a user, I want to create defects from failed steps so that bugs are linked to test evidence',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: One-click defect creation with pre-filled data',
          testCases: [
          {
            id: 'TC-7.1.3-01',
            title: 'Create a defect from a failed step with pre-filled data',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Manual execution in progress; Step 4 is marked as "Fail" with actual result and screenshot attached',
            steps: ['On failed Step 4, click "Create Defect" button', 'Verify pre-filled defect form', 'Add additional details: severity "High", assign to "developer@example.com"', 'Click "Submit Defect"', 'Verify defect link on the step'],
            expectedResults: ['Defect creation form opens', 'Form pre-filled with: Title = "Step 4 Failed: [step description]"; Description = expected vs actual result; Attachments = screenshot from Step 4; TC reference = linked TC ID; Step reference = Step 4', 'Severity and assignee are set', 'Defect is created; defect ID (e.g., DEF-456) is returned', 'Step 4 shows linked defect badge "DEF-456" clickable to navigate to defect'],
            testData: 'Failed step with screenshot; Severity: High; Assignee: developer@example.com'
          },
          {
            id: 'TC-7.1.3-02',
            title: 'Attempt to create defect from a passed step',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Manual execution in progress; Step 1 is marked as "Pass"',
            steps: ['On passed Step 1, look for "Create Defect" button'],
            expectedResults: ['"Create Defect" button is either hidden or disabled for passed steps; tooltip: "Defects can only be created from failed steps"'],
            testData: 'Passed Step 1'
          }
          ]
        },
        {
          id: 'US-7.1.4',
          story: 'As a user, I want to add comments during manual execution so that observations are documented',
          priority: 'P2',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Per-step comment threads',
          testCases: [
          {
            id: 'TC-7.1.4-01',
            title: 'Add a comment to a step during manual execution',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Manual execution is in progress; on Step 2',
            steps: ['Click the "Comment" icon on Step 2', 'Enter comment "Page load time was 4.2 seconds, which is slower than expected"', 'Click "Post Comment"', 'Verify the comment appears'],
            expectedResults: ['Comment thread panel opens for Step 2', 'Comment text entered in the input field', 'Comment is posted', 'Comment appears with username, timestamp, and text; comment count badge shows "1" on Step 2'],
            testData: 'Comment: "Page load time was 4.2 seconds, which is slower than expected"'
          },
          {
            id: 'TC-7.1.4-02',
            title: 'View comment thread with multiple comments from different users',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Step 3 has 3 comments from 2 different users',
            steps: ['Open the manual execution run', 'Navigate to Step 3', 'Click the comment icon (showing "3")', 'Scroll through the comment thread'],
            expectedResults: ['Execution UI loads', 'Step 3 loads with comment badge "3"', 'Comment thread opens showing 3 comments', 'All 3 comments are visible with correct usernames, timestamps, and text in chronological order'],
            testData: 'Step 3 with 3 comments'
          }
          ]
        }
        ]
      },
      {
        id: '7.2',
        title: 'Web Automation Execution',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-7.2.1',
          story: 'As a user, I want to execute web tests on Chrome/Firefox/Edge/Safari so that cross-browser testing is supported',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Selenium WebDriver 4.x via web-execution-plugin, 100+ @Sync actions, browser selection per run',
          testCases: [
          {
            id: 'TC-7.2.1-01',
            title: 'Execute a web test on Chrome browser',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Web test case "Login Test" exists with 5 automated steps; Chrome browser is available on the agent; EP is configured with Chrome',
            steps: ['Open the EP configured for Chrome', 'Click "Execute"', 'Monitor the execution in real-time', 'Wait for execution to complete', 'Review the execution report'],
            expectedResults: ['EP opens with Chrome configuration visible', 'Execution starts; status changes to "Running"', 'Real-time log shows: Chrome launched, navigation to URL, step-by-step execution', 'Execution completes; status changes to "Completed"', 'Report shows: Browser = Chrome, 5/5 steps passed, execution duration, screenshots per step'],
            testData: 'TC: "Login Test"; Browser: Chrome'
          },
          {
            id: 'TC-7.2.1-02',
            title: 'Execute the same test on multiple browsers sequentially',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Test case exists; EPs configured for Chrome, Firefox, and Edge respectively',
            steps: ['Execute the EP for Chrome and wait for completion', 'Execute the EP for Firefox and wait for completion', 'Execute the EP for Edge and wait for completion', 'Compare results across all three browsers'],
            expectedResults: ['Chrome execution completes successfully', 'Firefox execution completes successfully', 'Edge execution completes successfully', 'Cross-browser comparison shows consistent results; each report tagged with the correct browser name and version'],
            testData: 'Browsers: Chrome, Firefox, Edge'
          },
          {
            id: 'TC-7.2.1-03',
            title: 'Execute web test when specified browser is not installed',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'EP configured for Safari; agent runs on Windows (Safari not available)',
            steps: ['Execute the EP configured for Safari on a Windows agent', 'Observe the execution result'],
            expectedResults: ['Execution starts', 'Execution fails immediately with error: "Browser \'Safari\' is not available on the selected agent. Please install Safari or select a different browser/agent." Status: "Failed"'],
            testData: 'Browser: Safari; Agent OS: Windows'
          }
          ]
        },
        {
          id: 'US-7.2.2',
          story: 'As a user, I want headless browser execution so that CI/CD runs don\'t need a GUI',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Headless mode flag, all browsers supported',
          testCases: [
          {
            id: 'TC-7.2.2-01',
            title: 'Execute a web test in headless Chrome mode',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Web test case exists; EP is configured with Chrome and headless mode enabled',
            steps: ['Open the EP and verify headless mode is enabled in platform config', 'Click "Execute"', 'Monitor execution', 'Review the execution report'],
            expectedResults: ['Platform config shows "Chrome (Headless)"', 'Execution starts', 'No browser window appears on the agent; execution proceeds in background', 'Report shows: Mode = Headless, all steps executed, screenshots captured (headless screenshots)'],
            testData: 'Browser: Chrome Headless'
          },
          {
            id: 'TC-7.2.2-02',
            title: 'Verify headless execution captures screenshots correctly',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'Headless Chrome execution completed with screenshot-on-every-step enabled',
            steps: ['Open the execution report', 'Navigate to step-level details', 'Click on each step\'s screenshot'],
            expectedResults: ['Report loads', 'Each step shows a screenshot thumbnail', 'Screenshots display the correct page content at each step; no blank/black images'],
            testData: 'Headless execution report'
          }
          ]
        },
        {
          id: 'US-7.2.3',
          story: 'As a user, I want self-healing locators during execution so that flaky tests auto-recover',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Healenium v3.5.4 integration, auto-heal report',
          testCases: [
          {
            id: 'TC-7.2.3-01',
            title: 'Self-healing activates when a locator changes',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Test case uses XPath locator `//button[@id=\'submit-btn\']`; the application has changed the button ID to `submit-button`; Healenium is enabled in execution config',
            steps: ['Execute the test case', 'Monitor execution when it reaches the step with the changed locator', 'Wait for execution to complete', 'Review the auto-heal report'],
            expectedResults: ['Execution starts', 'Original locator `//button[@id=\'submit-btn\']` fails; Healenium detects the failure and searches for the best matching element; finds `//button[@id=\'submit-button\']` with high confidence; step continues', 'Execution completes successfully (not failed)', 'Auto-heal report shows: Original locator, healed locator, confidence score, element screenshot; suggestion to update the locator permanently'],
            testData: 'Original: `//button[@id=\'submit-btn\']`; Healed: `//button[@id=\'submit-button\']`'
          },
          {
            id: 'TC-7.2.3-02',
            title: 'Self-healing fails when no matching element exists',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Test case uses locator for an element that has been completely removed from the page; Healenium enabled',
            steps: ['Execute the test case', 'Monitor when the step with the missing element executes', 'Review the result'],
            expectedResults: ['Execution starts', 'Healenium attempts to find a matching element; no suitable match found (confidence below threshold)', 'Step fails with error: "Element not found. Self-healing attempted but no suitable match (confidence < threshold)." Auto-heal report shows the attempted healing with low confidence scores.'],
            testData: 'Locator for completely removed element'
          }
          ]
        },
        {
          id: 'US-7.2.4',
          story: 'As a user, I want shadow DOM and iframe handling so that complex web apps are testable',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Shadow DOM traversal, iframe switching',
          testCases: [
          {
            id: 'TC-7.2.4-01',
            title: 'Interact with elements inside a shadow DOM',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Test case targets a web component with shadow DOM; step action is "Click shadow DOM button"',
            steps: ['Execute the test case with shadow DOM interaction step', 'Monitor the step that accesses shadow DOM', 'Verify the action was performed'],
            expectedResults: ['Execution starts', 'Engine traverses shadow root: finds host element, accesses shadowRoot, locates target element within shadow DOM', 'Button inside shadow DOM is clicked; step passes; screenshot shows the element state after click'],
            testData: 'Shadow DOM host: `#my-component`; Target: `button.submit` inside shadow root'
          },
          {
            id: 'TC-7.2.4-02',
            title: 'Interact with elements inside nested iframes',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Test case has steps that interact with elements inside iframe > nested iframe',
            steps: ['Execute the test case', 'Monitor the step that switches to the outer iframe', 'Monitor the step that switches to the nested iframe', 'Verify the action inside nested iframe'],
            expectedResults: ['Execution starts', 'Engine switches to outer iframe successfully', 'Engine switches to nested iframe successfully', 'Action performed on element inside nested iframe; step passes; engine switches back to default content after the action'],
            testData: 'Outer iframe: `#frame-outer`; Nested iframe: `#frame-inner`; Target element inside nested iframe'
          }
          ]
        },
        {
          id: 'US-7.2.5',
          story: 'As a user, I want screenshot and video capture during execution so that failures are diagnosable',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Per-step screenshots, full execution video',
          testCases: [
          {
            id: 'TC-7.2.5-01',
            title: 'Verify per-step screenshots are captured during execution',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'EP configured with "Screenshot on every step" enabled; TC has 8 steps',
            steps: ['Execute the test case', 'Wait for completion', 'Open the execution report', 'Navigate to step-level detail'],
            expectedResults: ['Execution runs', 'Execution completes', 'Report opens', 'Each of the 8 steps has a screenshot attached; screenshots show the page state at the time of step execution; failed steps show error state'],
            testData: 'TC with 8 steps; Screenshot mode: every step'
          },
          {
            id: 'TC-7.2.5-02',
            title: 'Verify full execution video recording',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'EP configured with "Record Video" enabled',
            steps: ['Execute the test case', 'Wait for completion', 'Open the execution report', 'Click "View Video" button'],
            expectedResults: ['Execution runs with video recording active', 'Execution completes; video file is generated', 'Report shows "Video Available" indicator', 'Video player opens; full execution is replayed showing browser interactions from start to finish'],
            testData: 'Video recording enabled'
          }
          ]
        }
        ]
      },
      {
        id: '7.3',
        title: 'Mobile Execution (Android & iOS)',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-7.3.1',
          story: 'As a user, I want to execute tests on Android devices so that Android apps are tested',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Appium 9.2.3 + UIAutomator2 via android-execution-plugin, ADB device management',
          testCases: [
          {
            id: 'TC-7.3.1-01',
            title: 'Execute a test on a connected Android device',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Android device "Pixel 7" is connected via USB and recognized by ADB; Appium server is running; EP configured for Android with app package "com.example.app"',
            steps: ['Verify device is listed in connected devices', 'Execute the EP', 'Monitor execution on the device', 'Wait for completion', 'Review the report'],
            expectedResults: ['Device "Pixel 7" shows as "Connected" in device manager', 'Execution starts; Appium session created; app installed/launched on device', 'Test steps execute on the device (visible actions)', 'Execution completes; Appium session closed', 'Report shows: Device = Pixel 7, OS = Android 14, all steps with results, device screenshots'],
            testData: 'Device: Pixel 7; App: com.example.app'
          },
          {
            id: 'TC-7.3.1-02',
            title: 'Execute when Android device is disconnected mid-execution',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Android execution is running on a connected device',
            steps: ['Start execution on Android device', 'Disconnect the USB cable during step 3', 'Observe the execution behavior'],
            expectedResults: ['Execution starts normally', 'Device disconnects', 'Execution detects device disconnection; remaining steps marked as "Error"; error message: "Device disconnected during execution"; execution status = "Failed"; partial results up to step 2 are preserved'],
            testData: 'Disconnection during step 3'
          },
          {
            id: 'TC-7.3.1-03',
            title: 'Execute on Android emulator when no physical device is available',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'No physical device connected; Android emulator "Pixel_7_API_34" is configured',
            steps: ['Select emulator "Pixel_7_API_34" in device configuration', 'Execute the EP', 'Monitor the emulator launch', 'Wait for completion'],
            expectedResults: ['Emulator selected in config', 'Execution starts; emulator boots (if not running)', 'App installs and launches on emulator; test steps execute', 'Execution completes successfully on the emulator'],
            testData: 'Emulator: Pixel_7_API_34'
          }
          ]
        },
        {
          id: 'US-7.3.2',
          story: 'As a user, I want to execute tests on iOS devices so that iOS apps are tested',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Appium + XCUITest via ios-execution-plugin, Xcode device management',
          testCases: [
          {
            id: 'TC-7.3.2-01',
            title: 'Execute a test on a connected iOS device',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'iOS device "iPhone 15 Pro" is connected; Xcode recognizes the device; provisioning profile is configured; EP configured for iOS with bundle ID "com.example.iosapp"',
            steps: ['Verify device shows in connected iOS devices list', 'Execute the EP', 'Monitor execution on the iOS device', 'Wait for completion', 'Review the report'],
            expectedResults: ['"iPhone 15 Pro" listed as connected with iOS version', 'Execution starts; WebDriverAgent installed; app launched', 'Test steps execute on the device', 'Execution completes; session closed', 'Report shows: Device = iPhone 15 Pro, OS = iOS 17, step results, screenshots'],
            testData: 'Device: iPhone 15 Pro; Bundle: com.example.iosapp'
          },
          {
            id: 'TC-7.3.2-02',
            title: 'Execute on iOS simulator',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Xcode iOS simulator "iPhone 15 - iOS 17.2" is available; EP configured for iOS simulator',
            steps: ['Select simulator "iPhone 15 - iOS 17.2"', 'Execute the EP', 'Wait for completion'],
            expectedResults: ['Simulator selected', 'Simulator boots; app installs and launches; test steps execute', 'Execution completes; report shows simulator execution details'],
            testData: 'Simulator: iPhone 15 - iOS 17.2'
          }
          ]
        },
        {
          id: 'US-7.3.3',
          story: 'As a user, I want gesture support (tap, swipe, pinch, long-press) so that mobile interactions are tested',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Multi-touch gesture execution',
          testCases: [
          {
            id: 'TC-7.3.3-01',
            title: 'Execute swipe and long-press gestures on mobile',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Mobile test case has steps: swipe left on element, long-press on item, pinch-to-zoom on image; device is connected',
            steps: ['Execute the mobile test', 'Monitor step: "Swipe left on carousel"', 'Monitor step: "Long-press on list item"', 'Monitor step: "Pinch to zoom on map"', 'Review step results'],
            expectedResults: ['Execution starts on device', 'Swipe gesture performed; carousel moves to next item; step passes', 'Long-press performed; context menu appears; step passes', 'Pinch-to-zoom performed; map zooms in; step passes', 'All gesture steps show as passed with screenshots showing post-gesture state'],
            testData: 'Gestures: swipe left, long-press (2 seconds), pinch-to-zoom'
          },
          {
            id: 'TC-7.3.3-02',
            title: 'Execute gesture on a non-interactable element',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Test step attempts to swipe on a disabled/non-visible element',
            steps: ['Execute the test with a swipe action on a hidden element', 'Observe the step result'],
            expectedResults: ['Execution reaches the swipe step', 'Step fails with error: "Cannot perform gesture on element: element is not visible/interactable"; screenshot shows element state'],
            testData: 'Target: hidden or disabled element'
          }
          ]
        },
        {
          id: 'US-7.3.4',
          story: 'As a user, I want app installation, launch, and permission handling so that full app lifecycle is testable',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: APK/IPA install, app state management, permission handling',
          testCases: [
          {
            id: 'TC-7.3.4-01',
            title: 'Install APK, launch app, and handle permission dialogs',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'APK file "app-release.apk" is available; Android device connected; app requires Camera and Location permissions',
            steps: ['Execute test case with steps: install APK, launch app, handle permissions', 'Monitor APK installation', 'Monitor app launch', 'Monitor permission handling for Camera and Location'],
            expectedResults: ['Execution starts', 'APK installed successfully on device', 'App launches to its main screen', 'Permission dialogs auto-handled: Camera permission "Allow" clicked, Location permission "Allow" clicked; app proceeds past permission screens'],
            testData: 'APK: app-release.apk; Permissions: Camera (Allow), Location (Allow)'
          },
          {
            id: 'TC-7.3.4-02',
            title: 'Handle app reinstallation over existing version',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'App v1.0 already installed on device; test case installs v2.0',
            steps: ['Execute test with APK install step (v2.0 over v1.0)', 'Monitor the installation', 'Verify app version after launch'],
            expectedResults: ['Installation begins', 'Existing app is upgraded (or reinstalled per config); no error', 'App launches with v2.0; version verification step passes'],
            testData: 'Existing: v1.0; New: v2.0'
          }
          ]
        },
        {
          id: 'US-7.3.5',
          story: 'As a user, I want biometric testing (fingerprint, face recognition) so that auth flows are testable',
          priority: 'P2',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Biometric simulation on supported devices',
          testCases: [
          {
            id: 'TC-7.3.5-01',
            title: 'Simulate fingerprint authentication during test execution',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'App shows fingerprint prompt; device/emulator supports fingerprint simulation; biometric simulation is configured in test step',
            steps: ['Execute test case that triggers fingerprint authentication', 'Monitor the fingerprint simulation step', 'Verify app proceeds after authentication'],
            expectedResults: ['Execution reaches fingerprint prompt', 'Fingerprint simulation triggered; valid fingerprint simulated', 'App authenticates successfully; next screen loads; step passes'],
            testData: 'Biometric type: Fingerprint; Action: Simulate valid fingerprint'
          },
          {
            id: 'TC-7.3.5-02',
            title: 'Simulate failed biometric authentication',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'App shows fingerprint prompt; test step configured to simulate invalid fingerprint',
            steps: ['Execute test case with invalid fingerprint simulation', 'Monitor the result', 'Verify the app shows authentication failure'],
            expectedResults: ['Execution reaches fingerprint prompt', 'Invalid fingerprint simulated', 'App shows "Authentication failed" message; step passes (negative test validates the error)'],
            testData: 'Biometric type: Fingerprint; Action: Simulate invalid fingerprint'
          }
          ]
        }
        ]
      },
      {
        id: '7.4',
        title: 'Desktop Execution',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-7.4.1',
          story: 'As a user, I want to execute tests on Windows desktop apps so that desktop software is tested',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: WinAppDriver via desktop-execution-plugin, 30+ @Sync actions, classic/modern app support',
          testCases: [
          {
            id: 'TC-7.4.1-01',
            title: 'Execute a test on a classic Windows desktop application',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'WinAppDriver is running; test case targets Windows Calculator (classic); EP configured for Desktop platform',
            steps: ['Execute the EP for desktop test', 'Monitor app launch', 'Monitor step: "Click button 5"', 'Monitor step: "Click button +"', 'Monitor step: "Click button 3"', 'Monitor step: "Click equals"', 'Monitor step: "Verify result is 8"', 'Review the report'],
            expectedResults: ['Execution starts; WinAppDriver session created', 'Calculator app launches', 'Button "5" clicked', 'Button "+" clicked', 'Button "3" clicked', 'Equals clicked', 'Result field shows "8"; assertion passes', 'Report shows all 7 steps passed; screenshots of each step'],
            testData: 'App: Windows Calculator; Operation: 5 + 3 = 8'
          },
          {
            id: 'TC-7.4.1-02',
            title: 'Execute test when desktop app is already running',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Target desktop app "Notepad" is already open',
            steps: ['Execute test targeting Notepad', 'Observe how the engine handles existing instance'],
            expectedResults: ['Execution starts', 'Engine attaches to existing Notepad window (or launches new instance per configuration); test proceeds; step passes'],
            testData: 'App: Notepad; State: already running'
          }
          ]
        },
        {
          id: 'US-7.4.2',
          story: 'As a user, I want keyboard/mouse automation so that desktop interactions are simulated',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Keyboard input, mouse clicks, drag-and-drop, window switching',
          testCases: [
          {
            id: 'TC-7.4.2-01',
            title: 'Perform keyboard input and mouse drag-and-drop',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Desktop test targets a file manager app; steps include keyboard shortcut and drag-and-drop',
            steps: ['Execute test with step: "Type text \'Hello World\' in editor"', 'Monitor step: "Press Ctrl+S to save"', 'Monitor step: "Drag file from folder A to folder B"', 'Verify all actions completed'],
            expectedResults: ['Text "Hello World" typed in the editor field; step passes', 'Ctrl+S keyboard shortcut sent; save dialog appears; step passes', 'Drag-and-drop action performed; file moves from A to B; step passes', 'All actions completed; report shows passing steps with screenshots'],
            testData: 'Text: "Hello World"; Shortcut: Ctrl+S; Drag source/target: folder paths'
          },
          {
            id: 'TC-7.4.2-02',
            title: 'Switch between multiple windows during execution',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Test involves 2 windows: Notepad and Calculator',
            steps: ['Execute step: "Open Notepad and type text"', 'Execute step: "Switch to Calculator window"', 'Execute step: "Perform calculation"', 'Execute step: "Switch back to Notepad"'],
            expectedResults: ['Notepad opens; text typed', 'Focus switches to Calculator window', 'Calculation performed in Calculator', 'Focus returns to Notepad; text from step 1 is preserved'],
            testData: 'Windows: Notepad, Calculator'
          }
          ]
        },
        {
          id: 'US-7.4.3',
          story: 'As a user, I want image-based recognition so that apps without locators are testable',
          priority: 'P2',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Image matching, OCR-based element detection',
          testCases: [
          {
            id: 'TC-7.4.3-01',
            title: 'Click on an element using image-based recognition',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Test step configured with reference image "submit_button.png" for matching; desktop app is displayed',
            steps: ['Execute the test with image-based click step', 'Monitor the image matching process', 'Verify the click was performed at the correct location'],
            expectedResults: ['Execution reaches image-matching step', 'Engine scans the screen, finds a match for "submit_button.png" with confidence >= 80%', 'Click performed at the center of the matched region; step passes; screenshot shows the match location highlighted'],
            testData: 'Reference image: submit_button.png; Confidence threshold: 80%'
          },
          {
            id: 'TC-7.4.3-02',
            title: 'Image-based recognition with no match found',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Reference image does not match any visible screen element',
            steps: ['Execute step with image matching for a non-visible element', 'Observe the result after timeout'],
            expectedResults: ['Engine scans screen repeatedly until timeout', 'Step fails with error: "Image match not found within timeout (30s). Best match confidence: 45% (below threshold 80%)"; screenshot of the actual screen captured'],
            testData: 'Non-matching reference image; Timeout: 30s'
          }
          ]
        }
        ]
      },
      {
        id: '7.5',
        title: 'API & Service Testing',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-7.5.1',
          story: 'As a user, I want to execute REST API tests (GET/POST/PUT/DELETE/PATCH) so that APIs are validated',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Full HTTP method support via api-execution-plugin, headers, body, auth',
          testCases: [
          {
            id: 'TC-7.5.1-01',
            title: 'Execute a POST API request and validate response',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'API test case configured: POST to `https://api.example.com/users`, JSON body, Bearer token auth',
            steps: ['Execute the API test case', 'Monitor the request details sent', 'Verify the response'],
            expectedResults: ['Execution starts; API request sent', 'Request shows: Method = POST, URL correct, Headers include "Authorization: Bearer xxx" and "Content-Type: application/json", Body = `{"name": "John", "email": "john@example.com"}`', 'Response: Status 201 Created, response body contains created user with ID; assertions pass'],
            testData: 'URL: https://api.example.com/users; Body: `{"name": "John", "email": "john@example.com"}`; Auth: Bearer token'
          },
          {
            id: 'TC-7.5.1-02',
            title: 'Execute API test with invalid endpoint (404)',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'API test configured with non-existent endpoint; expected status: 404',
            steps: ['Execute API test to `https://api.example.com/nonexistent`', 'Verify response status assertion'],
            expectedResults: ['Request sent; server returns 404', 'Assertion "Status Code = 404" passes; response body captured in report'],
            testData: 'URL: https://api.example.com/nonexistent; Expected: 404'
          },
          {
            id: 'TC-7.5.1-03',
            title: 'Execute DELETE request and verify resource removal',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User resource exists with ID 123; API test has 2 steps: DELETE then GET',
            steps: ['Execute Step 1: DELETE `https://api.example.com/users/123`', 'Execute Step 2: GET `https://api.example.com/users/123`', 'Verify assertions'],
            expectedResults: ['DELETE returns 200/204', 'GET returns 404', 'Both assertions pass; chained execution confirms resource deletion'],
            testData: 'Resource: User ID 123'
          }
          ]
        },
        {
          id: 'US-7.5.2',
          story: 'As a user, I want GraphQL and gRPC testing so that modern protocols are supported',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: GraphQL query/mutation, gRPC proto file support',
          testCases: [
          {
            id: 'TC-7.5.2-01',
            title: 'Execute a GraphQL query and validate response',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'GraphQL endpoint configured; query to fetch user by ID',
            steps: ['Execute test with GraphQL query: `query { user(id: 1) { name email } }`', 'Verify response data'],
            expectedResults: ['Request sent to GraphQL endpoint with query in body', 'Response contains `{ "data": { "user": { "name": "John", "email": "john@example.com" } } }`; assertions on nested fields pass'],
            testData: 'Endpoint: https://api.example.com/graphql; Query: `{ user(id: 1) { name email } }`'
          },
          {
            id: 'TC-7.5.2-02',
            title: 'Execute a gRPC call with proto file',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'gRPC service running; proto file "user_service.proto" uploaded; method "GetUser" configured',
            steps: ['Execute test with gRPC call to "GetUser" method', 'Provide request message: `{ "user_id": 1 }`', 'Verify response'],
            expectedResults: ['gRPC channel opened; method invoked', 'Request serialized per proto definition', 'Response deserialized; user data returned; assertions on response fields pass'],
            testData: 'Proto: user_service.proto; Method: GetUser; Request: `{ "user_id": 1 }`'
          }
          ]
        },
        {
          id: 'US-7.5.3',
          story: 'As a user, I want 15+ assertion types so that API responses are thoroughly validated',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Equals, contains, regex, JSONPath, XPath assertions',
          testCases: [
          {
            id: 'TC-7.5.3-01',
            title: 'Validate API response using multiple assertion types',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'API test returns JSON response; assertions configured: equals, contains, regex, JSONPath',
            steps: ['Execute API test with assertions:', 'Review assertion results'],
            expectedResults: ['All 5 assertions evaluated', 'Each assertion shows: assertion type, expected value, actual value, pass/fail status; all 5 pass'],
            testData: 'Response: `{"status": "success", "data": {"count": 3, "users": [{"name": "John"}]}}`'
          },
          {
            id: 'TC-7.5.3-02',
            title: 'Assertion failure with detailed mismatch information',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'API test with assertion: JSONPath `$.data.status` equals "active" but actual is "inactive"',
            steps: ['Execute the API test', 'Review the failed assertion'],
            expectedResults: ['Execution completes; assertion fails', 'Report shows: "Assertion Failed: JSONPath $.data.status -- Expected: \'active\', Actual: \'inactive\'"; full response body available for inspection'],
            testData: 'Expected: "active"; Actual: "inactive"'
          }
          ]
        },
        {
          id: 'US-7.5.4',
          story: 'As a user, I want response extraction via JSONPath/XPath/Regex so that values chain between steps',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Response parameter storage, subsequent step reference',
          testCases: [
          {
            id: 'TC-7.5.4-01',
            title: 'Extract value from response and use in subsequent step',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'API test has 2 steps: Step 1 creates user (POST), Step 2 fetches user by extracted ID (GET)',
            steps: ['Execute Step 1: POST create user', 'Extract `user_id` from response using JSONPath `$.data.id`', 'Execute Step 2: GET `/users/{user_id}` using extracted value', 'Verify chaining worked'],
            expectedResults: ['POST returns `{"data": {"id": 456, "name": "John"}}`', '`user_id` extracted as 456 and stored as execution variable', 'GET request sent to `/users/456`; response returns user details', 'Both steps pass; chaining variable visible in execution log'],
            testData: 'Extracted variable: user_id = 456; JSONPath: $.data.id'
          },
          {
            id: 'TC-7.5.4-02',
            title: 'Extract value using regex from response header',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'API response includes header "X-Request-ID: REQ-12345-ABCDE"',
            steps: ['Execute API step', 'Extract request ID using regex `REQ-(\\d+)-(\\w+)` from header "X-Request-ID"', 'Verify extracted value'],
            expectedResults: ['API response received', 'Regex matches; group 1 = "12345", group 2 = "ABCDE" stored as variables', 'Variables available for subsequent steps'],
            testData: 'Header: X-Request-ID: REQ-12345-ABCDE; Regex: `REQ-(\\d+)-(\\w+)`'
          }
          ]
        },
        {
          id: 'US-7.5.5',
          story: 'As a user, I want multiple auth methods (Bearer, Basic, API Key, OAuth2, mTLS) so that secured APIs are testable',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Auth configuration per request',
          testCases: [
          {
            id: 'TC-7.5.5-01',
            title: 'Execute API with OAuth2 authentication',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'OAuth2 configuration: client_id, client_secret, token URL, scope are set; API requires Bearer token from OAuth2',
            steps: ['Configure auth type as "OAuth2 - Client Credentials"', 'Enter client_id, client_secret, token URL, scope', 'Execute the API test', 'Verify token acquisition and request'],
            expectedResults: ['Auth type set to OAuth2', 'Credentials configured', 'Engine first requests token from token URL; then sends API request with acquired Bearer token', 'Token acquired; API request succeeds with 200 status; auth flow visible in execution log'],
            testData: 'Auth: OAuth2; Grant: client_credentials; Token URL: https://auth.example.com/token'
          },
          {
            id: 'TC-7.5.5-02',
            title: 'Execute API with expired/invalid authentication',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Bearer token configured but expired',
            steps: ['Execute API test with expired token', 'Verify response'],
            expectedResults: ['Request sent with expired token', 'Response: 401 Unauthorized; assertion "Status Code = 401" passes (if configured as negative test); error details captured'],
            testData: 'Token: expired Bearer token'
          }
          ]
        },
        {
          id: 'US-7.5.6',
          story: 'As a user, I want SOAP/XML web service testing so that legacy APIs are testable',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: SOAP envelope, XML assertion',
          testCases: [
          {
            id: 'TC-7.5.6-01',
            title: 'Execute a SOAP request and validate XML response',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'SOAP endpoint configured; WSDL available; operation "GetWeather" defined',
            steps: ['Configure SOAP request with envelope containing city "New York"', 'Execute the SOAP test', 'Validate XML response using XPath'],
            expectedResults: ['SOAP envelope constructed with correct namespace and body', 'Request sent; SOAP response received', 'XPath `//weather:Temperature` returns value; assertion passes'],
            testData: 'SOAP operation: GetWeather; City: "New York"'
          },
          {
            id: 'TC-7.5.6-02',
            title: 'Execute SOAP request with malformed XML',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'SOAP request configured with intentionally malformed XML body',
            steps: ['Execute SOAP test with malformed envelope', 'Verify the error'],
            expectedResults: ['Request sent', 'SOAP fault response received; error captured: "SOAP Fault: Invalid XML"; step reports the fault details'],
            testData: 'Malformed SOAP envelope (missing closing tag)'
          }
          ]
        }
        ]
      },
      {
        id: '7.6',
        title: 'Database Testing',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-7.6.1',
          story: 'As a user, I want to execute SQL queries against databases so that data is validated',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: MySQL, Oracle, PostgreSQL, SQL Server, DB2, MongoDB support via db-execution-plugin',
          testCases: [
          {
            id: 'TC-7.6.1-01',
            title: 'Execute a SELECT query on PostgreSQL',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'PostgreSQL connection "QA-DB" is configured; table "users" exists with data',
            steps: ['Execute test step: SQL query `SELECT name, email FROM users WHERE id = 1`', 'Verify query results'],
            expectedResults: ['Connection established to PostgreSQL; query executed', 'Result set returned: 1 row with name="John", email="john@example.com"; assertions on result pass'],
            testData: 'DB: PostgreSQL; Query: `SELECT name, email FROM users WHERE id = 1`'
          },
          {
            id: 'TC-7.6.1-02',
            title: 'Execute query on MongoDB (NoSQL)',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'MongoDB connection configured; collection "orders" exists',
            steps: ['Execute test step: MongoDB query `db.orders.find({status: "active"}).limit(5)`', 'Verify results'],
            expectedResults: ['Connection established; query executed', 'Results show up to 5 active orders; document count and field assertions pass'],
            testData: 'DB: MongoDB; Collection: orders; Filter: status = "active"'
          },
          {
            id: 'TC-7.6.1-03',
            title: 'Execute query with invalid connection string',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Database connection configured with wrong password',
            steps: ['Execute test step with the misconfigured connection', 'Observe the error'],
            expectedResults: ['Connection attempt fails', 'Step fails with error: "Database connection failed: authentication failed for user \'testuser\'"; no query executed'],
            testData: 'Wrong password in connection string'
          }
          ]
        },
        {
          id: 'US-7.6.2',
          story: 'As a user, I want query result validation with assertions so that data integrity is verified',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Row/column assertions, data comparison',
          testCases: [
          {
            id: 'TC-7.6.2-01',
            title: 'Assert row count and column values from query result',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Database query returns 3 rows',
            steps: ['Execute SQL query `SELECT * FROM products WHERE category = \'Electronics\'`', 'Assert row count equals 3', 'Assert column "price" in row 1 is greater than 0', 'Assert column "name" in row 2 contains "Phone"'],
            expectedResults: ['Query returns 3 rows', 'Row count assertion passes (actual: 3, expected: 3)', 'Price assertion passes (actual: 999.99 > 0)', 'Name assertion passes (actual: "Smart Phone" contains "Phone")'],
            testData: 'Category: Electronics; Expected rows: 3'
          },
          {
            id: 'TC-7.6.2-02',
            title: 'Assert on empty result set',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Query returns 0 rows',
            steps: ['Execute SQL query `SELECT * FROM products WHERE category = \'NonExistent\'`', 'Assert row count equals 0'],
            expectedResults: ['Query returns empty result set', 'Row count assertion passes (actual: 0, expected: 0)'],
            testData: 'Category: "NonExistent"; Expected rows: 0'
          }
          ]
        },
        {
          id: 'US-7.6.3',
          story: 'As a user, I want stored procedure execution so that complex DB logic is testable',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Stored procedure call with parameter binding',
          testCases: [
          {
            id: 'TC-7.6.3-01',
            title: 'Execute stored procedure with input/output parameters',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Stored procedure "sp_calculate_discount" exists; accepts input: user_id (INT), returns output: discount_pct (DECIMAL)',
            steps: ['Configure test step to call stored procedure "sp_calculate_discount"', 'Bind input parameter: user_id = 100', 'Execute the step', 'Assert output parameter discount_pct > 0'],
            expectedResults: ['Stored procedure configured', 'Input parameter bound', 'Procedure executes successfully', 'Output: discount_pct = 15.5; assertion passes'],
            testData: 'Procedure: sp_calculate_discount; Input: user_id = 100; Expected output: discount_pct > 0'
          },
          {
            id: 'TC-7.6.3-02',
            title: 'Execute stored procedure with invalid parameter type',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Stored procedure expects INT parameter; test provides STRING',
            steps: ['Configure stored procedure call with parameter user_id = "abc"', 'Execute the step'],
            expectedResults: ['Parameter configured', 'Step fails with error: "Parameter type mismatch: expected INT, received STRING for parameter \'user_id\'"'],
            testData: 'Input: user_id = "abc" (string, not int)'
          }
          ]
        }
        ]
      },
      {
        id: '7.7',
        title: 'SAP Testing',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-7.7.1',
          story: 'As a user, I want to execute tests on SAP GUI so that SAP workflows are automated',
          priority: 'P1',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: SAP execution plugin, transaction code automation, session management',
          testCases: [
          {
            id: 'TC-7.7.1-01',
            title: 'Execute a SAP transaction workflow',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'SAP GUI connected; SAP session established; transaction VA01 (Create Sales Order) is accessible',
            steps: ['Execute test step: Enter transaction code "VA01"', 'Monitor step: Fill in order type "OR"', 'Monitor step: Enter sales org "1000"', 'Monitor step: Click "Enter" to proceed', 'Verify order creation screen loads'],
            expectedResults: ['Transaction VA01 opens in SAP GUI', 'Order type field populated with "OR"', 'Sales org field populated with "1000"', 'System processes the input', 'Sales order creation screen loads; step passes'],
            testData: 'Transaction: VA01; Order Type: OR; Sales Org: 1000'
          },
          {
            id: 'TC-7.7.1-02',
            title: 'Handle SAP session timeout during execution',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'SAP session has a 10-minute timeout; test runs longer than 10 minutes',
            steps: ['Start long-running SAP test', 'Observe behavior when session times out'],
            expectedResults: ['Execution starts', 'Session timeout detected; engine attempts session recovery/reconnection; if recovery fails, step fails with "SAP session timed out" error; partial results preserved'],
            testData: 'Session timeout: 10 minutes'
          }
          ]
        },
        {
          id: 'US-7.7.2',
          story: 'As a user, I want to interact with SAP controls (text fields, buttons, tables) so that SAP forms are testable',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: SAP control locators, data entry, validation',
          testCases: [
          {
            id: 'TC-7.7.2-01',
            title: 'Fill SAP form fields and validate table data',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'SAP transaction screen open with form fields and data table',
            steps: ['Execute step: Enter "Material 001" in material number field', 'Execute step: Set quantity to 10 in quantity field', 'Execute step: Click "Check" button', 'Execute step: Read table row 1 and validate material description'],
            expectedResults: ['Material number field populated', 'Quantity field populated with 10', 'Check button clicked; system validates the entry', 'Table data read; material description matches expected value; assertion passes'],
            testData: 'Material: "Material 001"; Quantity: 10'
          },
          {
            id: 'TC-7.7.2-02',
            title: 'Interact with SAP dropdown and radio buttons',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'SAP screen with dropdown (order type) and radio buttons (delivery options)',
            steps: ['Execute step: Select "Rush Order" from order type dropdown', 'Execute step: Select radio button "Express Delivery"', 'Verify selections'],
            expectedResults: ['Dropdown value set to "Rush Order"', 'Radio button "Express Delivery" selected', 'Both controls show correct selections; screenshot confirms'],
            testData: 'Dropdown: "Rush Order"; Radio: "Express Delivery"'
          }
          ]
        }
        ]
      },
      {
        id: '7.8',
        title: 'Mainframe Testing',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-7.8.1',
          story: 'As a user, I want to execute tests on mainframe terminals so that legacy systems are automated',
          priority: 'P1',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Terminal emulation via mainframe-execution-plugin, screen navigation',
          testCases: [
          {
            id: 'TC-7.8.1-01',
            title: 'Navigate mainframe terminal screens',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Mainframe terminal session established via 3270 emulator; login screen displayed',
            steps: ['Execute step: Enter user ID at row 10, col 25', 'Execute step: Enter password at row 11, col 25', 'Execute step: Press Enter key', 'Execute step: Verify main menu screen loads', 'Execute step: Enter option "3" to navigate to Accounts'],
            expectedResults: ['User ID entered at the correct field position', 'Password entered (masked)', 'Enter key sent; login processed', 'Main menu screen detected; text at row 1 contains "MAIN MENU"', 'Option "3" entered; Accounts screen loads'],
            testData: 'User: TESTUSER; Password: ****; Menu option: 3'
          },
          {
            id: 'TC-7.8.1-02',
            title: 'Handle mainframe connection loss during execution',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Mainframe test execution in progress',
            steps: ['Simulate network disconnection during execution', 'Observe the engine\'s response'],
            expectedResults: ['Connection drops mid-execution', 'Engine detects connection loss; retries connection (configurable retry count); if recovery fails: step fails with "Terminal connection lost"; execution halts; partial results preserved'],
            testData: 'Simulated network failure'
          }
          ]
        },
        {
          id: 'US-7.8.2',
          story: 'As a user, I want to interact with mainframe screens (fields, function keys) so that terminal workflows are testable',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Field positioning, function key simulation, screen validation',
          testCases: [
          {
            id: 'TC-7.8.2-01',
            title: 'Use function keys and validate screen content',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Mainframe terminal at Accounts screen',
            steps: ['Execute step: Enter account number "12345678" at row 5, col 20', 'Execute step: Press F5 (Refresh)', 'Execute step: Validate text at row 8, col 10 contains "ACTIVE"', 'Execute step: Press F3 (Exit) to return to menu'],
            expectedResults: ['Account number entered at the specified position', 'F5 function key sent; screen refreshes with account data', 'Text at specified position is "ACTIVE"; assertion passes', 'F3 sent; screen returns to main menu'],
            testData: 'Account: 12345678; Expected status: ACTIVE; Function keys: F5, F3'
          },
          {
            id: 'TC-7.8.2-02',
            title: 'Enter data in protected field',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Mainframe screen has protected (read-only) fields',
            steps: ['Execute step: Attempt to enter text at a protected field position (row 3, col 10)', 'Observe the result'],
            expectedResults: ['Attempt to type in protected field', 'Step fails with error: "Cannot enter data at position (3,10): field is protected/read-only"; screenshot shows field state'],
            testData: 'Protected field at row 3, col 10'
          }
          ]
        }
        ]
      },
      {
        id: '7.9',
        title: 'Execution Configuration',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-7.9.1',
          story: 'As a user, I want to configure timeouts, retries, and screenshot settings per execution so that runs are customized',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Execution config form with all settings',
          testCases: [
          {
            id: 'TC-7.9.1-01',
            title: 'Configure execution timeout and retry settings',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'EP exists; Execution Configuration tab is accessible',
            steps: ['Open EP and navigate to Execution Configuration', 'Set step timeout to 60 seconds', 'Set overall execution timeout to 30 minutes', 'Set retry count to 2 (retry failed steps)', 'Set screenshot mode to "On Failure Only"', 'Save configuration', 'Execute the EP'],
            expectedResults: ['Configuration form loads with default values', 'Step timeout set to 60s', 'Overall timeout set to 30 min', 'Retry count set to 2', 'Screenshot mode set to failure-only', 'Configuration saved; summary shows custom settings', 'Execution uses custom settings; failed steps are retried up to 2 times; screenshots captured only on failure'],
            testData: 'Step timeout: 60s; Execution timeout: 30min; Retries: 2; Screenshots: on failure'
          },
          {
            id: 'TC-7.9.1-02',
            title: 'Execution timeout triggers correctly',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'EP configured with overall timeout of 2 minutes; test is designed to run for 5 minutes',
            steps: ['Execute the EP', 'Wait for 2 minutes', 'Observe execution behavior'],
            expectedResults: ['Execution starts', '2-minute mark reached', 'Execution forcefully terminated; status = "Timed Out"; completed steps preserved; remaining steps marked as "Not Executed"; notification sent'],
            testData: 'Timeout: 2 minutes; Test duration: ~5 minutes'
          }
          ]
        },
        {
          id: 'US-7.9.2',
          story: 'As a user, I want to select execution mode (local agent vs cloud) so that I choose where tests run',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Mode selector, agent/cloud configuration',
          testCases: [
          {
            id: 'TC-7.9.2-01',
            title: 'Select local agent execution mode',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'At least 1 local agent is registered and online',
            steps: ['Open EP execution settings', 'Select mode "Local Agent"', 'Select agent "Agent-Win-01" from available agents list', 'Execute the EP'],
            expectedResults: ['Settings open', 'Mode set to Local Agent; agent selector appears', '"Agent-Win-01" selected; status shows "Online"', 'Execution runs on Agent-Win-01; execution log shows agent name; results returned from agent'],
            testData: 'Mode: Local Agent; Agent: Agent-Win-01'
          },
          {
            id: 'TC-7.9.2-02',
            title: 'Select cloud execution mode',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Cloud execution is configured (Kubernetes or ACI)',
            steps: ['Open EP execution settings', 'Select mode "Cloud"', 'Select cloud provider "Kubernetes"', 'Configure resource limits (CPU: 2, Memory: 4GB)', 'Execute the EP'],
            expectedResults: ['Settings open', 'Mode set to Cloud; cloud options appear', 'Kubernetes selected', 'Resource limits configured', 'K8s pod provisioned; test executes in cloud container; results streamed back; pod cleaned up after completion'],
            testData: 'Mode: Cloud; Provider: Kubernetes; CPU: 2; Memory: 4GB'
          }
          ]
        }
        ]
      },
      {
        id: '7.10',
        title: 'Cloud Execution',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-7.10.1',
          story: 'As a user, I want on-demand Kubernetes pod provisioning for test execution so that scaling is automatic',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: K8s pod creation via @kubernetes/client-node, resource limits, auto-cleanup',
          testCases: [
          {
            id: 'TC-7.10.1-01',
            title: 'Provision K8s pod for test execution and auto-cleanup',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Kubernetes cluster is configured; namespace "sqa-execution" exists; execution image is available',
            steps: ['Trigger cloud execution for an EP', 'Monitor pod creation', 'Wait for execution to complete', 'Verify pod cleanup'],
            expectedResults: ['Execution triggered', 'K8s pod created in "sqa-execution" namespace with configured resource limits; pod name includes execution ID', 'Test executes in the pod; results streamed to platform', 'Pod terminated and cleaned up after execution; no orphan pods remain'],
            testData: 'Namespace: sqa-execution; Resource limits: CPU 2, Memory 4Gi'
          },
          {
            id: 'TC-7.10.1-02',
            title: 'Handle K8s pod creation failure',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Kubernetes cluster has insufficient resources to create a new pod',
            steps: ['Trigger cloud execution', 'Observe pod creation attempt'],
            expectedResults: ['Execution triggered', 'Pod creation fails; error: "Insufficient resources in cluster to create pod. CPU requested: 2, available: 0.5"; execution status = "Failed"; user notified'],
            testData: 'Requested: CPU 2, Memory 4Gi; Available: CPU 0.5, Memory 1Gi'
          }
          ]
        },
        {
          id: 'US-7.10.2',
          story: 'As a user, I want Azure Container Instance execution so that cloud resources are leveraged',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: ACI container lifecycle via @azure/arm-containerinstance',
          testCases: [
          {
            id: 'TC-7.10.2-01',
            title: 'Execute tests in Azure Container Instance',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Azure subscription configured; resource group "sqa-rg" exists; ACI is the selected cloud provider',
            steps: ['Configure EP for ACI execution', 'Set container image and resource requirements', 'Trigger execution', 'Monitor ACI container lifecycle', 'Verify results and cleanup'],
            expectedResults: ['ACI selected as cloud provider', 'Image and resources configured (CPU: 1, Memory: 2GB)', 'ACI container created in "sqa-rg"', 'Container starts; test executes; logs streamed to platform', 'Results captured; ACI container deleted after completion; Azure resources freed'],
            testData: 'Resource Group: sqa-rg; CPU: 1; Memory: 2GB'
          },
          {
            id: 'TC-7.10.2-02',
            title: 'ACI container fails to start',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Invalid container image specified',
            steps: ['Configure ACI with non-existent image "sqa/nonexistent:latest"', 'Trigger execution'],
            expectedResults: ['Image configured', 'ACI creation fails; error: "Container image pull failed: sqa/nonexistent:latest not found"; execution status = "Failed"; cleanup attempted'],
            testData: 'Image: sqa/nonexistent:latest'
          }
          ]
        },
        {
          id: 'US-7.10.3',
          story: 'As a user, I want container health monitoring and failure recovery so that executions are reliable',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Health checks, auto-restart, failure notification',
          testCases: [
          {
            id: 'TC-7.10.3-01',
            title: 'Container auto-restart on health check failure',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Cloud execution running; health check interval set to 30 seconds; restart policy = "OnFailure"',
            steps: ['Execution running in cloud container', 'Container process crashes mid-execution', 'Monitor health check detection', 'Monitor auto-restart'],
            expectedResults: ['Execution proceeds normally', 'Container process exits unexpectedly', 'Health check detects failure within 30 seconds', 'Container auto-restarts; execution resumes from checkpoint (or restarts from beginning per config); notification sent: "Container restarted due to health check failure"'],
            testData: 'Health interval: 30s; Restart policy: OnFailure'
          },
          {
            id: 'TC-7.10.3-02',
            title: 'Maximum restart attempts exceeded',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Max restart attempts = 3; container keeps crashing',
            steps: ['Execution starts; container crashes', 'Auto-restart 1', 'Container crashes again; auto-restart 2', 'Container crashes again; auto-restart 3', 'Container crashes again (4th time)'],
            expectedResults: ['First crash detected; restart triggered', 'Container restarts (attempt 1 of 3)', 'Restart attempt 2 of 3', 'Restart attempt 3 of 3', 'Max restarts exceeded; execution fails permanently; status = "Failed - Max Restarts Exceeded"; notification sent to user with error details and logs'],
            testData: 'Max restarts: 3; Crash cause: persistent'
          }
          ]
        }
        ]
      }
    ]
  },
  {
    id: 8,
    title: 'Test Recording',
    description: '',
    module: 'M8: Test Recording',
    status: 'EXISTING',
    priority: 'P1',
    totalSP: 37,
    features: [
      {
        id: '8.1',
        title: 'Web Recording (Browser Extension)',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-8.1.1',
          story: 'As a user, I want a browser extension that records my actions so that test steps are auto-generated',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Chrome/Firefox/Edge extension, DOM mutation tracking, action recording',
          testCases: [
          {
            id: 'TC-8.1.1-01',
            title: 'Record user actions using the Chrome browser extension',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'SimplifyQA browser extension is installed on Chrome; user is logged into the extension; a project and module are selected',
            steps: ['Navigate to the target web application (e.g., https://demo.app.com)', 'Click the SimplifyQA extension icon in the toolbar', 'Click "Start Recording"', 'Perform actions: click on login link, type username, type password, click submit', 'Click "Stop Recording" in the extension', 'Review the recorded steps'],
            expectedResults: ['Target application loads', 'Extension popup opens showing project and module', 'Recording indicator appears (red dot / recording badge); DOM mutation tracking starts', 'Each action is captured: Click on "Login" link, SetText "testuser" in username field, SetText "****" in password field, Click on "Submit" button', 'Recording stops; recorded actions displayed in extension panel', '4 steps listed with action types, target elements (locators), and input values'],
            testData: 'URL: https://demo.app.com; Actions: click, type, type, click'
          },
          {
            id: 'TC-8.1.1-02',
            title: 'Record actions with dynamic content changes (DOM mutations)',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Extension is installed; recording is active; target page has AJAX-loaded content',
            steps: ['Start recording', 'Click a button that triggers AJAX content load', 'Wait for dynamic content to appear', 'Click on dynamically loaded element', 'Stop recording', 'Review recorded steps'],
            expectedResults: ['Recording starts', 'Click action on the button is recorded', 'DOM mutation detected; wait/sync point automatically added', 'Click on dynamic element recorded with correct locator', 'Recording stops', 'Steps include: Click button, implicit wait for element, Click dynamic element; locators reflect the dynamic content'],
            testData: 'Page with AJAX-loaded content'
          },
          {
            id: 'TC-8.1.1-03',
            title: 'Attempt to record with extension not authenticated',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Extension is installed but user is not logged in',
            steps: ['Click the extension icon', 'Click "Start Recording"'],
            expectedResults: ['Extension popup opens showing login form', '"Start Recording" is disabled or not visible; message: "Please login to start recording"'],
            testData: 'Unauthenticated extension'
          }
          ]
        },
        {
          id: 'US-8.1.2',
          story: 'As a user, I want element picker for click-based object identification so that locators are created visually',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Click-to-select element, auto-XPath generation',
          testCases: [
          {
            id: 'TC-8.1.2-01',
            title: 'Pick an element and generate locators',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Extension is active; element picker mode is available; target page is loaded',
            steps: ['Click "Element Picker" button in the extension', 'Hover over a submit button on the page', 'Click the button to select it', 'Review generated locators in the element details panel'],
            expectedResults: ['Element picker activates; cursor changes to crosshair; elements highlight on hover', 'Submit button is highlighted with a colored overlay showing tag name and ID', 'Element is selected; details panel opens', 'Multiple locators generated: XPath (`//button[@id=\'submit\']`), CSS Selector (`#submit`), ID (`submit`), Name (if available); confidence score for each; recommended locator highlighted'],
            testData: 'Target element: `<button id="submit" class="btn-primary">Submit</button>`'
          },
          {
            id: 'TC-8.1.2-02',
            title: 'Pick element with no unique identifiers',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Target page has elements without IDs, names, or unique classes',
            steps: ['Activate element picker', 'Click on a `<span>` element with no ID, name, or unique class', 'Review generated locators'],
            expectedResults: ['Element picker activates', 'Element selected', 'Locators generated using: relative XPath (based on text content, position, parent hierarchy), CSS nth-child selector; a warning: "No unique identifier found; generated locator may be fragile"'],
            testData: 'Element: `<span>Click Here</span>` (no id, no class)'
          },
          {
            id: 'TC-8.1.2-03',
            title: 'Pick element inside an iframe',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Page contains an iframe with interactive elements',
            steps: ['Activate element picker', 'Click on an element inside the iframe', 'Review generated locator'],
            expectedResults: ['Element picker activates', 'Element inside iframe is selected (picker traverses iframe boundary)', 'Generated locator includes iframe context: Frame reference + element locator within frame'],
            testData: 'Iframe element: button inside `#content-frame`'
          }
          ]
        },
        {
          id: 'US-8.1.3',
          story: 'As a user, I want recorded actions converted to test steps so that manual recording effort is minimal',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Action-to-step conversion, object auto-creation',
          testCases: [
          {
            id: 'TC-8.1.3-01',
            title: 'Convert recorded actions to test steps and save to test case',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Recording completed with 6 actions; user is on the review screen in the extension',
            steps: ['Review the 6 recorded actions in the extension panel', 'Click "Convert to Test Steps"', 'Select target test case "TC-NewLogin" (or create new)', 'Review converted steps with auto-created objects', 'Click "Save"'],
            expectedResults: ['6 actions listed: Navigate, Click, SetText, SetText, Click, VerifyText', 'Conversion dialog opens', 'Target TC selected/created', '6 test steps created with: Step descriptions auto-generated, Object references auto-created in object repository (e.g., "Login_Username_Field", "Login_Password_Field"), Action types mapped correctly', 'Steps saved to TC-NewLogin; success message; objects added to object repository'],
            testData: '6 recorded actions; Target TC: TC-NewLogin'
          },
          {
            id: 'TC-8.1.3-02',
            title: 'Convert actions when duplicate objects already exist',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'Object "Login_Username_Field" already exists in the object repository; recorded action creates an object with the same locator',
            steps: ['Convert recorded actions to test steps', 'Observe object creation for the duplicate'],
            expectedResults: ['Conversion process starts', 'System detects existing object with matching locator; prompts: "Object \'Login_Username_Field\' already exists with matching locator. Use existing object?" Options: "Use Existing" or "Create New"; if "Use Existing" selected, step references existing object'],
            testData: 'Existing object: Login_Username_Field with XPath `//input[@id=\'username\']`'
          }
          ]
        },
        {
          id: 'US-8.1.4',
          story: 'As a user, I want network request logging during recording so that API calls are captured',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: CDP-based network interception, request/response capture',
          testCases: [
          {
            id: 'TC-8.1.4-01',
            title: 'Capture API calls during web recording',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Extension recording is active; network logging is enabled; target page makes API calls',
            steps: ['Start recording with network logging enabled', 'Perform action that triggers API call (e.g., click "Load Data" button)', 'Stop recording', 'Review network log'],
            expectedResults: ['Recording starts with network interception via CDP', 'API call captured: `GET https://api.example.com/data?page=1`', 'Recording stops', 'Network log shows: Method (GET), URL, Status (200), Request Headers, Response Body, Duration (150ms); option to convert captured API call into an API test step'],
            testData: 'API: GET https://api.example.com/data?page=1'
          },
          {
            id: 'TC-8.1.4-02',
            title: 'Network logging captures failed API calls',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Recording active with network logging; page makes a failing API call',
            steps: ['Perform action that triggers a failing API call (500 error)', 'Stop recording', 'Review network log'],
            expectedResults: ['Failed API call captured', 'Recording stops', 'Network log shows: Status 500, error response body, highlighted in red; useful for debugging'],
            testData: 'API call returning 500 Internal Server Error'
          }
          ]
        }
        ]
      },
      {
        id: '8.2',
        title: 'Mobile Recording',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-8.2.1',
          story: 'As a user, I want to record iOS test actions so that iOS test steps are auto-generated',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Screen mirroring, touch recording, element inspection',
          testCases: [
          {
            id: 'TC-8.2.1-01',
            title: 'Record iOS app interactions via screen mirroring',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'iOS device connected; screen mirroring active; app "ExampleApp" launched; recording module open',
            steps: ['Click "Start iOS Recording"', 'Tap on "Sign In" button on the mirrored screen', 'Type "testuser" in the username field', 'Type "password123" in the password field', 'Tap "Submit"', 'Click "Stop Recording"', 'Review recorded actions'],
            expectedResults: ['Recording starts; screen mirror shows live device screen', 'Tap action recorded with element locator (accessibility ID or XPath)', 'Type action recorded for username field', 'Type action recorded for password field', 'Tap action recorded for Submit button', 'Recording stops', '4 actions listed: Tap (Sign In), SetText (username), SetText (password), Tap (Submit); each with iOS element locators'],
            testData: 'App: ExampleApp; Username: testuser; Password: password123'
          },
          {
            id: 'TC-8.2.1-02',
            title: 'Inspect element properties during iOS recording',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'iOS recording is active; screen mirroring visible',
            steps: ['Click "Inspect Element" mode', 'Tap on an element on the mirrored screen', 'Review element properties'],
            expectedResults: ['Inspect mode activates; cursor changes', 'Element is selected with highlight overlay', 'Properties panel shows: Type (XCUIElement type), Label, Accessibility ID, Value, Frame coordinates, XPath; element hierarchy tree visible'],
            testData: 'Any visible iOS element'
          }
          ]
        },
        {
          id: 'US-8.2.2',
          story: 'As a user, I want to record Android test actions so that Android test steps are auto-generated',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Scrcpy-based recording, gesture capture',
          testCases: [
          {
            id: 'TC-8.2.2-01',
            title: 'Record Android app interactions using Scrcpy',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Android device connected via ADB; Scrcpy mirroring active; app launched',
            steps: ['Click "Start Android Recording"', 'Tap on navigation menu icon', 'Swipe up on the settings list', 'Tap on "Account Settings"', 'Stop recording', 'Review recorded actions'],
            expectedResults: ['Recording starts; Scrcpy mirror shows device screen', 'Tap action recorded with resource-id or XPath locator', 'Swipe gesture recorded with start/end coordinates and direction', 'Tap action recorded', 'Recording stops', '3 actions listed: Tap (menu icon), Swipe (up), Tap (Account Settings); gestures captured with coordinates'],
            testData: 'Android app with navigation menu'
          },
          {
            id: 'TC-8.2.2-02',
            title: 'Record complex gesture (pinch-to-zoom) on Android',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'Android recording active; app shows a zoomable image/map',
            steps: ['Perform pinch-to-zoom gesture on the mirrored screen', 'Stop recording', 'Review the recorded gesture'],
            expectedResults: ['Pinch gesture performed', 'Recording stops', 'Gesture recorded as multi-touch action with two finger touch points, movement vectors, and duration; can be replayed as a test step'],
            testData: 'Pinch-to-zoom on map element'
          }
          ]
        }
        ]
      },
      {
        id: '8.3',
        title: 'Desktop Recording',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-8.3.1',
          story: 'As a user, I want to record desktop application interactions so that desktop test steps are created',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Window/control identification via IRecordingDriver, action recording',
          testCases: [
          {
            id: 'TC-8.3.1-01',
            title: 'Record desktop application interactions',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Desktop recording agent is running; target application (Notepad) is open',
            steps: ['Click "Start Desktop Recording"', 'Select target window "Notepad"', 'Type "Hello World" in the text area', 'Click File > Save As', 'Type filename "test.txt"', 'Click "Save"', 'Stop recording', 'Review recorded steps'],
            expectedResults: ['Recording starts; desktop overlay/indicator shown', 'Notepad window identified and focused', 'Type action recorded with control identifier (AutomationId or Name)', 'Menu click actions recorded: Click "File", Click "Save As"', 'Type action recorded in filename field', 'Click action recorded on Save button', 'Recording stops', '6 steps recorded with desktop control locators (AutomationId, ControlType, Name); each step has action type and target control'],
            testData: 'App: Notepad; Text: "Hello World"; Filename: test.txt'
          },
          {
            id: 'TC-8.3.1-02',
            title: 'Record when target window loses focus',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'Desktop recording is active for Notepad; another window pops up',
            steps: ['During recording, click on a different window (e.g., a notification)', 'Click back on Notepad', 'Continue recording actions in Notepad', 'Stop recording'],
            expectedResults: ['Focus switches away; recording may capture the window switch or pause', 'Focus returns to Notepad', 'Recording continues capturing Notepad actions', 'Recorded steps include window focus actions or only Notepad actions (depending on config); no data loss'],
            testData: 'Primary: Notepad; Interrupting window: notification popup'
          }
          ]
        }
        ]
      },
      {
        id: '8.4',
        title: 'Mainframe Recording',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-8.4.1',
          story: 'As a user, I want to record mainframe terminal interactions so that mainframe test steps are created',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Terminal emulation recording via mainframe-recording-plugin, field capture, dual platform support (Micro Focus/IBM)',
          testCases: [
          {
            id: 'TC-8.4.1-01',
            title: 'Record mainframe terminal interactions',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Mainframe terminal session connected via Micro Focus terminal emulator; login screen displayed; recording module active',
            steps: ['Click "Start Mainframe Recording"', 'Type user ID "TESTUSER" at the user ID field', 'Type password at the password field', 'Press Enter', 'Type "3" at the command line to navigate to menu option 3', 'Press F5 to refresh', 'Stop recording', 'Review recorded steps'],
            expectedResults: ['Recording starts; terminal capture active', 'SetText action recorded at field position (row, col) for user ID', 'SetText action recorded at password field position (masked)', 'Enter key press recorded', 'SetText "3" recorded at command line position', 'Function key F5 recorded', 'Recording stops', '5 steps recorded: SetText (row 10, col 25, "TESTUSER"), SetText (row 11, col 25, "****"), PressKey (Enter), SetText (row 22, col 10, "3"), PressKey (F5); each with field position coordinates'],
            testData: 'Terminal: Micro Focus; User: TESTUSER'
          },
          {
            id: 'TC-8.4.1-02',
            title: 'Record on IBM terminal platform',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'IBM 3270 terminal session connected; recording supports dual platform',
            steps: ['Select platform "IBM 3270" in recording settings', 'Start recording', 'Perform login and navigation actions', 'Stop recording', 'Verify steps use IBM-specific field mapping'],
            expectedResults: ['IBM 3270 platform selected', 'Recording starts with IBM terminal protocol', 'Actions captured', 'Recording stops', 'Steps use IBM 3270 field addresses; compatible with IBM mainframe execution plugin'],
            testData: 'Platform: IBM 3270'
          },
          {
            id: 'TC-8.4.1-03',
            title: 'Record with terminal session disconnection',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Mainframe recording in progress; terminal session disconnects',
            steps: ['Recording is active', 'Terminal session disconnects unexpectedly', 'Observe the recording behavior'],
            expectedResults: ['Recording running', 'Disconnection detected', 'Recording pauses automatically; warning: "Terminal session disconnected. Reconnect to resume recording."; previously recorded steps are preserved and not lost'],
            testData: 'Simulated disconnection during recording'
          }
          ]
        }
        ]
      }
    ]
  },
  {
    id: 9,
    title: 'Scheduling & Pipeline Orchestration',
    description: '',
    module: 'M9: Scheduling & Pipelines',
    status: 'EXISTING',
    priority: 'P0',
    totalSP: 59,
    features: [
      {
        id: '9.1',
        title: 'Scheduled Execution',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-9.1.1',
          story: 'As a user, I want to schedule recurring test executions so that regression runs are automated',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: CRON-based scheduling via node-cron; hourly, daily, weekly, monthly recurrence',
          testCases: [
          {
            id: 'TC-9.1.1-01',
            title: 'Create a daily recurring schedule for an execution plan',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'EP "Nightly Regression" exists and is approved; scheduling module is accessible',
            steps: ['Navigate to Scheduling module', 'Click "Create Schedule"', 'Select EP "Nightly Regression"', 'Set recurrence to "Daily"', 'Set time to "02:00 AM"', 'Set start date to tomorrow', 'Click "Save Schedule"', 'Verify the CRON expression generated'],
            expectedResults: ['Scheduling module loads', 'Create schedule form opens', 'EP selected', 'Recurrence set to Daily', 'Time set to 02:00 AM', 'Start date configured', 'Schedule created; success toast "Schedule created successfully"; schedule appears in list with status "Active"', 'CRON expression shows "0 2 * * *" (daily at 2 AM)'],
            testData: 'EP: "Nightly Regression"; CRON: 0 2 * * *; Recurrence: Daily at 02:00 AM'
          },
          {
            id: 'TC-9.1.1-02',
            title: 'Create a weekly schedule for specific days',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'EP exists; scheduling module accessible',
            steps: ['Create a new schedule', 'Set recurrence to "Weekly"', 'Select days: Monday, Wednesday, Friday', 'Set time to "06:00 AM"', 'Save schedule', 'Verify CRON expression'],
            expectedResults: ['Schedule form opens', 'Weekly recurrence selected; day checkboxes appear', 'Mon, Wed, Fri checked', 'Time set', 'Schedule saved', 'CRON expression: "0 6 * * 1,3,5"'],
            testData: 'Days: Mon, Wed, Fri; Time: 06:00 AM'
          },
          {
            id: 'TC-9.1.1-03',
            title: 'Create schedule with invalid CRON expression',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Advanced CRON input mode available',
            steps: ['Select "Custom CRON" option', 'Enter invalid expression "* * * * * * *" (too many fields)', 'Click "Save"'],
            expectedResults: ['Custom CRON input field appears', 'Expression entered', 'Validation error: "Invalid CRON expression. Please use standard 5-field format (minute hour day month weekday)." Schedule is not created.'],
            testData: 'Invalid CRON: "* * * * * * *"'
          }
          ]
        },
        {
          id: 'US-9.1.2',
          story: 'As a user, I want timezone support for schedules so that global teams can schedule in their timezone',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Timezone selection, UTC conversion',
          testCases: [
          {
            id: 'TC-9.1.2-01',
            title: 'Create schedule in a specific timezone',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is in IST timezone (UTC+5:30); schedule module accessible',
            steps: ['Create a new schedule', 'Set time to "09:00 AM"', 'Select timezone "Asia/Kolkata (IST, UTC+5:30)"', 'Save schedule', 'Switch to UTC view'],
            expectedResults: ['Schedule form opens', 'Time set to 09:00 AM', 'Timezone set to IST', 'Schedule saved with timezone info', 'UTC view shows the schedule at "03:30 AM UTC" (09:00 IST = 03:30 UTC)'],
            testData: 'Local time: 09:00 AM IST; UTC equivalent: 03:30 AM UTC'
          },
          {
            id: 'TC-9.1.2-02',
            title: 'Schedule across daylight saving time transition',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'Schedule configured in timezone "America/New_York" (observes DST)',
            steps: ['Create schedule at "02:00 AM" in EST', 'Observe behavior when DST transition occurs (spring forward: 2 AM becomes 3 AM)'],
            expectedResults: ['Schedule created at 02:00 AM EST', 'During DST transition, schedule adjusts correctly: runs at 03:00 AM EDT (same UTC offset maintained); no missed or duplicate executions'],
            testData: 'Timezone: America/New_York; DST transition date'
          }
          ]
        },
        {
          id: 'US-9.1.3',
          story: 'As a user, I want to enable/disable schedules so that I can pause recurring runs',
          priority: 'P1',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Toggle switch, no deletion required',
          testCases: [
          {
            id: 'TC-9.1.3-01',
            title: 'Disable and re-enable a schedule',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Schedule "Nightly Regression" is active and has upcoming runs',
            steps: ['Navigate to schedule list', 'Find "Nightly Regression" schedule', 'Toggle the "Active" switch to OFF', 'Verify schedule status', 'Wait for the scheduled time to pass', 'Toggle the switch back to ON'],
            expectedResults: ['Schedule list loads', 'Schedule found with Active toggle in ON position', 'Toggle switches to OFF; confirmation: "Schedule paused. No executions will trigger."', 'Status shows "Paused/Disabled"; next run time clears', 'No execution triggered at the scheduled time', 'Toggle back to ON; status = "Active"; next run time recalculated'],
            testData: 'Schedule: "Nightly Regression"'
          },
          {
            id: 'TC-9.1.3-02',
            title: 'Verify disabled schedule does not fire',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Schedule set to run every minute (for testing); schedule is disabled',
            steps: ['Verify schedule is disabled', 'Wait 2 minutes', 'Check execution history'],
            expectedResults: ['Schedule shows as disabled/paused', 'Time passes', 'No new executions created during the disabled period; execution history has no entries for the paused window'],
            testData: 'Schedule CRON: * * * * * (every minute); Status: Disabled'
          }
          ]
        },
        {
          id: 'US-9.1.4',
          story: 'As a user, I want to view schedule execution history so that past runs are auditable',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: History list with status, duration, results link',
          testCases: [
          {
            id: 'TC-9.1.4-01',
            title: 'View execution history for a schedule',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Schedule "Nightly Regression" has executed 5 times in the past week',
            steps: ['Navigate to Scheduling module', 'Click on "Nightly Regression" schedule', 'Click "Execution History" tab', 'Review the history list', 'Click on a specific execution entry to view details'],
            expectedResults: ['Module loads', 'Schedule detail view opens', 'History tab shows a list of past runs', '5 entries displayed with: Execution date/time, Duration (e.g., "12m 34s"), Status (Pass/Fail/Error), TC pass/fail count, link to full report', 'Full execution report opens with step-level details'],
            testData: 'Schedule: "Nightly Regression"; 5 historical runs'
          },
          {
            id: 'TC-9.1.4-02',
            title: 'Filter execution history by date range and status',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Schedule has 20+ executions over the past month',
            steps: ['Open execution history', 'Set date filter: "Last 7 days"', 'Set status filter: "Failed"', 'Review filtered results'],
            expectedResults: ['History loads showing all entries', 'Results filtered to last 7 days', 'Results further filtered to failed runs only', 'Only failed executions from the last 7 days are shown; count matches actual failures'],
            testData: 'Date range: Last 7 days; Status: Failed'
          }
          ]
        },
        {
          id: 'US-9.1.5',
          story: 'As a user, I want execution failure notifications for scheduled runs so that I\'m alerted on failures',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Email/in-app notification via RabbitMQ email queue on schedule failure',
          testCases: [
          {
            id: 'TC-9.1.5-01',
            title: 'Receive email notification on scheduled execution failure',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Schedule "Nightly Regression" is configured with failure notification to "team@example.com"; RabbitMQ email queue is running',
            steps: ['Schedule triggers and executes (with test cases designed to fail)', 'Execution completes with failures', 'Check email inbox for "team@example.com"', 'Review the notification email content'],
            expectedResults: ['Scheduled execution starts automatically', 'Execution completes; 3 out of 10 TCs failed', 'Email received within 5 minutes of execution completion', 'Email contains: Subject "Scheduled Execution Failed: Nightly Regression", body includes execution summary (7 Pass, 3 Fail), failure details, link to full report, timestamp'],
            testData: 'Schedule: "Nightly Regression"; Notification: team@example.com; Expected: 3 failures'
          },
          {
            id: 'TC-9.1.5-02',
            title: 'In-app notification on scheduled execution failure',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'In-app notifications enabled for the schedule owner',
            steps: ['Scheduled execution fails', 'Check in-app notification bell', 'Click the notification'],
            expectedResults: ['Execution completes with failures', 'Notification badge appears on the bell icon; notification reads: "Scheduled run \'Nightly Regression\' failed: 3/10 TCs failed"', 'Clicking notification navigates to the execution report'],
            testData: 'Schedule owner\'s notifications'
          },
          {
            id: 'TC-9.1.5-03',
            title: 'No notification sent when execution passes',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Notification configured for "On Failure Only"; scheduled execution passes',
            steps: ['Scheduled execution runs and all TCs pass', 'Check email and in-app notifications'],
            expectedResults: ['Execution completes: 10/10 TCs pass', 'No failure notification sent (email or in-app); only visible in execution history as "Passed"'],
            testData: 'Notification setting: On Failure Only; Result: All Pass'
          }
          ]
        }
        ]
      },
      {
        id: '9.2',
        title: 'Pipeline Orchestration',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-9.2.1',
          story: 'As a user, I want to create multi-stage test pipelines so that complex test flows are orchestrated',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Pipeline CRUD with stage configuration',
          testCases: [
          {
            id: 'TC-9.2.1-01',
            title: 'Create a multi-stage pipeline',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'EPs exist for: "API Tests", "Web Smoke Tests", "Regression Suite"; pipeline module accessible',
            steps: ['Navigate to Pipelines module', 'Click "Create Pipeline"', 'Enter pipeline name "Release Validation Pipeline"', 'Add Stage 1: Name "API Validation", assign EP "API Tests"', 'Add Stage 2: Name "Smoke Tests", assign EP "Web Smoke Tests"', 'Add Stage 3: Name "Full Regression", assign EP "Regression Suite"', 'Configure Stage 2 to depend on Stage 1 completion', 'Configure Stage 3 to depend on Stage 2 completion', 'Click "Save Pipeline"'],
            expectedResults: ['Pipeline module loads', 'Pipeline creation form opens', 'Name entered', 'Stage 1 added with EP assignment', 'Stage 2 added', 'Stage 3 added', 'Dependency link created: Stage 1 -> Stage 2', 'Dependency link created: Stage 2 -> Stage 3', 'Pipeline saved; visual shows 3 sequential stages connected by arrows; status = "Draft"'],
            testData: 'Pipeline: "Release Validation Pipeline"; 3 stages: API -> Smoke -> Regression'
          },
          {
            id: 'TC-9.2.1-02',
            title: 'Attempt to create pipeline with circular dependency',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Pipeline with Stage A -> Stage B exists',
            steps: ['Edit the pipeline', 'Add dependency: Stage B -> Stage A (creating a cycle)', 'Save'],
            expectedResults: ['Pipeline editor opens', 'Attempt to add circular dependency', 'Validation error: "Circular dependency detected: Stage A -> Stage B -> Stage A. Pipeline cannot have circular dependencies." Save is blocked.'],
            testData: 'Circular: A -> B -> A'
          }
          ]
        },
        {
          id: 'US-9.2.2',
          story: 'As a user, I want sequential and parallel stage execution so that pipeline efficiency is optimized',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Stage dependency management, parallel stage support',
          testCases: [
          {
            id: 'TC-9.2.2-01',
            title: 'Execute pipeline with parallel stages',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Pipeline has: Stage 1 (API Tests), Stage 2a (Chrome Tests) and Stage 2b (Firefox Tests) in parallel after Stage 1, Stage 3 (Report) after both 2a and 2b',
            steps: ['Execute the pipeline', 'Monitor Stage 1 completion', 'Monitor Stages 2a and 2b', 'Monitor Stage 3', 'Review pipeline execution report'],
            expectedResults: ['Pipeline execution starts; Stage 1 begins', 'Stage 1 completes; triggers both 2a and 2b', 'Stages 2a and 2b execute simultaneously (parallel); both show "Running"', 'Stage 3 starts only after both 2a AND 2b complete', 'Report shows: timeline with parallel execution visible; total duration less than sum of all stages (due to parallel execution)'],
            testData: 'Pipeline: 4 stages (1 sequential, 2 parallel, 1 sequential)'
          },
          {
            id: 'TC-9.2.2-02',
            title: 'Pipeline with all sequential stages',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Pipeline with 3 strictly sequential stages',
            steps: ['Execute the pipeline', 'Monitor each stage'],
            expectedResults: ['Pipeline starts; Stage 1 begins', 'Stage 1 completes -> Stage 2 starts -> Stage 2 completes -> Stage 3 starts -> Stage 3 completes; no overlap between stages'],
            testData: '3 sequential stages'
          }
          ]
        },
        {
          id: 'US-9.2.3',
          story: 'As a user, I want conditional execution based on previous stage results so that pipelines are intelligent',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Pass/fail conditions, stage skip logic',
          testCases: [
          {
            id: 'TC-9.2.3-01',
            title: 'Skip stage based on previous stage failure',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Pipeline: Stage 1 -> Stage 2 (condition: proceed only if Stage 1 pass rate >= 80%) -> Stage 3; Stage 1 has a test designed to produce 50% pass rate',
            steps: ['Execute the pipeline', 'Stage 1 executes and completes with 50% pass rate', 'Observe Stage 2 behavior', 'Review pipeline result'],
            expectedResults: ['Pipeline starts', 'Stage 1 completes: 5/10 TCs pass (50%)', 'Stage 2 is SKIPPED; status = "Skipped (condition not met: pass rate 50% < 80%)"', 'Stage 3 behavior depends on its condition; pipeline report shows Stage 2 as skipped with reason'],
            testData: 'Stage 2 condition: pass_rate >= 80%; Stage 1 actual: 50%'
          },
          {
            id: 'TC-9.2.3-02',
            title: 'Conditional execution with "always run" setting',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Pipeline Stage 3 (Cleanup) configured with condition "Always Run" regardless of previous stage results',
            steps: ['Execute pipeline where Stage 1 fails', 'Stage 2 is skipped (conditional)', 'Observe Stage 3 behavior'],
            expectedResults: ['Stage 1 fails', 'Stage 2 skipped', 'Stage 3 (Cleanup) executes regardless because it has "Always Run" condition; pipeline report shows all stages with their statuses'],
            testData: 'Stage 3 condition: Always Run'
          }
          ]
        },
        {
          id: 'US-9.2.4',
          story: 'As a user, I want pipeline versioning and cloning so that pipelines are maintainable',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Version history, deep clone',
          testCases: [
          {
            id: 'TC-9.2.4-01',
            title: 'Clone a pipeline and verify independence',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Pipeline "Release Pipeline v1" exists with 3 stages',
            steps: ['Click "Clone" on "Release Pipeline v1"', 'Name the clone "Release Pipeline v2"', 'Save the clone', 'Modify Stage 2 in "Release Pipeline v2"', 'Verify "Release Pipeline v1" is unchanged'],
            expectedResults: ['Clone dialog opens', 'Name entered', 'Clone created with identical stages and configurations', 'Stage 2 modified in v2', '"Release Pipeline v1" retains original Stage 2 configuration; clones are independent'],
            testData: 'Source: "Release Pipeline v1"; Clone: "Release Pipeline v2"'
          },
          {
            id: 'TC-9.2.4-02',
            title: 'View pipeline version history',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Pipeline has been modified 3 times; each save created a version',
            steps: ['Open pipeline detail', 'Click "Version History"', 'Compare Version 1 and Version 3'],
            expectedResults: ['Pipeline opens', 'Version history shows 3 versions with timestamps, author, and change summary', 'Diff view shows changes between v1 and v3 (added stages, modified conditions, etc.)'],
            testData: '3 versions of the same pipeline'
          }
          ]
        },
        {
          id: 'US-9.2.5',
          story: 'As a user, I want pipeline trigger configuration so that pipelines can be triggered externally',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Webhook triggers, API triggers, schedule triggers',
          testCases: [
          {
            id: 'TC-9.2.5-01',
            title: 'Trigger pipeline via webhook',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Pipeline "CI Pipeline" has webhook trigger enabled; webhook URL generated',
            steps: ['Open pipeline trigger configuration', 'Enable "Webhook Trigger"', 'Copy the generated webhook URL', 'Send a POST request to the webhook URL with payload `{"branch": "main", "commit": "abc123"}`', 'Verify pipeline is triggered'],
            expectedResults: ['Trigger config opens', 'Webhook enabled; URL generated (e.g., `https://sqa.example.com/api/webhooks/pipelines/xyz123`)', 'URL copied', 'POST request sent; 200 OK response received', 'Pipeline execution starts; execution log shows trigger source: "Webhook" with payload data'],
            testData: 'Webhook payload: `{"branch": "main", "commit": "abc123"}`'
          },
          {
            id: 'TC-9.2.5-02',
            title: 'Trigger pipeline via API with authentication',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Pipeline API trigger enabled; API key configured',
            steps: ['Send API request: `POST /api/v2/pipelines/{id}/trigger` with header `X-API-Key: valid-key`', 'Verify pipeline execution'],
            expectedResults: ['API request authenticated and accepted; 202 Accepted response with execution ID', 'Pipeline execution begins; trigger source logged as "API"'],
            testData: 'API Key: valid-key; Endpoint: /api/v2/pipelines/{id}/trigger'
          },
          {
            id: 'TC-9.2.5-03',
            title: 'Trigger pipeline via webhook with invalid secret',
            type: 'Security',
            priority: 'P1',
            preconditions: 'Webhook configured with secret validation',
            steps: ['Send POST to webhook URL without the correct secret/signature', 'Verify response'],
            expectedResults: ['Request sent with invalid/missing secret', 'Response: 401 Unauthorized; pipeline is NOT triggered; security event logged'],
            testData: 'Webhook with missing/invalid secret'
          }
          ]
        }
        ]
      },
      {
        id: '9.3',
        title: 'Workflow Builder',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-9.3.1',
          story: 'As a user, I want a visual drag-and-drop workflow designer so that complex test orchestrations are created visually',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Rete.js 2.4.0-based node graph editor',
          testCases: [
          {
            id: 'TC-9.3.1-01',
            title: 'Create a workflow using drag-and-drop nodes',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Workflow Builder module is accessible; node palette includes: Start, Execution, Decision, End nodes',
            steps: ['Navigate to Workflow Builder', 'Drag a "Start" node onto the canvas', 'Drag an "Execution" node and connect it to Start', 'Configure the Execution node: assign EP "API Tests"', 'Drag a "Decision" node and connect it to the Execution node', 'Drag two "Execution" nodes for the true/false branches', 'Connect Decision "True" output to "Web Tests" execution node', 'Connect Decision "False" output to "Notification" node', 'Add "End" nodes to both branches', 'Save the workflow'],
            expectedResults: ['Visual canvas opens with node palette sidebar (Rete.js)', 'Start node placed on canvas', 'Execution node placed; connection line drawn from Start to Execution', 'EP "API Tests" assigned to the node; node label updates', 'Decision node placed and connected', 'Two execution nodes placed', 'True branch connected', 'False branch connected', 'End nodes placed on both paths', 'Workflow saved; visual graph shows complete flow; validation passes'],
            testData: 'Nodes: Start, Execution (API Tests), Decision, Execution (Web Tests), Notification, 2x End'
          },
          {
            id: 'TC-9.3.1-02',
            title: 'Validate workflow with disconnected nodes',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Workflow has a node that is not connected to any other node',
            steps: ['Create a workflow with a disconnected Execution node', 'Click "Save" or "Validate"'],
            expectedResults: ['Disconnected node exists on canvas', 'Validation error: "Node \'Execution_3\' is not connected to the workflow. All nodes must be part of the flow." Disconnected node highlighted in red.'],
            testData: 'Disconnected node on canvas'
          },
          {
            id: 'TC-9.3.1-03',
            title: 'Delete a node and verify connections update',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Workflow with nodes: Start -> A -> B -> End',
            steps: ['Select node B', 'Press Delete or click "Remove Node"', 'Verify the workflow'],
            expectedResults: ['Node B is selected/highlighted', 'Node B is removed from canvas', 'Connection from A now has a dangling end (no target); user must reconnect A to End; or system auto-connects A to End (depending on implementation)'],
            testData: 'Removing middle node from linear workflow'
          }
          ]
        },
        {
          id: 'US-9.3.2',
          story: 'As a user, I want decision nodes (conditional branching) so that workflows adapt based on results',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: If/else nodes, condition configuration',
          testCases: [
          {
            id: 'TC-9.3.2-01',
            title: 'Configure a decision node with pass rate condition',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Workflow with a Decision node connected after an Execution node',
            steps: ['Double-click the Decision node to configure', 'Set condition: "If pass rate >= 90% then True, else False"', 'Save the configuration', 'Execute the workflow where the preceding execution achieves 95% pass rate', 'Observe which branch is taken'],
            expectedResults: ['Decision configuration dialog opens', 'Condition configured with threshold', 'Configuration saved; node shows ">=90% Pass?"', 'Execution completes with 95% pass rate', 'True branch is taken; False branch is skipped; workflow log shows decision: "95% >= 90% -> True"'],
            testData: 'Condition: pass_rate >= 90%; Actual: 95%'
          },
          {
            id: 'TC-9.3.2-02',
            title: 'Decision node evaluates False branch',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Same decision node as above; preceding execution achieves 70% pass rate',
            steps: ['Execute the workflow where pass rate is 70%', 'Observe which branch is taken'],
            expectedResults: ['Execution completes with 70%', 'False branch taken; True branch skipped; workflow log: "70% < 90% -> False"'],
            testData: 'Condition: pass_rate >= 90%; Actual: 70%'
          }
          ]
        },
        {
          id: 'US-9.3.3',
          story: 'As a user, I want loop nodes so that repeated execution is supported',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: For/while loop nodes, iteration count/condition',
          testCases: [
          {
            id: 'TC-9.3.3-01',
            title: 'Configure a for-loop node to repeat execution 3 times',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Workflow with a Loop node wrapping an Execution node',
            steps: ['Double-click Loop node to configure', 'Set loop type "For" with iteration count = 3', 'Save configuration', 'Execute the workflow', 'Review execution log'],
            expectedResults: ['Loop configuration dialog opens', 'For loop set with 3 iterations', 'Configuration saved; node shows "Loop x3"', 'Workflow executes; enclosed Execution node runs 3 times', 'Execution log shows: Iteration 1 -> result, Iteration 2 -> result, Iteration 3 -> result'],
            testData: 'Loop: For, Iterations: 3'
          },
          {
            id: 'TC-9.3.3-02',
            title: 'While-loop with exit condition',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Workflow with a While loop node; condition: "repeat while pass rate < 100%"; max iterations: 5',
            steps: ['Configure while loop: condition "pass_rate < 100%", max iterations 5', 'Execute workflow (test achieves 100% on iteration 2)', 'Review execution log'],
            expectedResults: ['While loop configured', 'Iteration 1: pass rate 90% (< 100%), loop continues; Iteration 2: pass rate 100% (not < 100%), loop exits', 'Log shows 2 iterations; loop exited due to condition met'],
            testData: 'Condition: pass_rate < 100%; Max: 5; Exit on iteration: 2'
          },
          {
            id: 'TC-9.3.3-03',
            title: 'Loop reaches maximum iteration limit',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'While loop with condition never met; max iterations: 3',
            steps: ['Execute workflow where loop condition is always true', 'Observe behavior at max iteration'],
            expectedResults: ['Loop runs iterations 1, 2, 3', 'After iteration 3, loop exits due to max iteration limit; warning: "Loop exited: maximum iterations (3) reached without condition being met"'],
            testData: 'Max iterations: 3; Condition: always true'
          }
          ]
        },
        {
          id: 'US-9.3.4',
          story: 'As a user, I want webhook and script nodes so that external systems are integrated',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: HTTP call nodes, custom script execution',
          testCases: [
          {
            id: 'TC-9.3.4-01',
            title: 'Execute a webhook node to notify external system',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Workflow includes a Webhook node after an Execution node',
            steps: ['Configure Webhook node: URL = "https://hooks.slack.com/services/xxx", Method = POST, Body = `{"text": "Tests completed: {{pass_rate}}%"}`', 'Execute the workflow', 'Monitor webhook execution', 'Verify external system received the call'],
            expectedResults: ['Webhook node configured with URL, method, body template', 'Workflow runs; execution completes', 'Webhook fires after execution; HTTP POST sent with body `{"text": "Tests completed: 95%"}` (template resolved)', 'Slack channel receives the notification; webhook node shows "200 OK" in workflow log'],
            testData: 'Webhook: Slack; Body template with variable substitution'
          },
          {
            id: 'TC-9.3.4-02',
            title: 'Execute a custom script node',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Workflow includes a Script node',
            steps: ['Configure Script node with JavaScript: `const result = context.previousStage.passRate; return result > 80 ? \'DEPLOY\' : \'HOLD\';`', 'Execute the workflow', 'Review script output'],
            expectedResults: ['Script configured', 'Workflow runs; script executes with access to workflow context', 'Script output: "DEPLOY" (if pass rate > 80%); output available as variable for subsequent nodes'],
            testData: 'Script language: JavaScript; Context variable: previousStage.passRate'
          },
          {
            id: 'TC-9.3.4-03',
            title: 'Webhook node with timeout',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Webhook node configured to call an unresponsive URL; timeout: 10 seconds',
            steps: ['Execute workflow with webhook to unresponsive URL', 'Wait for timeout'],
            expectedResults: ['Webhook fires', 'After 10 seconds: "Webhook timeout: no response from https://unresponsive.example.com within 10s"; node marked as "Failed" or "Warning" (based on config: fail pipeline or continue)'],
            testData: 'URL: unresponsive; Timeout: 10s'
          }
          ]
        }
        ]
      }
    ]
  },
  {
    id: 10,
    title: 'Reporting & Analytics',
    description: '',
    module: 'M10: Reporting & Analytics',
    status: 'EXISTING',
    priority: 'P0',
    totalSP: 63,
    features: [
      {
        id: '10.1',
        title: 'Execution Reports',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-10.1.1',
          story: 'As a user, I want pass/fail/skip distribution reports so that test results are summarized',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Pie/bar chart of result distribution',
          testCases: [
          {
            id: 'TC-10.1.1-01',
            title: 'View pass/fail/skip distribution as pie chart',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Execution completed: 15 Pass, 3 Fail, 2 Skip out of 20 TCs',
            steps: ['Navigate to Execution Reports', 'Select the completed execution run', 'View the distribution chart', 'Hover over chart segments', 'Toggle between pie and bar chart views'],
            expectedResults: ['Reports module loads', 'Execution run selected', 'Pie chart displays: Green (Pass: 75%), Red (Fail: 15%), Yellow (Skip: 10%)', 'Tooltips show: Pass: 15 (75%), Fail: 3 (15%), Skip: 2 (10%)', 'Chart toggles between pie and bar; data remains consistent'],
            testData: 'Results: 15 Pass, 3 Fail, 2 Skip'
          },
          {
            id: 'TC-10.1.1-02',
            title: 'View distribution for an execution with all tests passed',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Execution completed with 10/10 TCs passed',
            steps: ['Open the execution report', 'View distribution chart'],
            expectedResults: ['Report loads', 'Chart shows 100% Pass (single green segment); no Fail or Skip segments; summary: "10/10 Passed"'],
            testData: 'Results: 10 Pass, 0 Fail, 0 Skip'
          }
          ]
        },
        {
          id: 'US-10.1.2',
          story: 'As a user, I want module-wise and suite-wise execution reports so that results are broken down by area',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Grouped result view by module, suite',
          testCases: [
          {
            id: 'TC-10.1.2-01',
            title: 'View execution results grouped by module',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Execution includes TCs from modules: Login (5 TCs), Dashboard (3 TCs), Reports (2 TCs)',
            steps: ['Open execution report', 'Select grouping "By Module"', 'Expand "Login" module', 'Expand "Dashboard" module'],
            expectedResults: ['Report loads', 'Results grouped by module; each module shows pass/fail summary bar', 'Login module: 4 Pass, 1 Fail; individual TC results visible', 'Dashboard module: 3 Pass, 0 Fail; individual TC results visible'],
            testData: 'Modules: Login (4P/1F), Dashboard (3P/0F), Reports (2P/0F)'
          },
          {
            id: 'TC-10.1.2-02',
            title: 'View execution results grouped by suite',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Execution includes TCs from suites: Smoke Suite (5 TCs), Regression Suite (10 TCs)',
            steps: ['Open execution report', 'Select grouping "By Suite"', 'Review suite-level summaries'],
            expectedResults: ['Report loads', 'Results grouped by suite', 'Smoke Suite: 5/5 Pass (100%); Regression Suite: 8/10 Pass (80%); each suite expandable to show individual TC results'],
            testData: 'Suites: Smoke (5P), Regression (8P/2F)'
          },
          {
            id: 'TC-10.1.2-03',
            title: 'Grouped report with TCs not belonging to any suite',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'Execution includes 3 TCs added directly (not from any suite)',
            steps: ['Open report grouped by suite', 'Look for ungrouped TCs'],
            expectedResults: ['Report shows suite groups', 'Ungrouped TCs appear under "Unassigned / Direct" category with their results'],
            testData: '3 TCs without suite assignment'
          }
          ]
        },
        {
          id: 'US-10.1.3',
          story: 'As a user, I want step-level detailed reports with screenshots so that failures are diagnosable',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Step result list, screenshot gallery, error messages',
          testCases: [
          {
            id: 'TC-10.1.3-01',
            title: 'View step-level details with failure screenshots',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Execution completed; TC "Login Test" has 5 steps: 4 passed, 1 failed with screenshot and error message',
            steps: ['Open execution report', 'Click on TC "Login Test"', 'View step-level detail list', 'Click on the failed step (Step 4)', 'View the screenshot gallery'],
            expectedResults: ['Report loads', 'TC detail view opens', '5 steps listed with status icons: Steps 1-3 green (Pass), Step 4 red (Fail), Step 5 yellow (Blocked/Skipped)', 'Failed step expands: error message "Element not found: #submit-btn (TimeoutException after 30s)", expected vs actual result, duration (2.1s)', 'Screenshot gallery shows: Step 4 failure screenshot (page state at failure), option to zoom and download'],
            testData: 'TC: "Login Test"; Failed step: Step 4; Error: TimeoutException'
          },
          {
            id: 'TC-10.1.3-02',
            title: 'View step details for a fully passed test case',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'TC with all steps passed; screenshots captured on every step',
            steps: ['Open TC detail in report', 'Review all steps', 'Browse screenshot gallery'],
            expectedResults: ['TC detail opens; all green', 'Each step shows: action, expected result, actual result (matched), duration; all Pass', 'Screenshot gallery shows chronological screenshots for all steps; can navigate through them'],
            testData: 'TC: all 5 steps passed'
          }
          ]
        },
        {
          id: 'US-10.1.4',
          story: 'As a user, I want execution comparison reports so that trends are visible',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Baseline vs current run comparison',
          testCases: [
          {
            id: 'TC-10.1.4-01',
            title: 'Compare current execution with baseline run',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Baseline run (Run #10) and current run (Run #15) exist for the same EP',
            steps: ['Open current execution report (Run #15)', 'Click "Compare with Baseline"', 'Select Run #10 as baseline', 'Review comparison view'],
            expectedResults: ['Report opens', 'Comparison mode activated', 'Baseline selected', 'Side-by-side comparison: Pass rate (Baseline: 90%, Current: 85%), newly failed TCs highlighted (2 TCs regressed), fixed TCs highlighted (1 TC recovered), duration comparison (Baseline: 15m, Current: 18m)'],
            testData: 'Baseline Run #10: 90% pass, 15m; Current Run #15: 85% pass, 18m'
          },
          {
            id: 'TC-10.1.4-02',
            title: 'Compare when no baseline is available',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'First execution of a new EP; no prior runs exist',
            steps: ['Open execution report', 'Click "Compare with Baseline"'],
            expectedResults: ['Report opens', 'Message: "No previous executions available for comparison. This run will serve as the initial baseline."'],
            testData: 'First run of new EP'
          }
          ]
        },
        {
          id: 'US-10.1.5',
          story: 'As a user, I want execution timeline reports so that duration trends are tracked',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Timeline chart, duration per TC',
          testCases: [
          {
            id: 'TC-10.1.5-01',
            title: 'View execution timeline chart across multiple runs',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'EP has been executed 10 times over the past 2 weeks',
            steps: ['Navigate to timeline reports', 'Select EP "Nightly Regression"', 'Set date range: last 2 weeks', 'View the timeline chart'],
            expectedResults: ['Timeline reports load', 'EP selected', 'Date range set', 'Line chart shows: X-axis = run dates (10 data points), Y-axis = total duration; trend line visible; spikes/anomalies identifiable'],
            testData: '10 runs over 2 weeks'
          },
          {
            id: 'TC-10.1.5-02',
            title: 'View per-TC duration breakdown',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Execution report available with per-TC duration data',
            steps: ['Open timeline report for a specific run', 'View "Duration per Test Case" breakdown', 'Sort by duration descending'],
            expectedResults: ['Report opens', 'Bar chart or table shows each TC with its duration', 'Sorted view reveals slowest TCs at top; e.g., TC-Reporting: 45s, TC-Login: 12s, TC-Search: 8s'],
            testData: 'TC durations: TC-Reporting (45s), TC-Login (12s), TC-Search (8s)'
          }
          ]
        },
        {
          id: 'US-10.1.6',
          story: 'As a user, I want to filter and customize reports so that I see relevant data',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Advanced filter panel, saved report configurations',
          testCases: [
          {
            id: 'TC-10.1.6-01',
            title: 'Apply advanced filters to execution report',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Execution report with 50 TCs across 5 modules; filter panel available',
            steps: ['Open execution report', 'Open advanced filter panel', 'Filter by module: "Login"', 'Filter by status: "Fail"', 'Apply filters'],
            expectedResults: ['Report loads with all 50 TCs', 'Filter panel expands with options: Module, Status, Priority, Duration range, etc.', 'Module filter set to "Login"', 'Status filter set to "Fail"', 'Report shows only failed TCs from the Login module; count updates (e.g., "Showing 2 of 50 TCs")'],
            testData: 'Filters: Module = Login, Status = Fail'
          },
          {
            id: 'TC-10.1.6-02',
            title: 'Save and reload a custom report configuration',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Filters applied as above',
            steps: ['Click "Save Configuration"', 'Name the configuration "Login Failures View"', 'Navigate away from the report', 'Return to reports and click "Saved Configurations"', 'Select "Login Failures View"'],
            expectedResults: ['Save dialog opens', 'Configuration saved', 'User navigates away', 'Saved configurations list shows "Login Failures View"', 'Report loads with the saved filters pre-applied; same 2 TCs displayed'],
            testData: 'Configuration: "Login Failures View"'
          }
          ]
        }
        ]
      },
      {
        id: '10.2',
        title: 'Dashboard & Widgets',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-10.2.1',
          story: 'As a user, I want a real-time QA dashboard so that I have visibility into testing status',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Live dashboard with auto-refresh widgets via Socket.IO',
          testCases: [
          {
            id: 'TC-10.2.1-01',
            title: 'View real-time dashboard with auto-refresh',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Dashboard is configured with widgets; active executions are running',
            steps: ['Navigate to QA Dashboard', 'Observe the dashboard widgets', 'Start a new execution in another browser tab', 'Return to dashboard and observe updates', 'Verify auto-refresh behavior'],
            expectedResults: ['Dashboard loads with configured widgets', 'Widgets show: Active Executions (count), Today\'s Pass Rate (%), Total TCs Executed (number), Execution Queue Depth', 'New execution started', 'Dashboard updates in real-time without manual refresh: Active Executions count increases by 1; progress bar appears for new execution', 'Widgets update via Socket.IO; no page reload; smooth transitions'],
            testData: 'Active executions: 2 -> 3'
          },
          {
            id: 'TC-10.2.1-02',
            title: 'Dashboard with no data (empty state)',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'New project with no executions yet',
            steps: ['Navigate to Dashboard', 'Review widget states'],
            expectedResults: ['Dashboard loads', 'Widgets show empty states: "No executions yet", "0 TCs", "N/A" for pass rate; no errors or broken charts; call-to-action: "Run your first execution"'],
            testData: 'New project, no data'
          }
          ]
        },
        {
          id: 'US-10.2.2',
          story: 'As a user, I want 40+ visualization types (pie, bar, line, heatmap, gauge) so that data is presented meaningfully',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Widget gallery via Chart.js 4.4.1, drag-and-drop placement',
          testCases: [
          {
            id: 'TC-10.2.2-01',
            title: 'Add multiple widget types to dashboard',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Dashboard in edit mode; widget gallery accessible',
            steps: ['Enter dashboard edit mode', 'Click "Add Widget"', 'Select "Pie Chart" widget from gallery', 'Configure: Data source = "Pass/Fail Distribution"', 'Drag and place on dashboard', 'Add a "Gauge" widget for "Pass Rate %"', 'Add a "Line Chart" widget for "Execution Duration Trend"', 'Save dashboard layout'],
            expectedResults: ['Edit mode activated; grid overlay appears', 'Widget gallery opens with 40+ types (pie, bar, line, area, heatmap, gauge, donut, scatter, etc.)', 'Pie chart widget selected', 'Data source configured', 'Widget placed on dashboard via drag-and-drop; snaps to grid', 'Gauge widget added showing pass rate percentage with color zones (red/yellow/green)', 'Line chart added showing trend over time', 'Layout saved; widgets persist after reload'],
            testData: 'Widgets: Pie (distribution), Gauge (pass rate), Line (duration trend)'
          },
          {
            id: 'TC-10.2.2-02',
            title: 'Rearrange widgets via drag-and-drop',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Dashboard has 4 widgets placed',
            steps: ['Enter edit mode', 'Drag the "Pass Rate Gauge" from bottom-right to top-left', 'Save layout', 'Reload the page'],
            expectedResults: ['Edit mode active; widgets become draggable', 'Widget moves to new position; other widgets reflow to accommodate', 'Layout saved', 'Widgets load in the saved positions; gauge is in top-left'],
            testData: '4 widgets; move gauge to top-left'
          }
          ]
        },
        {
          id: 'US-10.2.3',
          story: 'As a user, I want custom metric widgets so that domain-specific KPIs are tracked',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Custom metric definition, widget binding',
          testCases: [
          {
            id: 'TC-10.2.3-01',
            title: 'Create a custom metric widget',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Dashboard edit mode accessible',
            steps: ['Click "Add Custom Metric Widget"', 'Define metric name: "Automation Coverage %"', 'Set formula: "(Automated TCs / Total TCs) * 100"', 'Select visualization: "Gauge"', 'Set thresholds: Red < 50%, Yellow 50-80%, Green > 80%', 'Save and add to dashboard'],
            expectedResults: ['Custom metric creation dialog opens', 'Metric name entered', 'Formula configured with data source references', 'Gauge visualization selected', 'Color thresholds configured', 'Widget shows on dashboard: Automation Coverage = 72% (yellow zone); updates as TCs are added/automated'],
            testData: 'Metric: Automation Coverage; Formula: (Automated/Total)*100; Value: 72%'
          },
          {
            id: 'TC-10.2.3-02',
            title: 'Custom metric with invalid formula',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Custom metric creation dialog open',
            steps: ['Enter formula with undefined variable: "(Unknown_Metric / Total) * 100"', 'Click "Validate"'],
            expectedResults: ['Formula entered', 'Validation error: "Unknown variable \'Unknown_Metric\'. Available variables: Automated_TCs, Total_TCs, Passed_TCs, Failed_TCs, ..."'],
            testData: 'Invalid variable: Unknown_Metric'
          }
          ]
        },
        {
          id: 'US-10.2.4',
          story: 'As a user, I want execution queue depth monitoring so that bottlenecks are visible',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Queue depth widget, agent utilization',
          testCases: [
          {
            id: 'TC-10.2.4-01',
            title: 'View execution queue depth and agent utilization',
            type: 'Positive',
            priority: 'P1',
            preconditions: '5 executions queued; 2 agents available; 2 executions running',
            steps: ['Navigate to Dashboard', 'Locate the Queue Depth widget', 'Locate the Agent Utilization widget', 'Trigger 3 more executions', 'Observe widget updates'],
            expectedResults: ['Dashboard loads', 'Queue Depth widget shows: 3 queued (waiting), 2 running', 'Agent Utilization shows: Agent-01: 100% (busy), Agent-02: 100% (busy)', '3 more executions queued', 'Queue Depth updates to 6 queued, 2 running; utilization remains 100% until current executions complete'],
            testData: 'Queued: 5; Running: 2; Agents: 2'
          },
          {
            id: 'TC-10.2.4-02',
            title: 'Queue depth at zero (no pending executions)',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'No executions queued or running',
            steps: ['View Queue Depth widget', 'View Agent Utilization widget'],
            expectedResults: ['Queue depth shows 0 queued, 0 running; green indicator "All Clear"', 'Agent utilization: Agent-01: 0% (idle), Agent-02: 0% (idle)'],
            testData: 'No active executions'
          }
          ]
        }
        ]
      },
      {
        id: '10.3',
        title: 'PDF/HTML Report Generation',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-10.3.1',
          story: 'As a user, I want PDF execution reports so that reports are shareable offline',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Puppeteer 22.15.0-based PDF generation, branded formatting, V2 templates',
          testCases: [
          {
            id: 'TC-10.3.1-01',
            title: 'Generate a branded PDF execution report',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Execution completed; PDF generation is available; company branding (logo, colors) is configured',
            steps: ['Open execution report', 'Click "Generate PDF"', 'Select template "V2 Detailed Report"', 'Click "Generate"', 'Download the PDF', 'Open and review the PDF'],
            expectedResults: ['Report opens', 'PDF generation options appear', 'V2 template selected', 'PDF generation starts; progress indicator shown', 'PDF file downloads: "Execution_Report_EP123_2026-02-19.pdf"', 'PDF contains: Company logo, branded header, execution summary (pass/fail/skip), module-wise breakdown, step-level details with screenshots embedded, footer with generation timestamp'],
            testData: 'Template: V2 Detailed; Format: PDF'
          },
          {
            id: 'TC-10.3.1-02',
            title: 'Generate PDF for a large execution (100+ TCs)',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Execution with 150 TCs completed; screenshots for each step',
            steps: ['Click "Generate PDF" for the large execution', 'Monitor generation progress', 'Verify the generated PDF'],
            expectedResults: ['Generation initiated', 'Progress bar shows percentage; generation may take 30-60 seconds for large reports', 'PDF is complete; all 150 TCs included; file size reasonable (compressed screenshots); page count appropriate; no missing data or truncation'],
            testData: '150 TCs with screenshots; estimated pages: 200+'
          },
          {
            id: 'TC-10.3.1-03',
            title: 'PDF generation when execution is still in progress',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Execution is currently running (not completed)',
            steps: ['Open the in-progress execution report', 'Click "Generate PDF"'],
            expectedResults: ['Report shows running execution with partial results', 'Warning: "Execution is still in progress. PDF will contain partial results. Generate anyway?" Options: "Generate Partial" or "Wait for Completion"'],
            testData: 'In-progress execution'
          }
          ]
        },
        {
          id: 'US-10.3.2',
          story: 'As a user, I want to schedule report generation and email delivery so that stakeholders receive regular updates',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Scheduled report CRON, email distribution via RabbitMQ',
          testCases: [
          {
            id: 'TC-10.3.2-01',
            title: 'Schedule daily report email delivery',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'EP "Nightly Regression" has scheduled execution at 2 AM; report distribution configured',
            steps: ['Navigate to Report Scheduling', 'Create a report schedule', 'Set trigger: "After execution of \'Nightly Regression\'"', 'Set report template: "Executive Summary"', 'Add recipients: "manager@example.com, qa-team@example.com"', 'Save the schedule', 'Wait for the next nightly run to complete', 'Check recipient inboxes'],
            expectedResults: ['Report scheduling module loads', 'Schedule creation form opens', 'Trigger linked to EP execution completion', 'Template selected', 'Recipients added', 'Schedule saved', 'Nightly run completes', 'Both recipients receive email with: Subject "Nightly Regression Report - 2026-02-19", PDF attachment, inline summary with pass/fail counts, link to full online report'],
            testData: 'Recipients: manager@example.com, qa-team@example.com; Template: Executive Summary'
          },
          {
            id: 'TC-10.3.2-02',
            title: 'Report email delivery failure',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Report schedule exists; email server is unreachable',
            steps: ['Nightly run completes', 'Report generation succeeds', 'Email delivery attempt fails'],
            expectedResults: ['Run completes', 'PDF generated', 'Email delivery fails; system retries 3 times (via RabbitMQ dead letter queue); after all retries fail: notification to admin "Report email delivery failed for \'Nightly Regression Report\'"; report is still available in the system for manual download'],
            testData: 'Email server: unreachable; Retries: 3'
          }
          ]
        },
        {
          id: 'US-10.3.3',
          story: 'As a user, I want HTML report export so that reports are viewable in browsers',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: HTML template, interactive charts',
          testCases: [
          {
            id: 'TC-10.3.3-01',
            title: 'Export execution report as interactive HTML',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Execution completed with results',
            steps: ['Open execution report', 'Click "Export HTML"', 'Download the HTML file', 'Open in a browser', 'Interact with charts in the HTML report'],
            expectedResults: ['Report loads', 'HTML export initiated', 'File downloads: "Report_EP123.html"', 'HTML opens in browser; self-contained (embedded CSS/JS/images); looks formatted and branded', 'Charts are interactive: hover shows tooltips, click filters data, expandable/collapsible sections for TC details'],
            testData: 'HTML report with embedded Chart.js'
          },
          {
            id: 'TC-10.3.3-02',
            title: 'HTML report works offline (no external dependencies)',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'HTML report downloaded; internet disconnected',
            steps: ['Disconnect from internet', 'Open the HTML report in browser', 'Navigate through all sections'],
            expectedResults: ['Internet disconnected', 'HTML loads fully (all resources are inline/embedded)', 'All sections render correctly; charts work; screenshots display; no broken links or missing resources'],
            testData: 'Offline HTML report'
          }
          ]
        }
        ]
      },
      {
        id: '10.4',
        title: 'Flakiness & Performance Analytics',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-10.4.1',
          story: 'As a user, I want flakiness detection and tracking so that unreliable tests are identified',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Flakiness % calculation, configurable threshold',
          testCases: [
          {
            id: 'TC-10.4.1-01',
            title: 'Identify flaky tests based on pass/fail inconsistency',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'TC "Search Test" has been executed 10 times: 7 Pass, 3 Fail (no code changes between runs)',
            steps: ['Navigate to Flakiness Analytics', 'View the flakiness report', 'Locate TC "Search Test"', 'Review flakiness details'],
            expectedResults: ['Flakiness analytics page loads', 'Report shows list of TCs sorted by flakiness percentage', '"Search Test" shows: Flakiness = 30% (3 failures in 10 runs)', 'Details show: Run history (P, P, F, P, P, F, P, P, P, F), flakiness trend over time, suggested action: "Review test stability"'],
            testData: 'TC: "Search Test"; Runs: 10; Failures: 3; Flakiness: 30%'
          },
          {
            id: 'TC-10.4.1-02',
            title: 'Configure flakiness threshold and verify alerts',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Flakiness threshold is configurable',
            steps: ['Navigate to Flakiness Settings', 'Set flakiness threshold to 20%', 'Save settings', 'Review which TCs exceed the threshold'],
            expectedResults: ['Settings page loads', 'Threshold set to 20%', 'Settings saved', 'TCs with flakiness > 20% are flagged with a warning icon; "Search Test" (30%) is flagged; "Login Test" (5%) is not flagged'],
            testData: 'Threshold: 20%; "Search Test": 30% (flagged), "Login Test": 5% (not flagged)'
          },
          {
            id: 'TC-10.4.1-03',
            title: 'Flakiness for a test with only one execution',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'TC has been executed only once',
            steps: ['View flakiness for a single-execution TC'],
            expectedResults: ['Flakiness shows "N/A" or "Insufficient data (minimum 5 runs required)"; TC is not flagged'],
            testData: 'TC with 1 run'
          }
          ]
        },
        {
          id: 'US-10.4.2',
          story: 'As a user, I want flakiness heatmaps so that problematic areas are visually highlighted',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Module/suite heatmap, color-coded by flakiness',
          testCases: [
          {
            id: 'TC-10.4.2-01',
            title: 'View module-level flakiness heatmap',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Multiple modules with varying flakiness levels: Login (5%), Search (35%), Reports (15%), Dashboard (2%)',
            steps: ['Navigate to Flakiness Heatmap view', 'Select granularity: "Module"', 'Review the heatmap', 'Click on the "Search" module cell'],
            expectedResults: ['Heatmap view loads', 'Module-level heatmap displayed', 'Color coding: Dashboard (2%) = green, Login (5%) = green, Reports (15%) = yellow, Search (35%) = red/orange; visual intensity proportional to flakiness', 'Drill-down shows: individual TCs in Search module with their flakiness percentages'],
            testData: 'Modules: Login (5%), Search (35%), Reports (15%), Dashboard (2%)'
          },
          {
            id: 'TC-10.4.2-02',
            title: 'Heatmap with no flaky tests',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'All modules have 0% flakiness',
            steps: ['View flakiness heatmap'],
            expectedResults: ['Entire heatmap is green; message: "No flaky tests detected. All modules show stable test results."'],
            testData: 'All modules: 0% flakiness'
          }
          ]
        },
        {
          id: 'US-10.4.3',
          story: 'As a user, I want self-healing effectiveness metrics so that auto-heal ROI is measured',
          priority: 'P2',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Heal success rate, healed locators count',
          testCases: [
          {
            id: 'TC-10.4.3-01',
            title: 'View self-healing effectiveness dashboard',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Self-healing (Healenium) has been active for 30 days; multiple healing events recorded',
            steps: ['Navigate to Self-Healing Analytics', 'Review the effectiveness metrics', 'View the healed locators list'],
            expectedResults: ['Analytics page loads', 'Metrics displayed: Total heal attempts: 45, Successful heals: 38, Failed heals: 7, Success rate: 84.4%, Tests saved from failure: 38, Estimated time saved: 19 hours (based on average fix time)', 'Healed locators list: original locator, healed locator, heal date, confidence score, status (accepted/pending review)'],
            testData: 'Heal events: 45 attempts, 38 successful; Time period: 30 days'
          },
          {
            id: 'TC-10.4.3-02',
            title: 'Self-healing metrics when healing is disabled',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'Self-healing is disabled in project settings',
            steps: ['Navigate to Self-Healing Analytics'],
            expectedResults: ['Page shows: "Self-healing is currently disabled. Enable Healenium in project settings to track healing metrics." No data displayed.'],
            testData: 'Healenium: disabled'
          }
          ]
        },
        {
          id: 'US-10.4.4',
          story: 'As a user, I want test duration analytics so that slow tests are identified',
          priority: 'P2',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Acceptance Criteria: Duration trend charts, bottleneck identification',
          testCases: [
          {
            id: 'TC-10.4.4-01',
            title: 'Identify slowest test cases from duration analytics',
            type: 'Positive',
            priority: 'P2',
            preconditions: '50 TCs executed multiple times; duration data available',
            steps: ['Navigate to Duration Analytics', 'View "Top 10 Slowest TCs" widget', 'Click on the slowest TC', 'View its duration trend'],
            expectedResults: ['Analytics page loads', 'Top 10 list shows TCs sorted by average duration: #1 "Report Generation Test" (avg 120s), #2 "Data Import Test" (avg 95s), etc.', 'TC detail opens', 'Duration trend chart shows: line graph with 10 data points; recent runs show increasing duration (from 80s to 120s); annotation: "Duration increased 50% over last 10 runs"'],
            testData: 'Slowest TC: "Report Generation Test" avg 120s; Trend: increasing'
          },
          {
            id: 'TC-10.4.4-02',
            title: 'Duration analytics with single execution per TC',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'TCs have only been executed once',
            steps: ['View Duration Analytics', 'Try to view trend for a single-execution TC'],
            expectedResults: ['Analytics loads; shows duration for each TC as a single data point', 'Trend chart shows single data point; message: "Insufficient data for trend analysis. At least 3 executions required for meaningful trends."'],
            testData: 'TCs with 1 execution each'
          }
          ]
        }
        ]
      }
    ]
  }
];
