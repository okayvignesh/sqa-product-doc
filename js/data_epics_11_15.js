/* SimplifyQA - EPICS_11_15 Data (Auto-generated) */
const EPICS_11_15 = [
  {
    id: 11,
    title: 'Defect & Task Management',
    description: '',
    module: 'M11: Defect & Task Management',
    status: 'EXISTING',
    priority: 'P0',
    totalSP: 41,
    features: [
      {
        id: '11.1',
        title: 'Defect Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-11.1.1',
          story: 'As a user, I want to create defects with severity and priority so that bugs are tracked',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Defect CRUD, severity (Critical/High/Medium/Low), priority',
          testCases: [
          {
            id: 'TC-11.1.1-01',
            title: 'Create defect with all required fields',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in and has permission to create defects. At least one project exists.',
            steps: ['Navigate to the Defect Management module.', 'Click "Create Defect" button.', 'Enter defect title: "Login button unresponsive on Safari".', 'Set Severity to "Critical".', 'Set Priority to "High".', 'Enter description: "Login button does not respond to click events on Safari 17.x".', 'Click "Save".'],
            expectedResults: ['Defect Management module loads with defect list.', 'Create defect form/dialog opens.', 'Title field accepts text input.', 'Severity dropdown shows Critical/High/Medium/Low; "Critical" is selected.', 'Priority dropdown shows available priorities; "High" is selected.', 'Description field accepts text.', 'Defect is saved successfully, confirmation message displayed, defect appears in list with correct severity and priority.'],
            testData: 'Title: "Login button unresponsive on Safari", Severity: Critical, Priority: High'
          },
          {
            id: 'TC-11.1.1-02',
            title: 'Create defect without required fields',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'User is logged in with defect creation permissions.',
            steps: ['Navigate to the Defect Management module.', 'Click "Create Defect" button.', 'Leave the title field empty.', 'Leave severity unselected.', 'Click "Save".'],
            expectedResults: ['Module loads successfully.', 'Create defect form opens.', 'Title field is empty.', 'Severity field has no selection.', 'Validation errors display for required fields (title, severity). Defect is NOT saved.'],
            testData: 'None'
          },
          {
            id: 'TC-11.1.1-03',
            title: 'Edit an existing defect',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'At least one defect exists in the project.',
            steps: ['Navigate to the Defect Management module.', 'Click on an existing defect to open its details.', 'Click "Edit" button.', 'Change severity from "Medium" to "High".', 'Update title to "Updated: Login button unresponsive on Safari".', 'Click "Save".'],
            expectedResults: ['Defect list loads.', 'Defect detail view opens.', 'Form switches to edit mode.', 'Severity updates to "High".', 'Title updates in the field.', 'Changes are persisted; defect list reflects updated severity and title.'],
            testData: 'Updated severity: High, Updated title prefix: "Updated:"'
          },
          {
            id: 'TC-11.1.1-04',
            title: 'Delete a defect',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'At least one defect exists that is not linked to active test executions.',
            steps: ['Navigate to the Defect Management module.', 'Select a defect from the list.', 'Click "Delete" action.', 'Confirm deletion in the confirmation dialog.'],
            expectedResults: ['Defect list loads.', 'Defect is selected/highlighted.', 'Confirmation dialog appears asking to confirm deletion.', 'Defect is removed from the list; success message displayed.'],
            testData: 'None'
          }
          ]
        },
        {
          id: 'US-11.1.2',
          story: 'As a user, I want defect status workflow so that bug lifecycle is managed',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Open, In Progress, Fixed, Closed, Reopened',
          testCases: [
          {
            id: 'TC-11.1.2-01',
            title: 'Progress defect through full lifecycle',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'A defect exists with status "Open".',
            steps: ['Open the defect detail view.', 'Change status from "Open" to "In Progress".', 'Save the status change.', 'Change status from "In Progress" to "Fixed".', 'Save the status change.', 'Change status from "Fixed" to "Closed".', 'Save the status change.'],
            expectedResults: ['Defect detail loads with status "Open".', 'Status dropdown allows transition to "In Progress".', 'Status updates to "In Progress"; audit log records the change.', 'Status dropdown allows transition to "Fixed".', 'Status updates to "Fixed"; audit log records the change.', 'Status dropdown allows transition to "Closed".', 'Status updates to "Closed"; audit log records the change.'],
            testData: 'Defect ID with status "Open"'
          },
          {
            id: 'TC-11.1.2-02',
            title: 'Reopen a closed defect',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'A defect exists with status "Closed".',
            steps: ['Open the closed defect detail view.', 'Click "Reopen" or change status to "Reopened".', 'Add a comment explaining the reason for reopening.', 'Save the status change.'],
            expectedResults: ['Defect detail loads with status "Closed".', '"Reopened" status option is available and selected.', 'Comment is entered.', 'Status changes to "Reopened"; the defect reappears in active defect lists.'],
            testData: 'Closed defect ID, Reopen reason: "Bug reproduced on build 2.4.1"'
          },
          {
            id: 'TC-11.1.2-03',
            title: 'Attempt invalid status transition',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'A defect exists with status "Open".',
            steps: ['Open the defect detail view for a defect with status "Open".', 'Attempt to change status directly to "Closed" (skipping In Progress and Fixed).'],
            expectedResults: ['Defect detail loads with status "Open".', '"Closed" is either not available in the dropdown or the system rejects the transition with a validation error indicating the workflow must be followed.'],
            testData: 'Defect with status "Open"'
          }
          ]
        },
        {
          id: 'US-11.1.3',
          story: 'As a user, I want to create defects from failed test steps so that bugs are linked to evidence',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'One-click defect creation from execution results',
          testCases: [
          {
            id: 'TC-11.1.3-01',
            title: 'Create defect from a failed test step',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'A test execution exists with at least one failed test step, including screenshot evidence.',
            steps: ['Navigate to Test Execution Results.', 'Open an execution run that has failed steps.', 'Locate a failed test step.', 'Click the "Create Defect" icon/button on the failed step row.', 'Verify the pre-populated defect form.', 'Click "Save".'],
            expectedResults: ['Execution results page loads.', 'Execution run details display with step results.', 'Failed step is visible with failure indicator.', 'Defect creation form opens with pre-populated fields (test case name, step details, failure screenshot).', 'Form shows linked test case ID, step number, and attached evidence.', 'Defect is created and linked to the test case and execution; link is visible in defect detail.'],
            testData: 'Execution with failed step on TC "Verify login functionality"'
          },
          {
            id: 'TC-11.1.3-02',
            title: 'Verify defect-to-test-step linkage after creation',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A defect was created from a failed test step.',
            steps: ['Open the defect created from a failed test step.', 'Navigate to the "Linked Items" or "Traceability" section.', 'Click the linked test case.', 'Navigate to the linked execution result.'],
            expectedResults: ['Defect detail opens.', 'Linked test case and execution step are displayed.', 'Clicking the test case link navigates to the test case detail.', 'The specific failed step and its evidence (screenshot, logs) are accessible.'],
            testData: 'Defect ID created from failed step'
          },
          {
            id: 'TC-11.1.3-03',
            title: 'Attempt defect creation from a passed test step',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'A test execution exists with passed test steps.',
            steps: ['Navigate to Test Execution Results.', 'Open an execution run.', 'Locate a passed test step.', 'Check if "Create Defect" option is available on the passed step.'],
            expectedResults: ['Execution results page loads.', 'Execution details display.', 'Passed step is visible with success indicator.', '"Create Defect" button is either hidden or disabled for passed steps, or if allowed, a warning is shown indicating the step passed.'],
            testData: 'Execution with all passed steps'
          }
          ]
        },
        {
          id: 'US-11.1.4',
          story: 'As a user, I want to link defects to test cases, requirements, and user stories so that traceability is maintained',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Multi-entity linkage',
          testCases: [
          {
            id: 'TC-11.1.4-01',
            title: 'Link defect to a test case',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'At least one defect and one test case exist in the project.',
            steps: ['Open a defect detail view.', 'Navigate to the "Links" or "Traceability" section.', 'Click "Add Link".', 'Select entity type "Test Case".', 'Search and select a test case by name or ID.', 'Save the link.'],
            expectedResults: ['Defect detail loads.', 'Links section is visible.', 'Link creation dialog opens.', 'Test Case entity type is selectable.', 'Search returns matching test cases; one is selected.', 'Link is saved; test case appears in the defect\'s linked items. The defect also appears in the test case\'s linked defects.'],
            testData: 'Defect: "Login button bug", Test Case: "TC-Verify Login"'
          },
          {
            id: 'TC-11.1.4-02',
            title: 'Link defect to a user story and a requirement',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A defect, a user story, and a requirement (feature/epic) exist.',
            steps: ['Open a defect detail view.', 'Click "Add Link" in the links section.', 'Select entity type "User Story" and link US-001.', 'Click "Add Link" again.', 'Select entity type "Requirement" and link FR-005.', 'Verify all links display in the defect detail.'],
            expectedResults: ['Defect detail loads.', 'Link creation dialog opens.', 'US-001 is linked successfully.', 'Link creation dialog opens again.', 'FR-005 is linked successfully.', 'Both US-001 and FR-005 appear in the defect\'s linked items section.'],
            testData: 'Defect ID, US-001, FR-005'
          },
          {
            id: 'TC-11.1.4-03',
            title: 'Remove an existing link from a defect',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'A defect has at least one linked entity.',
            steps: ['Open a defect with linked items.', 'Navigate to the links section.', 'Click "Remove" or "Unlink" on a linked test case.', 'Confirm the removal.'],
            expectedResults: ['Defect detail loads with linked items.', 'Links section shows existing links.', 'Removal confirmation dialog appears.', 'Link is removed; the test case no longer appears in linked items. The defect no longer appears in the test case\'s linked defects.'],
            testData: 'Defect with linked TC'
          }
          ]
        },
        {
          id: 'US-11.1.5',
          story: 'As a user, I want defect comments and attachments so that collaboration on bugs is supported',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Comment threads, file attachments',
          testCases: [
          {
            id: 'TC-11.1.5-01',
            title: 'Add a comment to a defect',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'A defect exists and user has comment permissions.',
            steps: ['Open a defect detail view.', 'Scroll to the Comments section.', 'Type a comment: "Reproduced on Chrome 120. See attached screenshot."', 'Click "Post Comment".'],
            expectedResults: ['Defect detail loads.', 'Comments section is visible with input field.', 'Text is entered in the comment field.', 'Comment is posted; it appears in the comment thread with author name and timestamp.'],
            testData: 'Comment text: "Reproduced on Chrome 120. See attached screenshot."'
          },
          {
            id: 'TC-11.1.5-02',
            title: 'Upload an attachment to a defect',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A defect exists and user has attachment permissions.',
            steps: ['Open a defect detail view.', 'Navigate to the Attachments section.', 'Click "Attach File".', 'Select a PNG file (2MB) from the file picker.', 'Confirm upload.'],
            expectedResults: ['Defect detail loads.', 'Attachments section is visible.', 'File picker dialog opens.', 'File is selected.', 'File uploads successfully; attachment appears in the list with filename, size, and upload timestamp. File is downloadable.'],
            testData: 'File: screenshot_bug.png (2MB)'
          },
          {
            id: 'TC-11.1.5-03',
            title: 'Upload a file exceeding maximum size limit',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'A defect exists. System has a file size limit configured (e.g., 25MB).',
            steps: ['Open a defect detail view.', 'Click "Attach File".', 'Select a file that exceeds the maximum allowed size (e.g., 30MB video file).', 'Attempt to upload.'],
            expectedResults: ['Defect detail loads.', 'File picker opens.', 'File is selected.', 'Upload is rejected with an error message indicating the file exceeds the maximum allowed size.'],
            testData: 'File: large_video.mp4 (30MB)'
          }
          ]
        },
        {
          id: 'US-11.1.6',
          story: 'As a user, I want Jira/Azure sync for defects so that bugs are mirrored to external tools',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Bidirectional defect synchronization via integration services',
          testCases: [
          {
            id: 'TC-11.1.6-01',
            title: 'Sync a defect from SimplifyQA to Jira',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Jira integration is configured and active. Field mappings are set up.',
            steps: ['Create a new defect in SimplifyQA with title "API returns 500 on POST /users", severity "High", priority "High".', 'Trigger sync (manual or wait for auto-sync).', 'Log in to Jira and search for the synced issue.', 'Verify the Jira issue fields match the SimplifyQA defect.'],
            expectedResults: ['Defect is created in SimplifyQA.', 'Sync process completes without errors.', 'A corresponding Jira issue is found in the mapped project.', 'Jira issue has matching title, severity/priority (per field mapping), and a link back to SimplifyQA.'],
            testData: 'Title: "API returns 500 on POST /users", Severity: High, Priority: High'
          },
          {
            id: 'TC-11.1.6-02',
            title: 'Sync a defect from Jira to SimplifyQA',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Jira integration is configured. Bidirectional sync is enabled.',
            steps: ['Create a new bug in Jira with summary "UI crash on form submit", priority "Highest".', 'Trigger sync or wait for webhook event.', 'Navigate to SimplifyQA Defect Management.', 'Search for the synced defect.'],
            expectedResults: ['Jira bug is created.', 'Sync processes the new Jira issue.', 'Defect list loads.', 'A new defect appears in SimplifyQA with mapped fields from the Jira bug, including a link to the Jira issue.'],
            testData: 'Jira summary: "UI crash on form submit", Jira priority: Highest'
          },
          {
            id: 'TC-11.1.6-03',
            title: 'Sync failure handling when integration credentials expire',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Jira integration was previously configured. API token has been revoked or expired.',
            steps: ['Create a new defect in SimplifyQA.', 'Trigger sync.', 'Check the sync logs.'],
            expectedResults: ['Defect is created locally.', 'Sync attempt is made.', 'Sync log shows an authentication error with a clear message indicating credentials have expired. Defect remains in SimplifyQA in an "unsynced" state.'],
            testData: 'Expired API token'
          }
          ]
        },
        {
          id: 'US-11.1.7',
          story: 'As a user, I want defect metrics (injection rate, resolution time, escape rate) so that quality trends are tracked',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Defect analytics dashboard',
          testCases: [
          {
            id: 'TC-11.1.7-01',
            title: 'View defect metrics dashboard',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Project has at least 20 defects in various statuses with historical data spanning 2+ sprints.',
            steps: ['Navigate to Defect Management > Metrics/Analytics.', 'Select the current project.', 'Set date range to "Last 3 months".', 'Review displayed metrics: injection rate, resolution time, escape rate.'],
            expectedResults: ['Analytics dashboard loads.', 'Project is selected.', 'Date range filter is applied.', 'Dashboard shows: defect injection rate chart, average resolution time, defect escape rate, and trends over the selected period.'],
            testData: 'Date range: Last 3 months'
          },
          {
            id: 'TC-11.1.7-02',
            title: 'View metrics with no defect data',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'A new project with zero defects.',
            steps: ['Navigate to Defect Management > Metrics/Analytics.', 'Select the empty project.'],
            expectedResults: ['Analytics dashboard loads.', 'Dashboard displays a meaningful empty state message (e.g., "No defect data available for this project") instead of broken charts or errors.'],
            testData: 'Empty project with no defects'
          }
          ]
        }
        ]
      },
      {
        id: '11.2',
        title: 'Task Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-11.2.1',
          story: 'As a user, I want to create and assign tasks so that work items are tracked',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Task CRUD, assignee, due date, priority',
          testCases: [
          {
            id: 'TC-11.2.1-01',
            title: 'Create a task with all fields',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in. Project exists with at least one team member.',
            steps: ['Navigate to Task Management.', 'Click "Create Task".', 'Enter title: "Write API integration tests for /orders endpoint".', 'Set assignee to team member "John Doe".', 'Set due date to 2 weeks from today.', 'Set priority to "High".', 'Click "Save".'],
            expectedResults: ['Task Management module loads.', 'Task creation form opens.', 'Title is entered.', 'Assignee dropdown shows team members; "John Doe" is selected.', 'Due date is set via date picker.', 'Priority is set to "High".', 'Task is created and appears in the task list. John Doe receives a notification.'],
            testData: 'Title: "Write API integration tests for /orders endpoint", Assignee: John Doe, Priority: High'
          },
          {
            id: 'TC-11.2.1-02',
            title: 'Create a task without an assignee',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'User is logged in with task creation permissions.',
            steps: ['Navigate to Task Management.', 'Click "Create Task".', 'Enter title: "Review test plan document".', 'Leave assignee blank.', 'Set due date and priority.', 'Click "Save".'],
            expectedResults: ['Module loads.', 'Form opens.', 'Title is entered.', 'Assignee is left as "Unassigned".', 'Due date and priority are set.', 'Task is created as "Unassigned"; it appears in the backlog/unassigned view.'],
            testData: 'Title: "Review test plan document", Assignee: None'
          },
          {
            id: 'TC-11.2.1-03',
            title: 'Create a task with a past due date',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'User is logged in.',
            steps: ['Navigate to Task Management.', 'Click "Create Task".', 'Enter task title.', 'Set due date to a date in the past.', 'Click "Save".'],
            expectedResults: ['Module loads.', 'Form opens.', 'Title is entered.', 'Date picker allows selection or warns about past date.', 'System either rejects the past date with a validation warning or creates the task with an "overdue" indicator.'],
            testData: 'Due date: yesterday\'s date'
          }
          ]
        },
        {
          id: 'US-11.2.2',
          story: 'As a user, I want task status tracking so that progress is visible',
          priority: 'P1',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Open, In Progress, Done',
          testCases: [
          {
            id: 'TC-11.2.2-01',
            title: 'Update task status through workflow',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'A task exists with status "Open".',
            steps: ['Open the task detail view.', 'Change status from "Open" to "In Progress".', 'Save.', 'Change status from "In Progress" to "Done".', 'Save.'],
            expectedResults: ['Task detail loads with status "Open".', 'Status changes to "In Progress".', 'Status is persisted; task list reflects "In Progress".', 'Status changes to "Done".', 'Status is persisted; task list reflects "Done"; completion timestamp is recorded.'],
            testData: 'Task with status "Open"'
          },
          {
            id: 'TC-11.2.2-02',
            title: 'Filter tasks by status',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Tasks exist in Open, In Progress, and Done statuses.',
            steps: ['Navigate to Task Management list view.', 'Apply filter: Status = "In Progress".', 'Verify results.', 'Clear filter and apply: Status = "Done".', 'Verify results.'],
            expectedResults: ['Full task list loads.', 'Filter is applied.', 'Only "In Progress" tasks are displayed.', 'Filter changes to "Done".', 'Only "Done" tasks are displayed.'],
            testData: 'Multiple tasks across all statuses'
          }
          ]
        },
        {
          id: 'US-11.2.3',
          story: 'As a user, I want to link tasks to other entities so that context is maintained',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Task-to-TC, Task-to-US, Task-to-Defect linkage',
          testCases: [
          {
            id: 'TC-11.2.3-01',
            title: 'Link a task to a test case and a defect',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A task, a test case, and a defect exist in the project.',
            steps: ['Open a task detail view.', 'Navigate to the "Links" section.', 'Click "Add Link", select "Test Case", and choose TC-101.', 'Click "Add Link", select "Defect", and choose DEF-050.', 'Save all links.'],
            expectedResults: ['Task detail loads.', 'Links section is visible.', 'TC-101 is linked to the task.', 'DEF-050 is linked to the task.', 'Both linked entities appear in the task\'s links section. The task also appears in linked items of TC-101 and DEF-050.'],
            testData: 'Task ID, TC-101, DEF-050'
          },
          {
            id: 'TC-11.2.3-02',
            title: 'Link a task to a user story',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A task and a user story exist.',
            steps: ['Open a task detail view.', 'Click "Add Link" in the links section.', 'Select "User Story" as entity type.', 'Search for and select US-025.', 'Save.'],
            expectedResults: ['Task detail loads.', 'Link dialog opens.', '"User Story" type is selected.', 'US-025 is found and selected.', 'US-025 appears in the task\'s linked items. The task appears in US-025\'s linked tasks.'],
            testData: 'US-025'
          }
          ]
        }
        ]
      },
      {
        id: '11.3',
        title: 'My Board (Personal Dashboard)',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-11.3.1',
          story: 'As a user, I want a personal dashboard showing my assigned items so that I know what to work on',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Assigned TCs, defects, tasks, US in one view',
          testCases: [
          {
            id: 'TC-11.3.1-01',
            title: 'View personal dashboard with assigned items',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in and has assigned test cases, defects, tasks, and user stories.',
            steps: ['Navigate to "My Board" from the main navigation.', 'Review the Test Cases section.', 'Review the Defects section.', 'Review the Tasks section.', 'Review the User Stories section.'],
            expectedResults: ['My Board dashboard loads.', 'Assigned test cases are listed with status and priority.', 'Assigned defects are listed with severity, priority, and status.', 'Assigned tasks are listed with due date and status.', 'Assigned user stories are listed with sprint and status. All items belong to the logged-in user only.'],
            testData: 'User with 3+ assigned items in each category'
          },
          {
            id: 'TC-11.3.1-02',
            title: 'View personal dashboard with no assignments',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'User is logged in but has no assigned items in any category.',
            steps: ['Navigate to "My Board".', 'Review each section (TCs, Defects, Tasks, User Stories).'],
            expectedResults: ['My Board loads.', 'Each section displays an empty state message such as "No items assigned to you" rather than errors or blank sections.'],
            testData: 'User with zero assignments'
          },
          {
            id: 'TC-11.3.1-03',
            title: 'Verify dashboard updates after new assignment',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is on the My Board view. Another user or admin is available to make an assignment.',
            steps: ['Note the current items on My Board.', 'Have another user assign a new defect to the current user.', 'Refresh My Board.'],
            expectedResults: ['Current items are noted.', 'Defect is assigned.', 'After refresh, the newly assigned defect appears in the Defects section of My Board.'],
            testData: 'New defect assigned to current user'
          }
          ]
        },
        {
          id: 'US-11.3.2',
          story: 'As a user, I want quick actions from My Board so that I can start work without navigation',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Direct links to execute, update, view details',
          testCases: [
          {
            id: 'TC-11.3.2-01',
            title: 'Quick action to view defect details from My Board',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'My Board has at least one assigned defect.',
            steps: ['Navigate to My Board.', 'Locate an assigned defect.', 'Click the "View Details" quick action on the defect.'],
            expectedResults: ['My Board loads with assigned items.', 'Defect is visible in the list.', 'User is navigated to the defect detail view without needing to go through the Defect Management module.'],
            testData: 'Assigned defect'
          },
          {
            id: 'TC-11.3.2-02',
            title: 'Quick action to execute a test case from My Board',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'My Board has at least one assigned test case ready for execution.',
            steps: ['Navigate to My Board.', 'Locate an assigned test case.', 'Click the "Execute" quick action on the test case.'],
            expectedResults: ['My Board loads.', 'Assigned test case is visible.', 'User is navigated directly to the test execution screen for that test case, ready to begin execution.'],
            testData: 'Assigned test case in "Ready" status'
          },
          {
            id: 'TC-11.3.2-03',
            title: 'Quick action to update task status from My Board',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'My Board has at least one assigned task with status "Open".',
            steps: ['Navigate to My Board.', 'Locate an assigned task.', 'Use the inline status dropdown or quick action to change status to "In Progress".'],
            expectedResults: ['My Board loads.', 'Task is visible with current status "Open".', 'Status updates to "In Progress" directly from My Board without navigating away. The change is persisted.'],
            testData: 'Assigned task in "Open" status'
          }
          ]
        }
        ]
      }
    ]
  },
  {
    id: 12,
    title: 'Release & Sprint Management',
    description: '',
    module: 'M12: Release & Sprint Management',
    status: 'EXISTING',
    priority: 'P1',
    totalSP: 40,
    features: [
      {
        id: '12.1',
        title: 'Release Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-12.1.1',
          story: 'As an admin, I want to create releases with start/end dates so that delivery is planned',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Release CRUD, date range, status tracking',
          testCases: [
          {
            id: 'TC-12.1.1-01',
            title: 'Create a release with valid date range',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in as an admin. Project exists.',
            steps: ['Navigate to Release Management.', 'Click "Create Release".', 'Enter release name: "Release 3.0 - Q2 2026".', 'Set start date to "2026-04-01".', 'Set end date to "2026-06-30".', 'Add a description: "Major feature release including payment module".', 'Click "Save".'],
            expectedResults: ['Release Management page loads.', 'Release creation form opens.', 'Release name is entered.', 'Start date is set via date picker.', 'End date is set via date picker.', 'Description is entered.', 'Release is created and appears in the release list with status "Planned" and correct date range.'],
            testData: 'Name: "Release 3.0 - Q2 2026", Start: 2026-04-01, End: 2026-06-30'
          },
          {
            id: 'TC-12.1.1-02',
            title: 'Create a release with end date before start date',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'User is an admin.',
            steps: ['Navigate to Release Management.', 'Click "Create Release".', 'Enter release name: "Invalid Release".', 'Set start date to "2026-06-01".', 'Set end date to "2026-03-01".', 'Click "Save".'],
            expectedResults: ['Release Management page loads.', 'Form opens.', 'Name is entered.', 'Start date is set.', 'End date is set before start date.', 'Validation error is shown: "End date must be after start date." Release is NOT created.'],
            testData: 'Start: 2026-06-01, End: 2026-03-01'
          },
          {
            id: 'TC-12.1.1-03',
            title: 'Edit an existing release',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A release exists with status "Planned".',
            steps: ['Navigate to Release Management.', 'Click on an existing release to open details.', 'Click "Edit".', 'Change end date to one month later.', 'Update the description.', 'Click "Save".'],
            expectedResults: ['Release list loads.', 'Release detail view opens.', 'Form switches to edit mode.', 'End date is updated.', 'Description is updated.', 'Changes are saved and reflected in the release list.'],
            testData: 'Extended end date'
          },
          {
            id: 'TC-12.1.1-04',
            title: 'Delete a release',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A release exists with no active sprints.',
            steps: ['Navigate to Release Management.', 'Select a release.', 'Click "Delete".', 'Confirm deletion.'],
            expectedResults: ['Release list loads.', 'Release is selected.', 'Confirmation dialog appears.', 'Release is deleted and removed from the list. Success message is displayed.'],
            testData: 'Release with no sprints'
          }
          ]
        },
        {
          id: 'US-12.1.2',
          story: 'As a user, I want to track release status (Planned/In Progress/Completed/Deployed) so that delivery is visible',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Status workflow, progress percentage',
          testCases: [
          {
            id: 'TC-12.1.2-01',
            title: 'Track release status through full lifecycle',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'A release exists with status "Planned".',
            steps: ['Open the release detail view.', 'Change status from "Planned" to "In Progress".', 'Verify progress percentage is displayed.', 'Change status to "Completed".', 'Change status to "Deployed".'],
            expectedResults: ['Release detail loads with status "Planned".', 'Status updates to "In Progress".', 'Progress percentage is displayed based on completed features/user stories.', 'Status updates to "Completed"; progress shows 100% or appropriate percentage.', 'Status updates to "Deployed"; deployment timestamp is recorded.'],
            testData: 'Release in "Planned" status'
          },
          {
            id: 'TC-12.1.2-02',
            title: 'Verify progress percentage calculation',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A release with 4 user stories: 2 completed, 1 in progress, 1 not started.',
            steps: ['Open the release detail view.', 'Check the progress percentage.', 'Complete one more user story.', 'Refresh the release view.', 'Check the updated progress percentage.'],
            expectedResults: ['Release detail loads.', 'Progress shows approximately 50% (2 out of 4 completed).', 'User story is marked as complete.', 'Release view refreshes.', 'Progress updates to approximately 75% (3 out of 4 completed).'],
            testData: 'Release with 4 user stories'
          }
          ]
        },
        {
          id: 'US-12.1.3',
          story: 'As a user, I want to assign features and user stories to releases so that scope is defined',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Feature/US-to-release association',
          testCases: [
          {
            id: 'TC-12.1.3-01',
            title: 'Assign features to a release',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A release and multiple features exist.',
            steps: ['Open a release detail view.', 'Navigate to the "Scope" or "Features" tab.', 'Click "Add Features".', 'Select Feature-001 and Feature-002 from the list.', 'Confirm assignment.'],
            expectedResults: ['Release detail loads.', 'Scope tab is visible.', 'Feature selection dialog opens.', 'Features are selected.', 'Feature-001 and Feature-002 appear in the release scope. The release is visible in each feature\'s detail view.'],
            testData: 'Feature-001, Feature-002'
          },
          {
            id: 'TC-12.1.3-02',
            title: 'Assign user stories to a release',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A release and unassigned user stories exist.',
            steps: ['Open a release detail view.', 'Navigate to the "User Stories" section.', 'Click "Add User Stories".', 'Select US-010, US-011, US-012.', 'Confirm assignment.'],
            expectedResults: ['Release detail loads.', 'User Stories section is visible.', 'User story selection dialog opens.', 'Three user stories are selected.', 'All three user stories are listed under the release scope and appear as assigned in the backlog.'],
            testData: 'US-010, US-011, US-012'
          },
          {
            id: 'TC-12.1.3-03',
            title: 'Remove a user story from a release',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'A release has user stories assigned.',
            steps: ['Open a release detail view.', 'Navigate to the "User Stories" section.', 'Click "Remove" on US-010.', 'Confirm removal.'],
            expectedResults: ['Release detail loads.', 'User stories are listed.', 'Removal confirmation appears.', 'US-010 is removed from the release scope; it returns to the unassigned backlog.'],
            testData: 'US-010'
          }
          ]
        }
        ]
      },
      {
        id: '12.2',
        title: 'Sprint Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-12.2.1',
          story: 'As an admin, I want to create sprints with capacity planning so that work is time-boxed',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Sprint CRUD, start/end dates, capacity settings',
          testCases: [
          {
            id: 'TC-12.2.1-01',
            title: 'Create a sprint with capacity planning',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is an admin. A release exists.',
            steps: ['Navigate to Sprint Management.', 'Click "Create Sprint".', 'Enter sprint name: "Sprint 14".', 'Set start date to "2026-03-01".', 'Set end date to "2026-03-14".', 'Set team capacity to 40 story points.', 'Associate with "Release 3.0".', 'Click "Save".'],
            expectedResults: ['Sprint Management loads.', 'Sprint creation form opens.', 'Sprint name is entered.', 'Start date is set.', 'End date is set (2-week sprint).', 'Capacity is set to 40 SP.', 'Release association is made.', 'Sprint is created and appears in the sprint list with correct dates, capacity, and release.'],
            testData: 'Name: "Sprint 14", Capacity: 40 SP, Duration: 2 weeks'
          },
          {
            id: 'TC-12.2.1-02',
            title: 'Create overlapping sprints',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'A sprint already exists for "2026-03-01" to "2026-03-14".',
            steps: ['Navigate to Sprint Management.', 'Click "Create Sprint".', 'Enter sprint name: "Sprint 14b".', 'Set start date to "2026-03-10".', 'Set end date to "2026-03-24".', 'Click "Save".'],
            expectedResults: ['Sprint Management loads.', 'Form opens.', 'Name is entered.', 'Start date overlaps with existing sprint.', 'End date is set.', 'System either warns about overlapping dates or prevents creation with a validation message about date overlap with "Sprint 14".'],
            testData: 'Overlapping date range with existing Sprint 14'
          },
          {
            id: 'TC-12.2.1-03',
            title: 'Delete a sprint with assigned user stories',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'A sprint exists with user stories assigned to it.',
            steps: ['Navigate to Sprint Management.', 'Select the sprint with assigned items.', 'Click "Delete".', 'Review the warning.'],
            expectedResults: ['Sprint list loads.', 'Sprint is selected.', 'A warning dialog appears indicating that user stories are assigned to this sprint.', 'Warning states items will be moved back to backlog; user must confirm. If confirmed, sprint is deleted and items return to backlog.'],
            testData: 'Sprint with 3 assigned user stories'
          }
          ]
        },
        {
          id: 'US-12.2.2',
          story: 'As a user, I want to assign user stories to sprints so that sprint scope is defined',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'US-to-sprint assignment, drag-and-drop',
          testCases: [
          {
            id: 'TC-12.2.2-01',
            title: 'Assign user stories to sprint via drag-and-drop',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'A sprint and unassigned user stories exist in the backlog.',
            steps: ['Navigate to Sprint Planning view (backlog + sprint panel).', 'Locate unassigned user story US-020 in the backlog.', 'Drag US-020 from backlog and drop it into "Sprint 14".', 'Verify the sprint capacity indicator.'],
            expectedResults: ['Sprint planning view loads with backlog and sprint panels.', 'US-020 is visible in the backlog.', 'US-020 moves to Sprint 14; the transition is smooth with visual feedback.', 'Sprint capacity bar updates to reflect the added story points (e.g., 5/40 SP used).'],
            testData: 'US-020 (5 SP), Sprint 14 (capacity: 40 SP)'
          },
          {
            id: 'TC-12.2.2-02',
            title: 'Assign user stories exceeding sprint capacity',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'A sprint has capacity of 20 SP with 18 SP already assigned.',
            steps: ['Navigate to Sprint Planning view.', 'Drag a user story worth 5 SP into the sprint.', 'Observe the capacity warning.'],
            expectedResults: ['Sprint planning view loads.', 'User story is dragged into the sprint.', 'System displays a warning that sprint capacity will be exceeded (23/20 SP). The assignment is still allowed but the capacity bar turns red/warning color.'],
            testData: 'Sprint with 18/20 SP, new US worth 5 SP'
          },
          {
            id: 'TC-12.2.2-03',
            title: 'Move user story between sprints',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Two sprints exist. US-021 is assigned to Sprint 14.',
            steps: ['Navigate to Sprint Planning view.', 'Locate US-021 in Sprint 14.', 'Drag US-021 from Sprint 14 to Sprint 15.', 'Verify both sprint capacity indicators.'],
            expectedResults: ['View loads.', 'US-021 is found in Sprint 14.', 'US-021 moves to Sprint 15.', 'Sprint 14 capacity decreases by US-021\'s story points. Sprint 15 capacity increases accordingly.'],
            testData: 'US-021 (3 SP)'
          }
          ]
        },
        {
          id: 'US-12.2.3',
          story: 'As a user, I want sprint burndown tracking so that progress is monitored',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Burndown chart, remaining effort calculation, doughnut charts',
          testCases: [
          {
            id: 'TC-12.2.3-01',
            title: 'View sprint burndown chart',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'An active sprint exists with assigned user stories, some completed over several days.',
            steps: ['Navigate to Sprint Management.', 'Select an active sprint.', 'Click on "Burndown" or "Charts" tab.', 'Review the burndown chart.'],
            expectedResults: ['Sprint Management loads.', 'Sprint detail opens.', 'Burndown chart tab loads.', 'Chart displays: ideal burndown line (diagonal), actual burndown line showing real progress, X-axis shows sprint days, Y-axis shows remaining story points. Remaining effort is calculated and displayed.'],
            testData: 'Sprint with 30 SP total, 5 days elapsed, 18 SP remaining'
          },
          {
            id: 'TC-12.2.3-02',
            title: 'View doughnut chart for sprint progress',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'An active sprint with user stories in various statuses.',
            steps: ['Navigate to Sprint detail view.', 'Locate the doughnut/pie chart widget.', 'Review the chart segments.'],
            expectedResults: ['Sprint detail loads.', 'Doughnut chart is visible.', 'Chart shows segments for: Not Started, In Progress, Testing, Done, with percentages and counts for each segment.'],
            testData: 'Sprint with items: 3 Not Started, 4 In Progress, 2 Testing, 6 Done'
          },
          {
            id: 'TC-12.2.3-03',
            title: 'View burndown for a sprint with no completed items',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'An active sprint where no items have been completed yet (Day 1 of sprint).',
            steps: ['Navigate to the sprint\'s burndown chart.', 'Review the chart.'],
            expectedResults: ['Chart loads.', 'Ideal line shows expected progress. Actual line is flat at the total SP level. Chart clearly indicates no work has been completed yet.'],
            testData: 'Sprint with 40 SP, 0 completed'
          }
          ]
        }
        ]
      },
      {
        id: '12.3',
        title: 'Release Plan (Gantt View)',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-12.3.1',
          story: 'As a user, I want a Gantt chart view for release planning so that timelines are visualized',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Gantt chart with milestones, EP/FT tree, module planning tree',
          testCases: [
          {
            id: 'TC-12.3.1-01',
            title: 'View Gantt chart for a release',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'A release exists with epics, features, and milestones configured with date ranges.',
            steps: ['Navigate to Release Management.', 'Select a release.', 'Click "Gantt View" or "Release Plan" tab.', 'Review the Gantt chart.', 'Expand the Epic/Feature tree on the left panel.'],
            expectedResults: ['Release Management loads.', 'Release is selected.', 'Gantt chart view loads.', 'Chart displays: timeline header (weeks/months), horizontal bars for each item, milestones as diamond markers.', 'EP/FT tree expands to show Modules > Epics > Features hierarchy with corresponding timeline bars.'],
            testData: 'Release with 2 epics, 5 features, 3 milestones'
          },
          {
            id: 'TC-12.3.1-02',
            title: 'View Gantt chart for release with no items',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'A release exists with no features or epics assigned.',
            steps: ['Navigate to Release Management.', 'Select an empty release.', 'Click "Gantt View".'],
            expectedResults: ['Release Management loads.', 'Release is selected.', 'Gantt view loads with an empty state message: "No items assigned to this release. Add features or epics to see the timeline."'],
            testData: 'Empty release'
          },
          {
            id: 'TC-12.3.1-03',
            title: 'Zoom and scroll the Gantt chart timeline',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'A release with items spanning 3+ months.',
            steps: ['Open the Gantt chart for a release.', 'Zoom in to weekly view.', 'Zoom out to monthly view.', 'Scroll horizontally across the timeline.'],
            expectedResults: ['Gantt chart loads.', 'Timeline granularity changes to show weekly divisions.', 'Timeline granularity changes to show monthly divisions.', 'Chart scrolls smoothly, revealing items across the full timeline.'],
            testData: 'Release spanning April-June 2026'
          }
          ]
        },
        {
          id: 'US-12.3.2',
          story: 'As a user, I want to view feature delivery timelines on the Gantt chart so that delivery dates are clear',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Feature bars on timeline, progress indicators, coverage pills',
          testCases: [
          {
            id: 'TC-12.3.2-01',
            title: 'Verify feature bars with progress indicators',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A release with features that have start/end dates and partial completion.',
            steps: ['Open the Gantt chart for a release.', 'Locate a feature bar on the timeline.', 'Hover over the feature bar.', 'Check the progress indicator on the bar.'],
            expectedResults: ['Gantt chart loads.', 'Feature bar is visible on the timeline spanning its planned dates.', 'Tooltip shows feature details: name, planned start/end, actual progress percentage.', 'Bar is partially filled (e.g., 60% shaded) to indicate progress.'],
            testData: 'Feature with 60% completion'
          },
          {
            id: 'TC-12.3.2-02',
            title: 'Verify coverage pills on Gantt chart',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Features on the Gantt chart have linked test cases with varying coverage.',
            steps: ['Open the Gantt chart for a release.', 'Locate coverage pill indicators next to feature bars.', 'Verify a feature with 100% coverage.', 'Verify a feature with 0% coverage.'],
            expectedResults: ['Gantt chart loads.', 'Coverage pills are visible next to each feature bar.', 'Feature with full coverage shows a green pill (e.g., "100% covered").', 'Feature with no coverage shows a red pill (e.g., "0% covered") to highlight the gap.'],
            testData: 'Feature A: 100% coverage, Feature B: 0% coverage'
          }
          ]
        }
        ]
      },
      {
        id: '12.4',
        title: 'Sprint Board',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-12.4.1',
          story: 'As a user, I want a Kanban-style sprint board so that sprint work is visualized',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Columns: Backlog, In Progress, Testing, Done',
          testCases: [
          {
            id: 'TC-12.4.1-01',
            title: 'View sprint board with items in multiple columns',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'An active sprint with user stories in various statuses.',
            steps: ['Navigate to Sprint Board.', 'Select the active sprint.', 'Review items in each column: Backlog, In Progress, Testing, Done.'],
            expectedResults: ['Sprint Board loads.', 'Active sprint is selected.', 'Each column displays the correct items: Backlog items with "Not Started" status, In Progress items, Testing items, Done items. Cards show title, assignee avatar, and story points.'],
            testData: 'Sprint with 3 Backlog, 2 In Progress, 2 Testing, 4 Done items'
          },
          {
            id: 'TC-12.4.1-02',
            title: 'View sprint board for a sprint with no items',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'A sprint exists with no user stories assigned.',
            steps: ['Navigate to Sprint Board.', 'Select the empty sprint.'],
            expectedResults: ['Sprint Board loads.', 'Board displays empty columns with a message: "No items in this sprint. Assign user stories from the backlog."'],
            testData: 'Empty sprint'
          },
          {
            id: 'TC-12.4.1-03',
            title: 'Verify column item counts',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'An active sprint with known item counts per status.',
            steps: ['Navigate to Sprint Board for the active sprint.', 'Verify the count badge on each column header.'],
            expectedResults: ['Board loads with all columns.', 'Each column header shows the correct count of items (e.g., "Backlog (3)", "In Progress (2)", "Testing (2)", "Done (4)").'],
            testData: 'Known counts per column'
          }
          ]
        },
        {
          id: 'US-12.4.2',
          story: 'As a user, I want to drag-and-drop items across sprint board columns so that status updates are quick',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Drag-and-drop with auto-status update',
          testCases: [
          {
            id: 'TC-12.4.2-01',
            title: 'Drag item from Backlog to In Progress',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Sprint board has items in the Backlog column.',
            steps: ['Navigate to Sprint Board.', 'Locate a card in the Backlog column.', 'Drag the card to the "In Progress" column.', 'Release the card.'],
            expectedResults: ['Board loads.', 'Card is visible in Backlog.', 'Card follows the cursor with visual drag feedback; target column highlights.', 'Card appears in "In Progress" column. The underlying user story status automatically updates to "In Progress". Backlog count decreases by 1, In Progress count increases by 1.'],
            testData: 'User story card in Backlog'
          },
          {
            id: 'TC-12.4.2-02',
            title: 'Drag item from Testing to Done',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Sprint board has items in the Testing column.',
            steps: ['Locate a card in the Testing column.', 'Drag it to the "Done" column.', 'Verify the status update.'],
            expectedResults: ['Card is visible in Testing.', 'Card moves to Done column with visual feedback.', 'User story status is automatically updated to "Done"; completion timestamp is recorded.'],
            testData: 'User story card in Testing'
          },
          {
            id: 'TC-12.4.2-03',
            title: 'Drag item backward from In Progress to Backlog',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'Sprint board has items in the "In Progress" column.',
            steps: ['Locate a card in the "In Progress" column.', 'Drag it backward to the "Backlog" column.', 'Verify behavior.'],
            expectedResults: ['Card is visible in In Progress.', 'Card is dragged to Backlog.', 'Card moves to Backlog; status reverts to "Not Started" (or system shows a confirmation dialog for backward transitions).'],
            testData: 'User story card in In Progress'
          }
          ]
        }
        ]
      }
    ]
  },
  {
    id: 13,
    title: 'Traceability & Impact Analysis',
    description: '',
    module: 'M13: Traceability & Impact',
    status: 'EXISTING',
    priority: 'P1',
    totalSP: 30,
    features: [
      {
        id: '13.1',
        title: 'Requirements Traceability Matrix (RTM)',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-13.1.1',
          story: 'As a user, I want bidirectional requirement-to-test traceability so that coverage is verified',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Module, Epic, Feature, US, TC, Defect hierarchy',
          testCases: [
          {
            id: 'TC-13.1.1-01',
            title: 'View full traceability chain from module to defect',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Project has a complete hierarchy: Module > Epic > Feature > User Story > Test Case > Defect all linked.',
            steps: ['Navigate to the Traceability Matrix (RTM) view.', 'Select a module from the hierarchy.', 'Expand the module to view its epics.', 'Expand an epic to view features.', 'Expand a feature to view user stories.', 'Expand a user story to view linked test cases.', 'Expand a test case to view linked defects.'],
            expectedResults: ['RTM view loads with the hierarchy tree.', 'Module is selected and highlighted.', 'Epics under the module are displayed.', 'Features under the epic are displayed.', 'User stories under the feature are displayed.', 'Test cases linked to the user story are displayed.', 'Defects linked to the test case are displayed. Full chain: Module > Epic > Feature > US > TC > Defect is visible.'],
            testData: 'Module: "Payment Module", Epic: "Payment Processing", Feature: "Credit Card Payments"'
          },
          {
            id: 'TC-13.1.1-02',
            title: 'Verify bidirectional navigation',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'RTM data exists with linked entities.',
            steps: ['Open RTM view.', 'Navigate from a Test Case to its parent User Story.', 'Navigate from the User Story to its parent Feature.', 'Navigate back from the Feature to its child User Stories.', 'Navigate from a User Story to its linked Test Cases.'],
            expectedResults: ['RTM loads.', 'Parent User Story is shown; clicking navigates to US detail.', 'Parent Feature is shown; clicking navigates to Feature detail.', 'Child User Stories are listed under the Feature.', 'Linked Test Cases are listed under the User Story. Navigation works in both directions seamlessly.'],
            testData: 'Linked entities in Payment Module'
          },
          {
            id: 'TC-13.1.1-03',
            title: 'RTM for module with no linked entities',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'A module exists with no epics, features, or user stories linked.',
            steps: ['Navigate to RTM view.', 'Select the empty module.'],
            expectedResults: ['RTM loads.', 'The module shows no children; a message indicates "No traceability data available for this module."'],
            testData: 'Empty module'
          }
          ]
        },
        {
          id: 'US-13.1.2',
          story: 'As a user, I want coverage metrics per requirement so that untested areas are identified',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'TC count per requirement, coverage percentage',
          testCases: [
          {
            id: 'TC-13.1.2-01',
            title: 'View coverage metrics for requirements',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User stories exist with varying numbers of linked test cases.',
            steps: ['Navigate to RTM view.', 'Select a module or feature.', 'Review the coverage metrics column.', 'Verify TC count for a user story with 5 linked test cases.', 'Verify coverage percentage for a feature with 3/4 user stories having test cases.'],
            expectedResults: ['RTM loads.', 'Module/feature is selected.', 'Coverage metrics column shows TC count and percentage per item.', 'User story shows "5 TCs" in the coverage column.', 'Feature shows "75% coverage" (3 out of 4 US have TCs).'],
            testData: 'Feature with 4 US: 3 with TCs, 1 without'
          },
          {
            id: 'TC-13.1.2-02',
            title: 'Verify 100% coverage indicator',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A feature exists where all user stories have at least one linked test case.',
            steps: ['Navigate to RTM view.', 'Locate the fully covered feature.', 'Check the coverage indicator.'],
            expectedResults: ['RTM loads.', 'Feature is found in the tree.', 'Coverage shows 100% with a green indicator/badge.'],
            testData: 'Feature with all US linked to TCs'
          },
          {
            id: 'TC-13.1.2-03',
            title: 'Verify 0% coverage indicator',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'A feature exists where no user stories have linked test cases.',
            steps: ['Navigate to RTM view.', 'Locate the uncovered feature.', 'Check the coverage indicator.'],
            expectedResults: ['RTM loads.', 'Feature is found in the tree.', 'Coverage shows 0% with a red indicator/badge highlighting the gap.'],
            testData: 'Feature with zero TC links'
          }
          ]
        },
        {
          id: 'US-13.1.3',
          story: 'As a user, I want to identify uncovered requirements so that testing gaps are visible',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Highlight requirements with zero linked TCs',
          testCases: [
          {
            id: 'TC-13.1.3-01',
            title: 'Filter and highlight uncovered requirements',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'RTM data includes both covered and uncovered requirements.',
            steps: ['Navigate to RTM view.', 'Apply the "Uncovered" or "No Test Cases" filter.', 'Review the filtered list.'],
            expectedResults: ['RTM loads.', 'Filter is applied.', 'Only requirements (user stories/features) with zero linked test cases are displayed. Items are highlighted (e.g., red background or warning icon) to draw attention.'],
            testData: 'Mix of covered and uncovered requirements'
          },
          {
            id: 'TC-13.1.3-02',
            title: 'Verify uncovered count in summary',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A project with 20 user stories, 5 of which have no test cases.',
            steps: ['Navigate to RTM summary/dashboard.', 'Check the uncovered requirements count.'],
            expectedResults: ['Summary loads.', 'Summary shows "5 uncovered requirements out of 20 total" or equivalent metric (25% gap).'],
            testData: '20 total US, 5 uncovered'
          }
          ]
        },
        {
          id: 'US-13.1.4',
          story: 'As a user, I want RTM export (Excel/PDF/CSV/DOCX) so that compliance evidence is generated',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Formatted export via V3 API with full traceability chain',
          testCases: [
          {
            id: 'TC-13.1.4-01',
            title: 'Export RTM to Excel',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'RTM data exists with complete traceability chain.',
            steps: ['Navigate to RTM view.', 'Click "Export" button.', 'Select "Excel" format.', 'Click "Download".', 'Open the downloaded file.'],
            expectedResults: ['RTM loads.', 'Export options appear.', 'Excel format is selected.', 'File downloads successfully.', 'Excel file contains the full traceability chain: Module > Epic > Feature > US > TC > Defect with coverage percentages and formatted headers.'],
            testData: 'RTM with at least 3 modules'
          },
          {
            id: 'TC-13.1.4-02',
            title: 'Export RTM to PDF',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'RTM data exists.',
            steps: ['Navigate to RTM view.', 'Click "Export".', 'Select "PDF" format.', 'Click "Download".', 'Open the downloaded PDF.'],
            expectedResults: ['RTM loads.', 'Export options appear.', 'PDF format is selected.', 'File downloads.', 'PDF is well-formatted with traceability hierarchy, coverage metrics, and project header. Document is printable for compliance purposes.'],
            testData: 'Full RTM data'
          },
          {
            id: 'TC-13.1.4-03',
            title: 'Export RTM to CSV and DOCX',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'RTM data exists.',
            steps: ['Export RTM as CSV. Open and verify.', 'Export RTM as DOCX. Open and verify.'],
            expectedResults: ['CSV file downloads with comma-separated traceability data; all columns are present and data is accurate.', 'DOCX file downloads with formatted document including traceability table, headers, and coverage summary.'],
            testData: 'Full RTM data'
          },
          {
            id: 'TC-13.1.4-04',
            title: 'Export RTM with no data',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'A project with no traceability data.',
            steps: ['Navigate to RTM view for an empty project.', 'Click "Export".', 'Select any format.', 'Click "Download".'],
            expectedResults: ['RTM loads with empty state.', 'Export options appear.', 'Format is selected.', 'Either: the export button is disabled with a message "No data to export", or an empty template file is generated with headers only.'],
            testData: 'Empty project'
          }
          ]
        },
        {
          id: 'US-13.1.5',
          story: 'As a user, I want auto-generated RTM codes so that traceability IDs are standardized',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'FR-001, US-001, TC-001, US-001-TC-001 format',
          testCases: [
          {
            id: 'TC-13.1.5-01',
            title: 'Verify auto-generated RTM codes on creation',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Project exists with existing entities.',
            steps: ['Create a new Feature Requirement.', 'Verify the auto-generated code.', 'Create a new User Story under that feature.', 'Verify the auto-generated US code.', 'Create a new Test Case linked to the user story.', 'Verify the auto-generated TC code and the composite traceability code.'],
            expectedResults: ['Feature is created.', 'Feature receives code like "FR-001" (auto-incremented).', 'User Story is created.', 'User Story receives code like "US-001".', 'Test Case is created.', 'Test Case receives "TC-001" and composite code "US-001-TC-001" for traceability linkage.'],
            testData: 'New feature, new US, new TC'
          },
          {
            id: 'TC-13.1.5-02',
            title: 'Verify code uniqueness across project',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'Project has existing entities with RTM codes FR-001 through FR-005.',
            steps: ['Create a new feature requirement.', 'Verify the code assigned.', 'Delete FR-003.', 'Create another new feature requirement.', 'Verify the code assigned.'],
            expectedResults: ['Feature is created.', 'Code "FR-006" is assigned (next in sequence).', 'FR-003 is deleted.', 'New feature is created.', 'Code "FR-007" is assigned (NOT FR-003, to prevent code reuse and maintain audit integrity).'],
            testData: 'Existing FR-001 through FR-005'
          }
          ]
        }
        ]
      },
      {
        id: '13.2',
        title: 'Impact Analysis',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-13.2.1',
          story: 'As a user, I want change impact analysis so that I know what tests are affected by requirement changes',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Affected TC identification, risk assessment',
          testCases: [
          {
            id: 'TC-13.2.1-01',
            title: 'View impact analysis for a changed requirement',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'A user story has 5 linked test cases. The user story description or acceptance criteria has been modified.',
            steps: ['Navigate to the modified User Story.', 'Click "Impact Analysis" or "View Impact".', 'Review the list of affected test cases.', 'Check the risk assessment for each affected TC.'],
            expectedResults: ['User Story detail loads showing modification history.', 'Impact analysis panel opens.', 'All 5 linked test cases are listed as affected.', 'Each TC shows a risk level (High/Medium/Low) based on the nature of the change and the TC\'s relationship to the changed requirement.'],
            testData: 'Modified US with 5 linked TCs'
          },
          {
            id: 'TC-13.2.1-02',
            title: 'Impact analysis for a requirement with no linked TCs',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'A user story with no linked test cases has been modified.',
            steps: ['Navigate to the modified User Story.', 'Click "Impact Analysis".'],
            expectedResults: ['User Story loads.', 'Impact analysis shows: "No test cases linked to this requirement. No test impact detected. Consider adding test coverage."'],
            testData: 'US with zero linked TCs'
          },
          {
            id: 'TC-13.2.1-03',
            title: 'Impact analysis for cascading changes',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A Feature has been modified. The feature has 3 user stories, each with 2-4 test cases.',
            steps: ['Navigate to the modified Feature.', 'Click "Impact Analysis".', 'Review the cascading impact through user stories.', 'Verify total affected TC count.'],
            expectedResults: ['Feature detail loads.', 'Impact analysis opens.', 'Analysis shows all child user stories and their linked test cases as potentially affected.', 'Total affected TC count sums all TCs across the 3 user stories (e.g., 9 TCs total).'],
            testData: 'Feature with 3 US, each with 3 TCs'
          }
          ]
        },
        {
          id: 'US-13.2.2',
          story: 'As a user, I want regression test recommendations based on impact so that re-testing is targeted',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Recommended TC list for re-execution',
          testCases: [
          {
            id: 'TC-13.2.2-01',
            title: 'View regression test recommendations',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Impact analysis has identified 8 affected test cases from a requirement change.',
            steps: ['Open the Impact Analysis results.', 'Click "View Regression Recommendations" or "Recommended Tests".', 'Review the recommended test case list.', 'Click "Create Test Run" from the recommendations.'],
            expectedResults: ['Impact Analysis results are visible.', 'Regression recommendations panel opens.', 'A prioritized list of recommended test cases is displayed, sorted by risk level (High first).', 'A test run is created containing all recommended TCs, ready for execution.'],
            testData: '8 affected TCs from requirement change'
          },
          {
            id: 'TC-13.2.2-02',
            title: 'Regression recommendations with no high-risk items',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'A minor requirement change affects only low-risk test cases.',
            steps: ['Open Impact Analysis for a minor change.', 'View regression recommendations.'],
            expectedResults: ['Impact Analysis shows affected items.', 'Recommendations show low-risk TCs with a note: "Low impact change. Recommended TCs are optional for regression."'],
            testData: 'Minor wording change to a requirement'
          },
          {
            id: 'TC-13.2.2-03',
            title: 'Export regression recommendations',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Regression recommendations exist.',
            steps: ['View regression recommendations.', 'Click "Export" or "Download" on the recommendations list.', 'Open the downloaded file.'],
            expectedResults: ['Recommendations are displayed.', 'Export triggers a download.', 'File contains the list of recommended TCs with risk levels, linked requirements, and priority order.'],
            testData: 'Recommendations from previous impact analysis'
          }
          ]
        }
        ]
      }
    ]
  },
  {
    id: 14,
    title: 'Integrations',
    description: '',
    module: 'M14: Integrations',
    status: 'EXISTING',
    priority: 'P0',
    totalSP: 82,
    features: [
      {
        id: '14.1',
        title: 'Jira Integration',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-14.1.1',
          story: 'As an admin, I want to configure Jira connection (Cloud/Server) so that integration is established',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'API token/OAuth auth, project mapping, cursor-based pagination for Cloud',
          testCases: [
          {
            id: 'TC-14.1.1-01',
            title: 'Configure Jira Cloud connection with API token',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Admin user is logged in. Jira Cloud instance URL and API token are available.',
            steps: ['Navigate to Settings > Integrations.', 'Click "Add Integration" and select "Jira".', 'Select "Jira Cloud" as the type.', 'Enter Jira Cloud URL: "https://mycompany.atlassian.net".', 'Enter email and API token for authentication.', 'Click "Test Connection".', 'Map SimplifyQA project to Jira project "PROJ".', 'Click "Save".'],
            expectedResults: ['Integrations settings page loads.', 'Integration selection dialog opens; Jira is available.', '"Jira Cloud" is selected.', 'URL is entered.', 'Credentials are entered (token is masked).', 'Connection test succeeds; "Connection successful" message appears.', 'Project mapping is saved.', 'Integration is created and active. Cursor-based pagination is auto-configured for Cloud.'],
            testData: 'URL: "https://mycompany.atlassian.net", Token: valid API token'
          },
          {
            id: 'TC-14.1.1-02',
            title: 'Configure Jira connection with invalid credentials',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Admin user is logged in.',
            steps: ['Navigate to Settings > Integrations.', 'Click "Add Integration" and select "Jira".', 'Select "Jira Cloud".', 'Enter valid Jira URL.', 'Enter invalid API token.', 'Click "Test Connection".'],
            expectedResults: ['Integrations page loads.', 'Dialog opens.', 'Type selected.', 'URL entered.', 'Invalid token entered.', 'Connection test fails with error: "Authentication failed. Please check your email and API token." Integration is NOT saved.'],
            testData: 'Invalid API token: "invalid_token_12345"'
          },
          {
            id: 'TC-14.1.1-03',
            title: 'Configure Jira Server connection with OAuth',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Admin user is logged in. Jira Server instance with OAuth configured.',
            steps: ['Navigate to Settings > Integrations.', 'Add Jira integration.', 'Select "Jira Server".', 'Enter Jira Server URL.', 'Select OAuth as authentication method.', 'Complete OAuth flow.', 'Map projects and save.'],
            expectedResults: ['Page loads.', 'Integration dialog opens.', '"Jira Server" selected.', 'URL entered.', 'OAuth option available.', 'OAuth redirect completes; authorization token is obtained.', 'Integration is saved and active.'],
            testData: 'Jira Server URL, OAuth consumer key and secret'
          }
          ]
        },
        {
          id: 'US-14.1.2',
          story: 'As a user, I want bidirectional sync of Epics/Features/US/Tasks/Bugs so that both tools stay in sync',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Create/update/delete sync both directions',
          testCases: [
          {
            id: 'TC-14.1.2-01',
            title: 'Sync new epic from SimplifyQA to Jira',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Jira integration is configured and active.',
            steps: ['Create a new Epic in SimplifyQA: "E-Commerce Checkout Redesign".', 'Trigger sync (manual or auto).', 'Log in to Jira.', 'Search for the synced epic.', 'Verify fields match.'],
            expectedResults: ['Epic is created in SimplifyQA.', 'Sync completes.', 'Jira is accessible.', 'Epic exists in mapped Jira project.', 'Jira epic has matching title, description, and a backlink to SimplifyQA.'],
            testData: 'Epic: "E-Commerce Checkout Redesign"'
          },
          {
            id: 'TC-14.1.2-02',
            title: 'Sync update from Jira to SimplifyQA',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'A synced user story exists in both tools.',
            steps: ['In Jira, update the user story\'s summary to "Updated: User registration with email verification".', 'Change the Jira status to "In Progress".', 'Wait for sync or trigger manually.', 'Open the corresponding user story in SimplifyQA.'],
            expectedResults: ['Jira story is updated.', 'Status changes in Jira.', 'Sync processes the update.', 'SimplifyQA user story shows updated title and mapped status ("In Progress" or equivalent).'],
            testData: 'Jira story key: PROJ-123'
          },
          {
            id: 'TC-14.1.2-03',
            title: 'Sync deletion handling',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'A synced task exists in both tools.',
            steps: ['Delete the task in Jira.', 'Trigger sync.', 'Check the corresponding item in SimplifyQA.'],
            expectedResults: ['Task is deleted in Jira.', 'Sync processes the deletion event.', 'In SimplifyQA, the item is either marked as "Deleted in Jira" (soft-delete) or removed based on sync policy. A sync log entry records the deletion.'],
            testData: 'Synced task'
          },
          {
            id: 'TC-14.1.2-04',
            title: 'Conflict resolution on simultaneous edits',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'A synced user story exists. Both tools are accessible.',
            steps: ['Simultaneously update the same user story in both SimplifyQA and Jira with different titles.', 'Trigger sync.', 'Check the sync log for conflict handling.'],
            expectedResults: ['Both updates are made.', 'Sync detects the conflict.', 'Sync log records a conflict. System applies conflict resolution policy (e.g., last-write-wins or flagged for manual resolution).'],
            testData: 'SQA title: "Version A", Jira title: "Version B"'
          }
          ]
        },
        {
          id: 'US-14.1.3',
          story: 'As a user, I want field mapping between SimplifyQA and Jira so that data maps correctly',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Custom field mapping, status mapping',
          testCases: [
          {
            id: 'TC-14.1.3-01',
            title: 'Configure custom field mapping',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Jira integration is active. Both tools have custom fields.',
            steps: ['Navigate to Integration Settings > Jira > Field Mapping.', 'Map SimplifyQA "Severity" to Jira custom field "Bug Severity".', 'Map SimplifyQA "Priority" to Jira "Priority".', 'Map SimplifyQA "Test Type" to Jira custom field "QA Test Type".', 'Save the mappings.', 'Create a defect in SimplifyQA with Severity "Critical".', 'Verify the synced Jira issue has "Bug Severity" = "Critical".'],
            expectedResults: ['Field mapping configuration page loads showing SQA and Jira fields.', 'Severity mapping is created.', 'Priority mapping is created.', 'Custom field mapping is created.', 'Mappings are saved.', 'Defect is created.', 'Jira issue\'s "Bug Severity" custom field shows "Critical".'],
            testData: 'SQA Severity: Critical -> Jira Bug Severity: Critical'
          },
          {
            id: 'TC-14.1.3-02',
            title: 'Configure status mapping',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Jira integration is active.',
            steps: ['Navigate to Integration Settings > Jira > Status Mapping.', 'Map SQA "Open" to Jira "To Do".', 'Map SQA "In Progress" to Jira "In Progress".', 'Map SQA "Fixed" to Jira "Done".', 'Save.', 'Change a synced defect status to "Fixed" in SQA.', 'Verify Jira issue status changes to "Done".'],
            expectedResults: ['Status mapping page loads.', 'Open -> To Do mapping created.', 'In Progress mapping created.', 'Fixed -> Done mapping created.', 'Mappings saved.', 'Defect status changes in SQA.', 'Corresponding Jira issue transitions to "Done".'],
            testData: 'Status pairs as defined above'
          }
          ]
        },
        {
          id: 'US-14.1.4',
          story: 'As a user, I want sync logs and error tracking so that integration issues are diagnosable',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Sync history, error logs, retry mechanism',
          testCases: [
          {
            id: 'TC-14.1.4-01',
            title: 'View sync history logs',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Jira integration is active and has performed multiple sync operations.',
            steps: ['Navigate to Integration Settings > Jira > Sync Logs.', 'Review the sync history list.', 'Click on a specific sync entry.', 'Review the details.'],
            expectedResults: ['Sync Logs page loads.', 'Sync history shows entries with: timestamp, direction (SQA->Jira / Jira->SQA), item count, status (Success/Failed/Partial).', 'Sync detail opens.', 'Detail shows: items synced, items failed, duration, and individual item-level results.'],
            testData: '10+ previous sync operations'
          },
          {
            id: 'TC-14.1.4-02',
            title: 'Retry a failed sync operation',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A sync operation has failed (e.g., due to temporary network issue).',
            steps: ['Navigate to Sync Logs.', 'Identify a failed sync entry.', 'Click "Retry" on the failed entry.', 'Monitor the retry progress.'],
            expectedResults: ['Sync Logs load.', 'Failed entry is visible with error details.', 'Retry is initiated.', 'Retry processes the previously failed items; a new sync log entry is created with the retry results.'],
            testData: 'Failed sync entry'
          },
          {
            id: 'TC-14.1.4-03',
            title: 'View error details for failed sync items',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A sync operation partially failed.',
            steps: ['Navigate to Sync Logs.', 'Click on a partial failure entry.', 'Expand the failed items section.', 'Review the error message for a specific failed item.'],
            expectedResults: ['Logs load.', 'Entry opens.', 'Failed items are listed separately from successful ones.', 'Error message is clear and actionable (e.g., "Jira issue PROJ-456: Field \'Custom_Field_X\' not found. Check field mapping configuration.").'],
            testData: 'Partially failed sync'
          }
          ]
        },
        {
          id: 'US-14.1.5',
          story: 'As an admin, I want Atlassian Connect app for zero-config setup so that Jira admins can install easily',
          priority: 'P2',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Marketplace app, webhook auto-registration',
          testCases: [
          {
            id: 'TC-14.1.5-01',
            title: 'Install SimplifyQA app from Atlassian Marketplace',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Jira Cloud instance exists. User is a Jira admin.',
            steps: ['Navigate to Atlassian Marketplace.', 'Search for "SimplifyQA".', 'Click "Install" on the SimplifyQA Connect app.', 'Authorize the app permissions.', 'Verify the app appears in Jira\'s Manage Apps section.'],
            expectedResults: ['Marketplace loads.', 'SimplifyQA app is found in search results.', 'Installation process starts.', 'Permission dialog is shown and accepted.', 'App is installed; it appears in Jira\'s "Manage Apps" with active status. Webhooks are auto-registered.'],
            testData: 'Jira Cloud instance'
          },
          {
            id: 'TC-14.1.5-02',
            title: 'Verify webhook auto-registration after install',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'SimplifyQA Connect app is installed in Jira.',
            steps: ['Navigate to Jira admin > Webhooks.', 'Check for auto-registered SimplifyQA webhooks.', 'Verify webhook events include: issue created, issue updated, issue deleted.'],
            expectedResults: ['Webhooks admin page loads.', 'SimplifyQA webhooks are present (auto-registered).', 'Webhooks are configured for issue_created, issue_updated, issue_deleted events pointing to the SimplifyQA endpoint.'],
            testData: 'Installed Connect app'
          }
          ]
        }
        ]
      },
      {
        id: '14.2',
        title: 'Azure DevOps Integration',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-14.2.1',
          story: 'As an admin, I want to configure Azure DevOps connection so that integration is established',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'PAT/OAuth auth, project mapping, skip-based pagination',
          testCases: [
          {
            id: 'TC-14.2.1-01',
            title: 'Configure Azure DevOps connection with PAT',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Admin user is logged in. Azure DevOps organization URL and PAT are available.',
            steps: ['Navigate to Settings > Integrations.', 'Click "Add Integration" and select "Azure DevOps".', 'Enter organization URL: "https://dev.azure.com/myorg".', 'Enter Personal Access Token (PAT).', 'Click "Test Connection".', 'Map SimplifyQA project to Azure DevOps project "MyProject".', 'Click "Save".'],
            expectedResults: ['Integrations page loads.', 'Azure DevOps option is available.', 'URL is entered.', 'PAT is entered (masked).', 'Connection test succeeds; available projects are listed.', 'Project mapping is saved; skip-based pagination is auto-configured.', 'Integration is created and active.'],
            testData: 'Org URL: "https://dev.azure.com/myorg", PAT: valid token'
          },
          {
            id: 'TC-14.2.1-02',
            title: 'Configure Azure DevOps with expired PAT',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Admin has an expired Azure DevOps PAT.',
            steps: ['Navigate to Settings > Integrations.', 'Add Azure DevOps integration.', 'Enter organization URL.', 'Enter expired PAT.', 'Click "Test Connection".'],
            expectedResults: ['Page loads.', 'Form opens.', 'URL entered.', 'Expired PAT entered.', 'Connection fails with message: "Authentication failed. The Personal Access Token may be expired or invalid."'],
            testData: 'Expired PAT'
          }
          ]
        },
        {
          id: 'US-14.2.2',
          story: 'As a user, I want bidirectional work item sync so that both tools stay in sync',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Epic/Feature/US/Task/Bug sync',
          testCases: [
          {
            id: 'TC-14.2.2-01',
            title: 'Sync Epic from SimplifyQA to Azure DevOps',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Azure DevOps integration is active with project mapping.',
            steps: ['Create an Epic in SimplifyQA: "Mobile App Redesign".', 'Trigger sync.', 'Open Azure DevOps.', 'Search for the synced Epic work item.', 'Verify field mapping.'],
            expectedResults: ['Epic created in SQA.', 'Sync completes.', 'Azure DevOps opens.', 'Epic work item exists in mapped project.', 'Title, description, and state match the SQA epic. A link back to SQA is present.'],
            testData: 'Epic: "Mobile App Redesign"'
          },
          {
            id: 'TC-14.2.2-02',
            title: 'Sync Bug from Azure DevOps to SimplifyQA',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Azure DevOps integration is active.',
            steps: ['Create a Bug work item in Azure DevOps: "API timeout on large payloads".', 'Set state to "New", severity "2 - High".', 'Wait for sync.', 'Open SimplifyQA Defect Management.', 'Verify the synced defect.'],
            expectedResults: ['Bug created in Azure DevOps.', 'Fields are set.', 'Sync processes the new item.', 'Defect Management opens.', 'A new defect appears with mapped title, severity, and a link to the Azure DevOps work item.'],
            testData: 'Azure DevOps Bug: "API timeout on large payloads"'
          },
          {
            id: 'TC-14.2.2-03',
            title: 'Verify sync of all work item types',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Azure DevOps has Epics, Features, User Stories, Tasks, and Bugs.',
            steps: ['Trigger full sync.', 'Verify Epic sync count.', 'Verify Feature sync count.', 'Verify User Story sync count.', 'Verify Task sync count.', 'Verify Bug sync count.'],
            expectedResults: ['Full sync completes.', 'All Azure DevOps Epics are synced to SQA Epics.', 'All Features are synced.', 'All User Stories are synced.', 'All Tasks are synced.', 'All Bugs are synced as Defects. Sync log confirms counts for each type.'],
            testData: 'Azure DevOps with 3 Epics, 8 Features, 20 US, 15 Tasks, 10 Bugs'
          }
          ]
        },
        {
          id: 'US-14.2.3',
          story: 'As a user, I want real-time sync via webhooks so that changes are reflected immediately',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Webhook processing, event handling via Socket.IO',
          testCases: [
          {
            id: 'TC-14.2.3-01',
            title: 'Real-time sync on work item update via webhook',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Azure DevOps integration is active with webhooks configured. SimplifyQA is open in browser.',
            steps: ['Open SimplifyQA with a synced user story visible.', 'In Azure DevOps, update the same user story\'s title.', 'Observe SimplifyQA within 10 seconds.'],
            expectedResults: ['SQA shows the user story with original title.', 'Azure DevOps update is saved.', 'Within seconds, SimplifyQA receives the webhook event via Socket.IO and updates the user story title in real-time without manual refresh.'],
            testData: 'Synced user story'
          },
          {
            id: 'TC-14.2.3-02',
            title: 'Webhook delivery failure handling',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Azure DevOps webhooks are configured. SimplifyQA server is temporarily unreachable.',
            steps: ['Temporarily block the SimplifyQA webhook endpoint.', 'Update a work item in Azure DevOps.', 'Restore the SimplifyQA endpoint.', 'Check if the missed event is eventually processed.'],
            expectedResults: ['Endpoint is blocked.', 'Azure DevOps sends webhook but receives failure response.', 'Endpoint is restored.', 'Azure DevOps retries the webhook delivery (or periodic sync picks up the change). The update eventually appears in SimplifyQA.'],
            testData: 'Blocked endpoint scenario'
          }
          ]
        }
        ]
      },
      {
        id: '14.3',
        title: 'Figma Integration',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-14.3.1',
          story: 'As a user, I want to browse Figma projects/files/pages/frames so that designs are accessible',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Figma API integration, hierarchical design browsing',
          testCases: [
          {
            id: 'TC-14.3.1-01',
            title: 'Browse Figma project hierarchy',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Figma integration is configured with valid API token. Figma project has files with pages and frames.',
            steps: ['Navigate to Integrations > Figma.', 'Browse available Figma projects.', 'Select a project.', 'Expand to view files.', 'Expand a file to view pages.', 'Expand a page to view frames.'],
            expectedResults: ['Figma integration view loads.', 'Figma projects are listed.', 'Project is selected; files are loaded.', 'Files are displayed under the project.', 'Pages within the file are displayed.', 'Frames within the page are displayed with thumbnail previews.'],
            testData: 'Figma project: "Mobile App Designs"'
          },
          {
            id: 'TC-14.3.1-02',
            title: 'Browse Figma with invalid token',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Figma integration is configured with an expired or revoked API token.',
            steps: ['Navigate to Integrations > Figma.', 'Attempt to browse projects.'],
            expectedResults: ['Figma integration view loads.', 'Error message: "Unable to connect to Figma. API token may be expired or invalid. Please update your Figma credentials."'],
            testData: 'Invalid Figma API token'
          }
          ]
        },
        {
          id: 'US-14.3.2',
          story: 'As a user, I want to extract design data for visual testing so that UI matches designs',
          priority: 'P2',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Design screenshot extraction, frame selection',
          testCases: [
          {
            id: 'TC-14.3.2-01',
            title: 'Extract screenshot from a Figma frame',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Figma integration is active. A Figma file with frames exists.',
            steps: ['Navigate to Figma integration and browse to a specific frame.', 'Select the frame "Login Screen - Desktop".', 'Click "Extract Screenshot".', 'Verify the extracted image.'],
            expectedResults: ['Frame is accessible.', 'Frame is selected.', 'Screenshot extraction initiates.', 'High-quality PNG image of the frame is downloaded/stored. Image matches the Figma frame design.'],
            testData: 'Frame: "Login Screen - Desktop"'
          },
          {
            id: 'TC-14.3.2-02',
            title: 'Extract design data from multiple frames',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Figma file has multiple frames on a page.',
            steps: ['Navigate to a Figma page with 5 frames.', 'Select 3 frames using multi-select.', 'Click "Extract All".', 'Verify extracted screenshots.'],
            expectedResults: ['Page with 5 frames loads.', 'Three frames are selected.', 'Batch extraction starts.', 'Three separate screenshots are extracted and stored, each corresponding to the selected frames.'],
            testData: '3 selected frames from a 5-frame page'
          }
          ]
        }
        ]
      },
      {
        id: '14.4',
        title: 'Cloud Device Providers',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-14.4.1',
          story: 'As a user, I want BrowserStack integration so that cloud browsers/devices are available for testing',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'API integration, device list, session management',
          testCases: [
          {
            id: 'TC-14.4.1-01',
            title: 'Configure BrowserStack integration and browse devices',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Valid BrowserStack account credentials (username and access key).',
            steps: ['Navigate to Settings > Integrations > Cloud Providers.', 'Select "BrowserStack".', 'Enter username and access key.', 'Click "Test Connection".', 'Browse the available device/browser list.'],
            expectedResults: ['Cloud Providers page loads.', 'BrowserStack is selected.', 'Credentials are entered.', 'Connection test succeeds; available plan details are shown.', 'Device list loads showing available browsers (Chrome, Firefox, Safari, Edge) and mobile devices (iPhone, Samsung, Pixel) with OS versions.'],
            testData: 'BrowserStack username and access key'
          },
          {
            id: 'TC-14.4.1-02',
            title: 'Manage BrowserStack session during test execution',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'BrowserStack integration is active. A test run is configured to use BrowserStack.',
            steps: ['Start a test execution targeting BrowserStack Chrome 120 on Windows 11.', 'Monitor the session creation.', 'Verify test execution runs on BrowserStack.', 'Check session details after execution.'],
            expectedResults: ['Execution starts.', 'BrowserStack session is created; session ID is logged.', 'Test runs on the remote browser; live session is visible in BrowserStack dashboard.', 'Session details (video, logs, screenshots) are accessible from BrowserStack.'],
            testData: 'Target: Chrome 120, Windows 11'
          }
          ]
        },
        {
          id: 'US-14.4.2',
          story: 'As a user, I want SauceLabs integration so that alternative cloud testing is supported',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'API integration, parallel execution',
          testCases: [
          {
            id: 'TC-14.4.2-01',
            title: 'Configure SauceLabs integration',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Valid SauceLabs account with username and access key.',
            steps: ['Navigate to Settings > Integrations > Cloud Providers.', 'Select "SauceLabs".', 'Enter credentials.', 'Test connection.', 'Save configuration.'],
            expectedResults: ['Page loads.', 'SauceLabs is selected.', 'Credentials entered.', 'Connection succeeds; data center and available concurrency are displayed.', 'Integration is saved and active.'],
            testData: 'SauceLabs credentials'
          },
          {
            id: 'TC-14.4.2-02',
            title: 'Run parallel tests on SauceLabs',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'SauceLabs integration is active. Multiple test cases are ready.',
            steps: ['Configure a test run with 3 test cases targeting SauceLabs.', 'Enable parallel execution with concurrency of 3.', 'Start the test run.', 'Monitor execution progress.'],
            expectedResults: ['Test run is configured.', 'Parallel settings are saved.', 'Execution starts.', 'All 3 test cases run simultaneously on SauceLabs. Session management handles parallel sessions. Results are collected for all 3 upon completion.'],
            testData: '3 TCs, concurrency: 3'
          }
          ]
        },
        {
          id: 'US-14.4.3',
          story: 'As a user, I want LambdaTest integration so that another cloud option is available',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'API integration, device selection',
          testCases: [
          {
            id: 'TC-14.4.3-01',
            title: 'Configure LambdaTest integration',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Valid LambdaTest account credentials.',
            steps: ['Navigate to Settings > Integrations > Cloud Providers.', 'Select "LambdaTest".', 'Enter username and access key.', 'Test connection.', 'Save.'],
            expectedResults: ['Page loads.', 'LambdaTest option available.', 'Credentials entered.', 'Connection test succeeds.', 'Integration saved and active; available browsers/devices are accessible.'],
            testData: 'LambdaTest credentials'
          },
          {
            id: 'TC-14.4.3-02',
            title: 'Select device and browser for test execution via LambdaTest',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'LambdaTest integration is active.',
            steps: ['Create a test run.', 'In environment configuration, select "LambdaTest" as the provider.', 'Select browser: "Firefox 115", OS: "macOS Ventura".', 'Save and start execution.'],
            expectedResults: ['Test run creation form opens.', 'LambdaTest is available as provider.', 'Browser and OS are selected from the available list.', 'Test runs on LambdaTest with the specified browser/OS configuration.'],
            testData: 'Firefox 115, macOS Ventura'
          }
          ]
        }
        ]
      },
      {
        id: '14.5',
        title: 'Service Virtualization (Mock API)',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-14.5.1',
          story: 'As a user, I want to create mock API endpoints so that tests aren\'t blocked by backend dependencies',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Mock endpoint CRUD, request/response rules',
          testCases: [
          {
            id: 'TC-14.5.1-01',
            title: 'Create a mock API endpoint',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User has access to Service Virtualization module.',
            steps: ['Navigate to Service Virtualization > Mock APIs.', 'Click "Create Mock Endpoint".', 'Set method: "GET".', 'Set path: "/api/v1/users/123".', 'Set response status: 200.', 'Set response body: `{"id": 123, "name": "John Doe", "email": "john@example.com"}`.', 'Set content type: "application/json".', 'Click "Save".', 'Test the endpoint using the provided mock URL.'],
            expectedResults: ['Module loads.', 'Creation form opens.', 'Method set to GET.', 'Path configured.', 'Response status set.', 'Response body entered as JSON.', 'Content type set.', 'Mock endpoint saved and active.', 'Calling the mock URL returns 200 with the configured JSON body.'],
            testData: 'GET /api/v1/users/123 -> 200, JSON body'
          },
          {
            id: 'TC-14.5.1-02',
            title: 'Create mock endpoint with request matching rules',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Service Virtualization module is accessible.',
            steps: ['Create a mock endpoint for POST /api/v1/orders.', 'Add request matching rule: body contains `"product_id": "PROD-001"`.', 'Set response: 201 with order confirmation JSON.', 'Add another rule: body contains `"product_id": "PROD-INVALID"`.', 'Set response: 400 with error JSON.', 'Save both rules.', 'Test with matching request body for PROD-001.', 'Test with matching request body for PROD-INVALID.'],
            expectedResults: ['Endpoint created.', 'First matching rule added.', 'Response configured for match.', 'Second matching rule added.', 'Error response configured.', 'Rules saved.', 'Returns 201 with order confirmation.', 'Returns 400 with error message.'],
            testData: 'POST body with product_id variations'
          },
          {
            id: 'TC-14.5.1-03',
            title: 'Delete a mock endpoint',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'A mock endpoint exists.',
            steps: ['Navigate to Mock APIs list.', 'Select the endpoint to delete.', 'Click "Delete".', 'Confirm deletion.', 'Try to call the deleted mock URL.'],
            expectedResults: ['List loads.', 'Endpoint selected.', 'Confirmation dialog appears.', 'Endpoint deleted.', 'Calling the URL returns 404 Not Found.'],
            testData: 'Previously created mock endpoint'
          }
          ]
        },
        {
          id: 'US-14.5.2',
          story: 'As a user, I want dynamic response configuration so that mock behavior is realistic',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Response templates, delay simulation, error simulation',
          testCases: [
          {
            id: 'TC-14.5.2-01',
            title: 'Configure response delay simulation',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A mock endpoint exists.',
            steps: ['Open the mock endpoint configuration.', 'Set response delay to 2000ms (2 seconds).', 'Save.', 'Call the mock endpoint and measure response time.'],
            expectedResults: ['Configuration opens.', 'Delay is set to 2000ms.', 'Settings saved.', 'Response arrives after approximately 2 seconds, simulating network latency.'],
            testData: 'Delay: 2000ms'
          },
          {
            id: 'TC-14.5.2-02',
            title: 'Configure error simulation',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A mock endpoint exists.',
            steps: ['Open the mock endpoint configuration.', 'Add an error simulation rule: 10% of requests return 503 Service Unavailable.', 'Save.', 'Send 20 requests to the mock endpoint.', 'Count the number of 503 responses.'],
            expectedResults: ['Configuration opens.', 'Error simulation rule is added.', 'Settings saved.', 'Requests are sent.', 'Approximately 2 out of 20 requests return 503 (within statistical variance). Remaining return the normal response.'],
            testData: 'Error rate: 10%, Request count: 20'
          },
          {
            id: 'TC-14.5.2-03',
            title: 'Configure response template with dynamic values',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'A mock endpoint exists.',
            steps: ['Open the mock endpoint configuration.', 'Set response body to use a template: `{"timestamp": "{{now}}", "request_id": "{{uuid}}", "user": "{{request.body.name}}"}`.', 'Save.', 'Send a POST request with body `{"name": "Alice"}`.', 'Verify the response.'],
            expectedResults: ['Configuration opens.', 'Template is entered with dynamic placeholders.', 'Settings saved.', 'Request is sent.', 'Response contains: current timestamp, a unique UUID, and "Alice" as the user value.'],
            testData: 'POST body: `{"name": "Alice"}`'
          }
          ]
        },
        {
          id: 'US-14.5.3',
          story: 'As a user, I want request logging and playback so that mock interactions are auditable',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Request log, playback capability',
          testCases: [
          {
            id: 'TC-14.5.3-01',
            title: 'View request log for a mock endpoint',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A mock endpoint has received multiple requests.',
            steps: ['Navigate to the mock endpoint\'s detail view.', 'Click "Request Log" tab.', 'Review the logged requests.', 'Click on a specific request entry.'],
            expectedResults: ['Mock endpoint detail loads.', 'Request Log tab opens.', 'All received requests are listed with: timestamp, method, path, status code returned, response time.', 'Request detail shows: full request headers, body, query parameters, and the response that was sent.'],
            testData: 'Mock endpoint with 10+ logged requests'
          },
          {
            id: 'TC-14.5.3-02',
            title: 'Playback a logged request',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Request log has entries.',
            steps: ['Open Request Log for a mock endpoint.', 'Select a logged request.', 'Click "Replay" or "Playback".', 'Verify the response matches the original.'],
            expectedResults: ['Log opens.', 'Request is selected.', 'Replay is triggered; the same request is sent to the mock endpoint.', 'Response matches the original response (assuming mock config has not changed).'],
            testData: 'Logged request entry'
          }
          ]
        }
        ]
      },
      {
        id: '14.6',
        title: 'CI/CD Integration',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-14.6.1',
          story: 'As a user, I want webhook-based pipeline triggers so that CI/CD systems can trigger test runs',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Webhook endpoint, authentication, trigger configuration',
          testCases: [
          {
            id: 'TC-14.6.1-01',
            title: 'Configure webhook trigger for test run',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'A test suite exists. User has admin access.',
            steps: ['Navigate to Settings > CI/CD Integration.', 'Click "Create Webhook Trigger".', 'Select the test suite to trigger.', 'Configure authentication: API key.', 'Copy the generated webhook URL and API key.', 'Call the webhook URL using curl with the API key.', 'Verify the test run is triggered.'],
            expectedResults: ['CI/CD settings load.', 'Trigger creation form opens.', 'Test suite is selected.', 'API key is generated.', 'URL and key are copied.', 'Webhook call returns 202 Accepted.', 'Test run starts for the configured test suite; execution is visible in the test runs list.'],
            testData: 'Test suite: "Regression Suite", API key: auto-generated'
          },
          {
            id: 'TC-14.6.1-02',
            title: 'Webhook trigger with invalid authentication',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Webhook trigger is configured.',
            steps: ['Call the webhook URL without an API key.', 'Call the webhook URL with an invalid API key.'],
            expectedResults: ['Response: 401 Unauthorized. No test run is triggered.', 'Response: 403 Forbidden. No test run is triggered.'],
            testData: 'No key, invalid key: "wrong_key_123"'
          },
          {
            id: 'TC-14.6.1-03',
            title: 'Trigger from a CI/CD pipeline (Jenkins/GitHub Actions)',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Webhook is configured. CI/CD pipeline is available.',
            steps: ['Add a pipeline step that calls the SimplifyQA webhook URL after build completion.', 'Trigger the CI/CD pipeline.', 'Wait for the build to complete.', 'Verify SimplifyQA test run is triggered.'],
            expectedResults: ['Pipeline step is configured.', 'Pipeline starts.', 'Build completes; post-build step calls SimplifyQA webhook.', 'Test run is triggered in SimplifyQA with the pipeline build information logged.'],
            testData: 'Jenkins pipeline or GitHub Actions workflow'
          }
          ]
        },
        {
          id: 'US-14.6.2',
          story: 'As a user, I want test result feedback to CI/CD so that build status includes test results',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Result API, status reporting',
          testCases: [
          {
            id: 'TC-14.6.2-01',
            title: 'CI/CD pipeline receives test results',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'A webhook-triggered test run has completed. Result callback URL is configured.',
            steps: ['Configure a result callback URL in the webhook trigger settings.', 'Trigger a test run via webhook.', 'Wait for test execution to complete.', 'Check the callback endpoint for the result payload.'],
            expectedResults: ['Callback URL is configured.', 'Test run starts.', 'Execution completes.', 'Callback receives a payload with: test run ID, total tests, passed count, failed count, pass percentage, overall status (PASS/FAIL), and execution duration.'],
            testData: 'Callback URL: CI/CD pipeline endpoint'
          },
          {
            id: 'TC-14.6.2-02',
            title: 'Query test results via API',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A test run has completed. API credentials are available.',
            steps: ['Call the SimplifyQA Results API: GET /api/v3/test-runs/{runId}/results.', 'Authenticate with API key.', 'Review the response.'],
            expectedResults: ['API endpoint is called.', 'Authentication succeeds.', 'Response contains: run status, test case results (pass/fail per TC), execution timestamps, failure details for failed TCs.'],
            testData: 'Run ID from completed execution'
          },
          {
            id: 'TC-14.6.2-03',
            title: 'Test result feedback with all tests failed',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'A test run completes with all tests failed.',
            steps: ['Trigger a test run where all test cases are expected to fail.', 'Wait for completion.', 'Check the result feedback/callback.'],
            expectedResults: ['Test run starts.', 'All tests fail.', 'Callback payload shows: overall status "FAIL", passed: 0, failed: N, pass percentage: 0%. CI/CD pipeline can use this to mark the build as failed.'],
            testData: 'Test suite with intentionally failing tests'
          }
          ]
        }
        ]
      }
    ]
  },
  {
    id: 15,
    title: 'Device & Machine Management',
    description: '',
    module: 'M15: Device & Machine Management',
    status: 'EXISTING',
    priority: 'P1',
    totalSP: 30,
    features: [
      {
        id: '15.1',
        title: 'Machine Registration',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-15.1.1',
          story: 'As a user, I want to register test execution machines so that local agents are tracked',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Machine registration, status monitoring, heartbeat',
          testCases: [
          {
            id: 'TC-15.1.1-01',
            title: 'Register a new test execution machine',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User has admin or machine management permissions. A machine with the SimplifyQA agent installed is available.',
            steps: ['Navigate to Device & Machine Management > Machines.', 'Click "Register Machine".', 'Enter machine name: "QA-Win-01".', 'Enter machine IP/hostname: "192.168.1.100".', 'Select OS: "Windows 11".', 'Enter agent token or connect using the agent registration code.', 'Click "Register".'],
            expectedResults: ['Machine Management page loads.', 'Registration form opens.', 'Machine name is entered.', 'IP/hostname is entered.', 'OS is selected.', 'Agent token is entered/connection is initiated.', 'Machine is registered; it appears in the machine list with status "Online" and heartbeat indicator active.'],
            testData: 'Machine: "QA-Win-01", IP: 192.168.1.100, OS: Windows 11'
          },
          {
            id: 'TC-15.1.1-02',
            title: 'Register a machine with duplicate name',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'A machine named "QA-Win-01" is already registered.',
            steps: ['Navigate to Machine Management.', 'Click "Register Machine".', 'Enter machine name: "QA-Win-01" (same as existing).', 'Enter different IP: "192.168.1.101".', 'Click "Register".'],
            expectedResults: ['Page loads.', 'Form opens.', 'Name entered.', 'IP entered.', 'Validation error: "A machine with this name already exists. Please use a unique name." Machine is NOT registered.'],
            testData: 'Duplicate name: "QA-Win-01"'
          },
          {
            id: 'TC-15.1.1-03',
            title: 'Verify heartbeat status monitoring',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'A machine is registered and the agent is running.',
            steps: ['Navigate to Machine Management.', 'Locate the registered machine.', 'Verify the heartbeat indicator is green/active.', 'Stop the agent on the machine.', 'Wait for the heartbeat timeout period (e.g., 60 seconds).', 'Refresh the machine list.'],
            expectedResults: ['Page loads.', 'Machine is found in the list.', 'Heartbeat shows green "Online" status with last heartbeat timestamp.', 'Agent is stopped.', 'Timeout period elapses.', 'Machine status changes to "Offline" or "Unreachable" with the last known heartbeat timestamp.'],
            testData: 'Registered machine with running agent'
          }
          ]
        },
        {
          id: 'US-15.1.2',
          story: 'As a user, I want machine health monitoring so that unhealthy machines are identified',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Health status, last heartbeat, resource usage',
          testCases: [
          {
            id: 'TC-15.1.2-01',
            title: 'View machine health details',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'A registered machine is online with the agent running.',
            steps: ['Navigate to Machine Management.', 'Click on a registered machine to view details.', 'Review the health dashboard.'],
            expectedResults: ['Page loads.', 'Machine detail view opens.', 'Health dashboard shows: CPU usage percentage, memory usage percentage, disk space available, last heartbeat timestamp, agent version, uptime.'],
            testData: 'Online machine'
          },
          {
            id: 'TC-15.1.2-02',
            title: 'Identify unhealthy machine with high resource usage',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'A machine is running with high CPU/memory usage (above threshold).',
            steps: ['Navigate to Machine Management.', 'Review the machine list.', 'Look for machines with warning indicators.', 'Click on the flagged machine.'],
            expectedResults: ['Page loads.', 'Machine list displays with health indicators.', 'Machines with high resource usage show yellow/red warning icons.', 'Detail view shows specific metrics exceeding thresholds (e.g., CPU > 90%, Memory > 85%) with recommendations.'],
            testData: 'Machine under heavy load'
          },
          {
            id: 'TC-15.1.2-03',
            title: 'View machine health when agent is offline',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'A machine is registered but the agent has been offline for 1+ hours.',
            steps: ['Navigate to Machine Management.', 'Locate the offline machine.', 'View its health details.'],
            expectedResults: ['Page loads.', 'Machine shows "Offline" status with a grey/red indicator.', 'Health details show "Last known" data from before the agent went offline, with a clear timestamp of when data was last received. Current metrics are marked as "Unavailable".'],
            testData: 'Offline machine'
          }
          ]
        }
        ]
      },
      {
        id: '15.2',
        title: 'Mobile Device Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-15.2.1',
          story: 'As a user, I want to discover and register mobile devices so that they\'re available for testing',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'ADB (Android) via connector-plugin, Xcode (iOS) device discovery',
          testCases: [
          {
            id: 'TC-15.2.1-01',
            title: 'Discover and register an Android device via ADB',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Android device is connected via USB to a registered machine. ADB is installed. Connector-plugin is running.',
            steps: ['Navigate to Device & Machine Management > Mobile Devices.', 'Click "Discover Devices".', 'Select the machine with the connected device.', 'Wait for ADB device discovery.', 'Verify the discovered Android device details.', 'Click "Register" on the discovered device.'],
            expectedResults: ['Mobile Devices page loads.', 'Discovery process initiates.', 'Machine is selected.', 'ADB scan completes; connected Android devices are listed.', 'Device shows: model name, Android version, serial number, screen resolution.', 'Device is registered and available for test execution.'],
            testData: 'Android device: Samsung Galaxy S23, Android 14'
          },
          {
            id: 'TC-15.2.1-02',
            title: 'Discover iOS device via Xcode',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'iOS device is connected to a Mac machine. Xcode is installed and device is trusted.',
            steps: ['Navigate to Mobile Devices.', 'Click "Discover Devices".', 'Select the Mac machine.', 'Wait for Xcode device discovery.', 'Verify the discovered iOS device.', 'Register the device.'],
            expectedResults: ['Page loads.', 'Discovery starts.', 'Mac machine selected.', 'Xcode scan completes; iOS devices are listed.', 'Device shows: model, iOS version, UDID.', 'Device is registered and available for testing.'],
            testData: 'iPhone 15, iOS 17.4'
          },
          {
            id: 'TC-15.2.1-03',
            title: 'Discover devices when no devices are connected',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'Machine has no mobile devices connected.',
            steps: ['Navigate to Mobile Devices.', 'Click "Discover Devices".', 'Select a machine with no connected devices.', 'Wait for discovery to complete.'],
            expectedResults: ['Page loads.', 'Discovery starts.', 'Machine selected.', 'Discovery completes with message: "No mobile devices found connected to this machine. Ensure devices are connected via USB and USB debugging is enabled."'],
            testData: 'Machine with no connected devices'
          }
          ]
        },
        {
          id: 'US-15.2.2',
          story: 'As a user, I want device pool management so that devices are organized and reserved',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Device pool CRUD, reservation system',
          testCases: [
          {
            id: 'TC-15.2.2-01',
            title: 'Create a device pool and add devices',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Multiple mobile devices are registered.',
            steps: ['Navigate to Mobile Devices > Device Pools.', 'Click "Create Pool".', 'Enter pool name: "Android Regression Devices".', 'Add devices: Samsung Galaxy S23, Google Pixel 8, OnePlus 12.', 'Save the pool.'],
            expectedResults: ['Device Pools page loads.', 'Pool creation form opens.', 'Name is entered.', 'Devices are selected and added to the pool.', 'Pool is created and appears in the pool list with 3 devices.'],
            testData: 'Pool: "Android Regression Devices", 3 Android devices'
          },
          {
            id: 'TC-15.2.2-02',
            title: 'Reserve a device from a pool',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A device pool exists with available (unreserved) devices.',
            steps: ['Navigate to Device Pools.', 'Open "Android Regression Devices" pool.', 'Click "Reserve" on Samsung Galaxy S23.', 'Set reservation duration: 2 hours.', 'Confirm reservation.', 'Verify the device status changes to "Reserved".'],
            expectedResults: ['Pools page loads.', 'Pool detail opens showing devices.', 'Reserve dialog appears.', 'Duration set.', 'Reservation confirmed.', 'Device shows "Reserved by [username]" with expiry time. Other users see the device as unavailable.'],
            testData: 'Device: Samsung Galaxy S23, Duration: 2 hours'
          },
          {
            id: 'TC-15.2.2-03',
            title: 'Attempt to reserve an already reserved device',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'A device is already reserved by another user.',
            steps: ['Navigate to Device Pools.', 'Locate a reserved device.', 'Attempt to click "Reserve".'],
            expectedResults: ['Pools page loads.', 'Reserved device shows "Reserved by [other user]" with remaining time.', 'Reserve button is disabled or clicking it shows: "Device is currently reserved by [other user] until [time]. Please try again later or choose another device."'],
            testData: 'Already reserved device'
          }
          ]
        },
        {
          id: 'US-15.2.3',
          story: 'As a user, I want device connectivity monitoring so that offline devices are flagged',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Real-time connectivity status',
          testCases: [
          {
            id: 'TC-15.2.3-01',
            title: 'Monitor device connectivity in real-time',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Multiple mobile devices are registered; some are connected, some are not.',
            steps: ['Navigate to Mobile Devices.', 'Review the device list.', 'Identify online devices (green indicator).', 'Identify offline devices (red/grey indicator).'],
            expectedResults: ['Page loads.', 'Device list displays with connectivity status for each device.', 'Connected devices show green "Online" indicator with last seen timestamp.', 'Disconnected devices show red "Offline" indicator with last connected timestamp.'],
            testData: '3 online devices, 2 offline devices'
          },
          {
            id: 'TC-15.2.3-02',
            title: 'Device goes offline during monitoring',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is viewing the device list. A device is currently online.',
            steps: ['Note a device showing "Online" status.', 'Disconnect the device (unplug USB cable).', 'Wait for connectivity check interval.', 'Observe the device status update.'],
            expectedResults: ['Device is online.', 'Device is physically disconnected.', 'Connectivity check detects the disconnection.', 'Device status changes to "Offline" in near real-time. A notification or visual alert flags the change.'],
            testData: 'Online device that gets disconnected'
          }
          ]
        }
        ]
      },
      {
        id: '15.3',
        title: 'Cloud Machine Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-15.3.1',
          story: 'As an admin, I want to configure cloud VM/container settings so that cloud execution is enabled',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'K8s/ACI configuration, container image management',
          testCases: [
          {
            id: 'TC-15.3.1-01',
            title: 'Configure Kubernetes cluster for cloud execution',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Admin user is logged in. K8s cluster is available with kubeconfig.',
            steps: ['Navigate to Cloud Machine Management > Configuration.', 'Select "Kubernetes" as provider.', 'Enter cluster endpoint URL.', 'Upload kubeconfig or enter service account credentials.', 'Select namespace: "sqa-execution".', 'Click "Test Connection".', 'Save configuration.'],
            expectedResults: ['Configuration page loads.', 'Kubernetes selected.', 'Endpoint entered.', 'Credentials configured.', 'Namespace selected.', 'Connection test succeeds; cluster info (version, nodes, available resources) is displayed.', 'Configuration saved. Cloud execution is enabled.'],
            testData: 'K8s cluster endpoint, kubeconfig, namespace: "sqa-execution"'
          },
          {
            id: 'TC-15.3.1-02',
            title: 'Configure container image for test execution',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Cloud configuration is set up. Container registry is accessible.',
            steps: ['Navigate to Cloud Machine Management > Container Images.', 'Click "Add Image".', 'Enter image URL: "registry.example.com/sqa-agent:3.0".', 'Set resource limits: CPU 2 cores, Memory 4GB.', 'Set environment variables: BROWSER=chrome.', 'Save.'],
            expectedResults: ['Container Images page loads.', 'Image form opens.', 'Image URL entered.', 'Resource limits configured.', 'Environment variables set.', 'Image is saved and available for selection during test run configuration.'],
            testData: 'Image: "registry.example.com/sqa-agent:3.0", CPU: 2, Memory: 4GB'
          },
          {
            id: 'TC-15.3.1-03',
            title: 'Configure Azure Container Instances (ACI)',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Admin is logged in. Azure subscription with ACI access is available.',
            steps: ['Navigate to Cloud Machine Management > Configuration.', 'Select "Azure Container Instances" as provider.', 'Enter Azure subscription ID and credentials.', 'Select resource group.', 'Test connection.', 'Save.'],
            expectedResults: ['Configuration page loads.', 'ACI selected.', 'Azure credentials entered.', 'Resource group selected from the list.', 'Connection succeeds; available quota is displayed.', 'Configuration saved.'],
            testData: 'Azure subscription ID, resource group'
          }
          ]
        },
        {
          id: 'US-15.3.2',
          story: 'As a user, I want auto-scaling based on execution queue so that resources scale with demand',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Queue-based scaling rules, resource limits, max concurrent containers per project',
          testCases: [
          {
            id: 'TC-15.3.2-01',
            title: 'Configure auto-scaling rules',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Cloud execution is configured with K8s or ACI.',
            steps: ['Navigate to Cloud Machine Management > Auto-Scaling.', 'Set minimum containers: 1.', 'Set maximum containers: 10.', 'Set max concurrent containers per project: 5.', 'Set scale-up trigger: queue depth > 5 pending executions.', 'Set scale-down trigger: idle for > 5 minutes.', 'Save the rules.'],
            expectedResults: ['Auto-Scaling page loads.', 'Min containers set.', 'Max containers set.', 'Per-project limit set.', 'Scale-up trigger configured.', 'Scale-down trigger configured.', 'Rules saved and active.'],
            testData: 'Min: 1, Max: 10, Per-project: 5, Scale-up threshold: 5 pending, Scale-down idle: 5 min'
          },
          {
            id: 'TC-15.3.2-02',
            title: 'Verify auto-scale up when queue grows',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Auto-scaling is configured with scale-up trigger at queue depth > 5.',
            steps: ['Queue 10 test executions simultaneously.', 'Monitor the container count.', 'Wait for scale-up to occur.', 'Verify container count increases.'],
            expectedResults: ['10 executions are queued.', 'Initial container count is at minimum (1).', 'Scale-up triggers within the configured response time.', 'Container count increases to handle the queue (up to max limit). Executions begin processing from the queue.'],
            testData: '10 queued executions'
          },
          {
            id: 'TC-15.3.2-03',
            title: 'Verify max concurrent container limit per project',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Per-project max is set to 5. Auto-scaling max is 10.',
            steps: ['Queue 8 executions for Project A.', 'Monitor container allocation.', 'Verify no more than 5 containers are allocated to Project A.', 'Queue 3 executions for Project B.', 'Verify Project B gets its own containers.'],
            expectedResults: ['8 executions queued for Project A.', 'Containers scale up.', 'Only 5 containers are allocated to Project A (per-project limit). Remaining 3 executions wait in queue.', '3 executions queued for Project B.', 'Up to 5 containers are available for Project B (total across both projects stays within 10 max).'],
            testData: 'Project A: 8 executions, Project B: 3 executions, limits: 5/project, 10 total'
          }
          ]
        }
        ]
      },
      {
        id: '15.4',
        title: 'Mobile Inspector',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-15.4.1',
          story: 'As a user, I want to inspect mobile device screens so that I can identify elements',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Screen mirroring, element tree, property inspection',
          testCases: [
          {
            id: 'TC-15.4.1-01',
            title: 'Mirror mobile device screen and inspect elements',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'A mobile device is registered and online. Mobile Inspector module is accessible.',
            steps: ['Navigate to Mobile Inspector.', 'Select a registered device (e.g., Samsung Galaxy S23).', 'Wait for screen mirroring to initialize.', 'Verify the device screen is displayed in the inspector.', 'Click on a UI element (e.g., a button on the screen).', 'Review the element properties panel.'],
            expectedResults: ['Mobile Inspector loads.', 'Device is selected from the device list.', 'Screen mirroring initializes (loading indicator shown).', 'Device screen is displayed in real-time in the browser.', 'Clicked element is highlighted on the screen; element tree expands to show the selected element.', 'Properties panel shows: element type, resource-id, text, content-desc, bounds, clickable, enabled, class name.'],
            testData: 'Device: Samsung Galaxy S23, App: any app with UI elements'
          },
          {
            id: 'TC-15.4.1-02',
            title: 'Browse element tree hierarchy',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Mobile Inspector is active with a device connected and screen mirrored.',
            steps: ['Open the Element Tree panel.', 'Expand the root element.', 'Navigate through the hierarchy.', 'Click on a specific element in the tree.', 'Verify the element is highlighted on the mirrored screen.'],
            expectedResults: ['Element tree panel opens showing the UI hierarchy.', 'Root element expands to show child elements.', 'Hierarchy shows all UI elements with their types (ViewGroup, TextView, Button, etc.).', 'Element is selected in the tree.', 'The corresponding element on the mirrored screen is highlighted with a bounding box.'],
            testData: 'Any app screen with nested UI elements'
          },
          {
            id: 'TC-15.4.1-03',
            title: 'Inspect element on a screen with no interactive elements',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'Device screen shows a splash screen or loading screen with minimal elements.',
            steps: ['Navigate to Mobile Inspector with a device showing a splash screen.', 'Attempt to click on the screen area.', 'Review the element tree.'],
            expectedResults: ['Inspector loads with the splash screen mirrored.', 'Click may select the root container or image element.', 'Element tree shows minimal elements (e.g., ImageView for splash image, root FrameLayout). Properties are displayed for whatever element is found.'],
            testData: 'App splash screen'
          }
          ]
        }
        ]
      }
    ]
  }
];
