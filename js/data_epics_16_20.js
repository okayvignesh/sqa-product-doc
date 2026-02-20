/* SimplifyQA - EPICS_16_20 Data (Auto-generated) */
const EPICS_16_20 = [
  {
    id: 16,
    title: 'AI & Intelligence',
    description: '',
    module: 'M16: AI & Intelligence',
    status: 'EXISTING',
    priority: 'P0',
    totalSP: 73,
    features: [
      {
        id: '16.1',
        title: 'AI Configuration',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-16.1.1',
          story: 'As an admin, I want to configure LLM providers (Azure OpenAI/OpenAI/Anthropic/Google Gemini) so that AI features work',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Provider selection, API key management, model version, priority ordering',
          testCases: [
          {
            id: 'TC-16.1.1-1',
            title: 'Successfully configure an LLM provider with valid credentials',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in as admin; AI Configuration page is accessible; a valid OpenAI API key is available.',
            steps: ['Navigate to Admin > AI Configuration.', 'Click "Add Provider".', 'Select "OpenAI" from the provider dropdown.', 'Enter a valid API key in the API Key field.', 'Select model version "gpt-4o" from the model dropdown.', 'Set priority to "1" (highest).', 'Click "Save".'],
            expectedResults: ['AI Configuration page loads with the provider list.', 'Add Provider dialog opens with provider dropdown.', 'OpenAI-specific fields appear (API Key, model version, org ID).', 'API key is masked after entry.', 'Model version is selected and displayed.', 'Priority field accepts numeric value.', 'Provider is saved, appears in the provider list with status "Active", and a success toast is shown.'],
            testData: 'API Key: `sk-test-valid-key-1234567890abcdef`; Model: `gpt-4o`; Priority: `1`'
          },
          {
            id: 'TC-16.1.1-2',
            title: 'Reject invalid API key during provider configuration',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'User is logged in as admin; AI Configuration page is accessible.',
            steps: ['Navigate to Admin > AI Configuration.', 'Click "Add Provider".', 'Select "Anthropic" from the provider dropdown.', 'Enter an invalid API key: `invalid-key-xyz`.', 'Select model version "claude-opus-4-20250514".', 'Click "Save".'],
            expectedResults: ['AI Configuration page loads.', 'Add Provider dialog opens.', 'Anthropic-specific fields appear.', 'API key is accepted in the input field.', 'Model version is selected.', 'Validation fails with error message "Invalid API key. Please verify your Anthropic API key." Provider is NOT saved.'],
            testData: 'API Key: `invalid-key-xyz`; Model: `claude-opus-4-20250514`'
          },
          {
            id: 'TC-16.1.1-3',
            title: 'Configure multiple providers with priority ordering',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in as admin; no providers are configured.',
            steps: ['Add OpenAI provider with priority 2.', 'Add Anthropic provider with priority 1.', 'Add Google Gemini provider with priority 3.', 'View the provider list.', 'Drag-and-drop Gemini to priority 1 position.', 'Confirm re-ordering.'],
            expectedResults: ['OpenAI provider saved with priority 2.', 'Anthropic provider saved with priority 1.', 'Gemini provider saved with priority 3.', 'Provider list shows all three providers sorted by priority: Anthropic (1), OpenAI (2), Gemini (3).', 'Gemini moves to position 1; others shift down.', 'Updated priority order is persisted: Gemini (1), Anthropic (2), OpenAI (3).']
          },
          {
            id: 'TC-16.1.1-4',
            title: 'Non-admin user cannot access AI Configuration',
            type: 'Security',
            priority: 'P0',
            preconditions: 'User is logged in with "Tester" role (non-admin).',
            steps: ['Navigate to Admin > AI Configuration via direct URL.', 'Attempt to access the provider configuration form.'],
            expectedResults: ['Access denied message is displayed or user is redirected to the dashboard.', 'No provider configuration form is rendered; HTTP 403 is returned if accessed via API.']
          }
          ]
        },
        {
          id: 'US-16.1.2',
          story: 'As an admin, I want AI cost tracking and limits so that AI usage is controlled',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Cost per project, daily/monthly limits, usage dashboard, auto-fallback',
          testCases: [
          {
            id: 'TC-16.1.2-1',
            title: 'Set daily and monthly cost limits for a project',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in as admin; at least one project exists; AI provider is configured.',
            steps: ['Navigate to Admin > AI Configuration > Cost Management.', 'Select project "Project Alpha" from the project dropdown.', 'Set daily limit to $50.', 'Set monthly limit to $500.', 'Click "Save Limits".', 'Navigate to AI Usage Dashboard.'],
            expectedResults: ['Cost Management page loads with project list.', 'Project Alpha is selected; current usage stats are displayed.', 'Daily limit field accepts $50.', 'Monthly limit field accepts $500.', 'Limits are saved with success confirmation.', 'Dashboard shows Project Alpha with $0/$50 daily usage and $0/$500 monthly usage.'],
            testData: 'Project: `Project Alpha`; Daily Limit: `$50`; Monthly Limit: `$500`'
          },
          {
            id: 'TC-16.1.2-2',
            title: 'Auto-fallback triggers when daily limit is reached',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Project Alpha has daily limit set to $5; current daily usage is $4.90; primary provider is GPT-4o; fallback provider is GPT-4o-mini.',
            steps: ['Trigger an AI generation request that costs approximately $0.15.', 'Observe that the daily limit is exceeded.', 'Trigger another AI generation request.', 'Check the usage dashboard.'],
            expectedResults: ['The first request completes using GPT-4o; daily cost reaches ~$5.05.', 'System logs that daily limit has been exceeded for Project Alpha.', 'The second request automatically falls back to GPT-4o-mini (cheaper model) and a notification is shown: "Daily limit reached. Using fallback model."', 'Dashboard shows the overage and indicates fallback mode is active.']
          },
          {
            id: 'TC-16.1.2-3',
            title: 'Negative — set cost limit to zero or negative value',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'User is logged in as admin; Cost Management page is accessible.',
            steps: ['Navigate to Admin > AI Configuration > Cost Management.', 'Select any project.', 'Enter daily limit as `0`.', 'Click "Save Limits".', 'Clear the field and enter daily limit as `-10`.', 'Click "Save Limits".'],
            expectedResults: ['Cost Management page loads.', 'Project is selected.', 'Value `0` is entered.', 'Validation error: "Daily limit must be greater than 0."', 'Value `-10` is entered.', 'Validation error: "Daily limit must be a positive number."']
          }
          ]
        },
        {
          id: 'US-16.1.3',
          story: 'As an admin, I want to configure hallucination detection and deduplication thresholds so that AI quality is tuned',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Threshold settings, refinement level configuration',
          testCases: [
          {
            id: 'TC-16.1.3-1',
            title: 'Configure hallucination detection threshold',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in as admin; AI Configuration page is accessible; at least one provider is configured.',
            steps: ['Navigate to Admin > AI Configuration > Quality Settings.', 'Set Hallucination Detection Threshold slider to 0.85 (85%).', 'Set Deduplication Threshold to 0.90 (90%).', 'Set Refinement Level to "High".', 'Click "Save".'],
            expectedResults: ['Quality Settings page loads with current threshold values.', 'Slider moves to 0.85; tooltip displays "85% — AI outputs with confidence below this threshold will be flagged."', 'Deduplication threshold is set to 0.90.', 'Refinement Level dropdown shows "High".', 'Settings are saved; success toast displayed.'],
            testData: 'Hallucination Threshold: `0.85`; Deduplication Threshold: `0.90`; Refinement Level: `High`'
          },
          {
            id: 'TC-16.1.3-2',
            title: 'Set threshold to extreme boundary values',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'User is logged in as admin; Quality Settings page is accessible.',
            steps: ['Set Hallucination Detection Threshold to 0.00 (0%).', 'Click "Save".', 'Set Hallucination Detection Threshold to 1.00 (100%).', 'Click "Save".', 'Attempt to enter a value of 1.5 (150%).'],
            expectedResults: ['Slider accepts 0.00.', 'Warning message: "Setting threshold to 0% disables hallucination detection. Are you sure?" Save requires confirmation.', 'Slider accepts 1.00.', 'Warning message: "Setting threshold to 100% may reject most AI outputs." Save requires confirmation.', 'Input is clamped to 1.00; values above 1.00 are not accepted.']
          }
          ]
        }
        ]
      },
      {
        id: '16.2',
        title: 'AI Test Generation',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-16.2.1',
          story: 'As a user, I want AI to generate test cases from requirements so that test creation is accelerated',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Multi-tech TC generation (Web/API/Mobile/Desktop/DB) via 40-agent test pool',
          testCases: [
          {
            id: 'TC-16.2.1-1',
            title: 'Generate test cases from a web requirement',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; a user story US-101 "User login with email and password" exists; AI provider is configured and active.',
            steps: ['Navigate to the User Story US-101 detail page.', 'Click "Generate Test Cases" button.', 'Select technology type "Web".', 'Click "Generate".', 'Wait for generation to complete.', 'Review generated test cases.'],
            expectedResults: ['US-101 detail page loads with all requirement details.', 'AI Generation dialog opens.', '"Web" is selected; relevant options for web testing appear.', 'Generation process starts; progress indicator is shown.', 'Generation completes within 60 seconds; success message is displayed.', 'Generated test cases include login positive flow, invalid credentials, empty fields; each TC has steps, expected results, and test data.'],
            testData: 'User Story: `US-101 — User login with email and password`; Tech: `Web`'
          },
          {
            id: 'TC-16.2.1-2',
            title: 'Generate test cases for multiple technology types simultaneously',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; a requirement about "Create Order via API" exists; AI provider is configured.',
            steps: ['Navigate to the requirement detail page.', 'Click "Generate Test Cases".', 'Select technology types: "API" and "DB".', 'Click "Generate".', 'Review generated test cases.'],
            expectedResults: ['Requirement detail page loads.', 'AI Generation dialog opens.', 'Both API and DB are selected.', 'Generation starts for both tech types.', 'API test cases cover REST endpoint testing (POST/GET/validation); DB test cases cover data persistence verification and query validation.']
          },
          {
            id: 'TC-16.2.1-3',
            title: 'AI generation fails gracefully when provider is unavailable',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'User is logged in; AI provider is configured but the provider API endpoint is unreachable (simulated outage).',
            steps: ['Navigate to any user story.', 'Click "Generate Test Cases".', 'Select "Web" and click "Generate".', 'Wait for timeout.'],
            expectedResults: ['User story page loads.', 'Dialog opens.', 'Generation process starts.', 'After timeout (30 seconds), error message displayed: "AI provider is currently unavailable. Please try again later or check AI Configuration." No partial or corrupt test cases are saved.']
          }
          ]
        },
        {
          id: 'US-16.2.2',
          story: 'As a user, I want AUTO mode (quick) and MAX mode (comprehensive) generation so that I control depth',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'AUTO: 1-5 TCs fast, MAX: 10+ TCs with 6-section format and edge cases',
          testCases: [
          {
            id: 'TC-16.2.2-1',
            title: 'Generate test cases in AUTO mode',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; user story exists; AI provider is configured.',
            steps: ['Navigate to a user story detail page.', 'Click "Generate Test Cases".', 'Select mode "AUTO".', 'Click "Generate".', 'Measure time to completion.', 'Count and review generated test cases.'],
            expectedResults: ['User story detail page loads.', 'Dialog opens with mode selection.', 'AUTO mode is selected; description shows "Quick generation: 1–5 test cases."', 'Generation begins.', 'Completion time is under 30 seconds.', 'Between 1 and 5 test cases are generated; each has steps, expected results, and priority.']
          },
          {
            id: 'TC-16.2.2-2',
            title: 'Generate test cases in MAX mode',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; user story exists; AI provider is configured.',
            steps: ['Navigate to a user story detail page.', 'Click "Generate Test Cases".', 'Select mode "MAX".', 'Click "Generate".', 'Count and review generated test cases.'],
            expectedResults: ['User story detail page loads.', 'Dialog opens with mode selection.', 'MAX mode is selected; description shows "Comprehensive generation: 10+ test cases with 6-section format."', 'Generation begins with progress bar.', 'At least 10 test cases are generated; each includes: Preconditions, Steps, Expected Results, Test Data, Edge Cases, Negative Scenarios (6-section format).']
          },
          {
            id: 'TC-16.2.2-3',
            title: 'Switch between AUTO and MAX modes before generation',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'User is logged in; AI generation dialog is open.',
            steps: ['Select "AUTO" mode.', 'Switch to "MAX" mode.', 'Switch back to "AUTO" mode.', 'Click "Generate".'],
            expectedResults: ['AUTO mode is highlighted.', 'MAX mode is highlighted; AUTO is deselected.', 'AUTO mode is re-highlighted; MAX is deselected.', 'Generation runs in AUTO mode; 1–5 test cases are produced.']
          }
          ]
        },
        {
          id: 'US-16.2.3',
          story: 'As a user, I want AI-generated edge cases and negative tests so that test coverage is thorough',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Boundary values, error scenarios, security tests',
          testCases: [
          {
            id: 'TC-16.2.3-1',
            title: 'Verify edge cases are generated for numeric input requirements',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; user story for "Age field validation (18–65)" exists; AI provider is configured; MAX mode is available.',
            steps: ['Navigate to the user story "Age field validation."', 'Click "Generate Test Cases" in MAX mode.', 'Review generated test cases for boundary values.'],
            expectedResults: ['User story page loads.', 'Generation completes.', 'Generated TCs include: boundary values (17, 18, 65, 66), zero, negative numbers, non-numeric input, maximum integer value, empty field.'],
            testData: 'Requirement: Age field accepts values 18–65.'
          },
          {
            id: 'TC-16.2.3-2',
            title: 'Verify security test cases are generated for authentication requirements',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; user story for "User authentication via JWT" exists; AI provider is configured.',
            steps: ['Navigate to the user story "User authentication via JWT."', 'Click "Generate Test Cases" in MAX mode.', 'Filter generated TCs by category "Security".'],
            expectedResults: ['User story page loads.', 'Generation completes with 10+ TCs.', 'Security test cases include: expired token, tampered token, missing token, SQL injection in login, brute force protection, session fixation.']
          }
          ]
        }
        ]
      },
      {
        id: '16.3',
        title: 'AI Requirement Generation',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-16.3.1',
          story: 'As a user, I want AI to process uploaded documents and extract requirements so that BRDs are analyzed',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'PDF/DOCX/image parsing, semantic chunking',
          testCases: [
          {
            id: 'TC-16.3.1-1',
            title: 'Upload and process a PDF BRD document',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; project exists; AI provider is configured; a sample BRD PDF (10 pages) is available.',
            steps: ['Navigate to Requirements > AI Import.', 'Click "Upload Document".', 'Select a 10-page PDF BRD file.', 'Wait for upload and processing.', 'Review extracted requirements.'],
            expectedResults: ['AI Import page loads.', 'File upload dialog opens.', 'File is accepted; upload progress bar shown.', 'Processing completes; status changes to "Extraction Complete."', 'Extracted requirements are listed with titles, descriptions, and source page references.'],
            testData: 'File: `BRD_OrderManagement_v2.pdf` (10 pages, 2.5 MB)'
          },
          {
            id: 'TC-16.3.1-2',
            title: 'Upload an unsupported file format',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'User is logged in; AI Import page is accessible.',
            steps: ['Navigate to Requirements > AI Import.', 'Click "Upload Document".', 'Select a `.exe` file.'],
            expectedResults: ['AI Import page loads.', 'File upload dialog opens.', 'Error message: "Unsupported file format. Please upload PDF, DOCX, or image files (PNG, JPG)." File is not uploaded.'],
            testData: 'File: `installer.exe`'
          },
          {
            id: 'TC-16.3.1-3',
            title: 'Upload a scanned image document for OCR processing',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; AI provider configured; a scanned requirement image (PNG) is available.',
            steps: ['Navigate to Requirements > AI Import.', 'Upload a PNG image of a handwritten requirements document.', 'Wait for OCR processing and extraction.', 'Review extracted text and requirements.'],
            expectedResults: ['AI Import page loads.', 'Image is uploaded; OCR processing indicator is shown.', 'Processing completes; OCR confidence score is displayed.', 'Extracted requirements are listed; low-confidence sections are flagged for manual review.'],
            testData: 'File: `scanned_requirements.png` (1.8 MB, 300 DPI)'
          }
          ]
        },
        {
          id: 'US-16.3.2',
          story: 'As a user, I want AI to generate complete Epic-Feature-US hierarchy from documents so that the full chain is created',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: '4-agent pipeline, quality scoring, hierarchical generation',
          testCases: [
          {
            id: 'TC-16.3.2-1',
            title: 'Generate full hierarchy from uploaded BRD',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; a BRD document has been uploaded and processed; requirements have been extracted.',
            steps: ['Navigate to the processed document results page.', 'Click "Generate Hierarchy".', 'Wait for the 4-agent pipeline to complete.', 'Review generated Epic > Feature > User Story hierarchy.', 'Check quality scores for each generated item.'],
            expectedResults: ['Processed document results are displayed.', 'Hierarchy generation begins; pipeline stages (Analysis, Decomposition, Generation, Validation) are shown.', 'All 4 pipeline stages complete; progress is visible per stage.', 'Hierarchical tree view shows Epics containing Features containing User Stories; each US has acceptance criteria.', 'Quality scores (0–100) are displayed per item; items below 70 are flagged for review.']
          },
          {
            id: 'TC-16.3.2-2',
            title: 'Verify hierarchy quality scoring flags low-quality items',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Hierarchy has been generated from a vague/incomplete BRD document.',
            steps: ['Upload a 2-page BRD with minimal detail (only high-level bullet points).', 'Generate hierarchy.', 'Review quality scores.', 'Click on a flagged item.'],
            expectedResults: ['Document is processed.', 'Hierarchy is generated with fewer items.', 'Multiple items have quality scores below 70; these are highlighted in yellow/orange.', 'Flagged item detail shows quality breakdown: clarity, completeness, testability scores and improvement suggestions.']
          }
          ]
        }
        ]
      },
      {
        id: '16.4',
        title: 'RAG Engine',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-16.4.1',
          story: 'As a system, I want semantic search across project documents so that AI has relevant context',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'MongoDB Atlas vector search, 3072-dim embeddings, <500ms p95 latency',
          testCases: [
          {
            id: 'TC-16.4.1-1',
            title: 'Semantic search returns relevant documents within latency SLA',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Project has 500+ indexed documents; MongoDB Atlas vector search is configured; embeddings are generated.',
            steps: ['Invoke the semantic search API with query: "How does the payment gateway handle refunds?"', 'Measure response time.', 'Verify relevance of top 5 results.'],
            expectedResults: ['API returns search results.', 'Response time (p95) is under 500ms.', 'Top 5 results contain documents related to payment processing, refunds, and gateway integration; relevance scores are above 0.75.'],
            testData: 'Query: `How does the payment gateway handle refunds?`; Index: 500+ documents'
          },
          {
            id: 'TC-16.4.1-2',
            title: 'Semantic search with no matching documents',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Project has indexed documents; none relate to "quantum computing."',
            steps: ['Invoke semantic search API with query: "Quantum computing entanglement protocols."', 'Review results.'],
            expectedResults: ['API returns an empty result set or results with low relevance scores (below 0.3).', 'Response includes a message: "No highly relevant documents found for your query."']
          }
          ]
        },
        {
          id: 'US-16.4.2',
          story: 'As a system, I want hybrid search (semantic + keyword + metadata) so that retrieval is comprehensive',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Multiple search strategies, MMR ranking, >80% precision',
          testCases: [
          {
            id: 'TC-16.4.2-1',
            title: 'Hybrid search combines semantic and keyword results',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Project has indexed documents with both content embeddings and keyword indexes; metadata tags are assigned.',
            steps: ['Invoke hybrid search API with query: "login authentication OAuth2" and metadata filter: `module=Security`.', 'Verify results include both semantically similar and keyword-matched documents.', 'Check MMR ranking to ensure diversity.'],
            expectedResults: ['API returns results combining semantic matches (conceptually related auth docs) and keyword matches (exact "OAuth2" mentions).', 'Results include documents from semantic similarity AND exact keyword match; both sources are indicated.', 'Results are diversified via MMR — no duplicate or near-duplicate entries in top 10.'],
            testData: 'Query: `login authentication OAuth2`; Filter: `module=Security`'
          },
          {
            id: 'TC-16.4.2-2',
            title: 'Verify hybrid search precision exceeds 80%',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A benchmark test set of 50 queries with known relevant documents exists.',
            steps: ['Run all 50 benchmark queries against the hybrid search API.', 'For each query, compare top-10 results against the known relevant document set.', 'Calculate precision for each query.', 'Calculate average precision across all queries.'],
            expectedResults: ['All 50 queries return results.', 'Relevant documents appear in top-10 results.', 'Individual query precision varies.', 'Average precision across 50 queries is above 80%.']
          }
          ]
        }
        ]
      },
      {
        id: '16.5',
        title: 'AI Chat Interface',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-16.5.1',
          story: 'As a user, I want an AI chat for requirement clarification so that ambiguities are resolved interactively',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Multi-turn conversation, session management, source citation',
          testCases: [
          {
            id: 'TC-16.5.1-1',
            title: 'Multi-turn conversation maintains context',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; AI chat is enabled; project has indexed documents.',
            steps: ['Open AI Chat panel.', 'Type: "What are the requirements for the checkout module?"', 'Wait for response.', 'Follow up with: "What about the payment validation rules?"', 'Follow up with: "Can you list the edge cases for the first requirement you mentioned?"'],
            expectedResults: ['Chat panel opens with a new session.', 'Message is sent.', 'AI responds with a list of checkout requirements, citing source documents.', 'AI responds with payment validation rules in the context of the checkout module (not a generic answer).', 'AI recalls the first requirement from step 3 and lists specific edge cases — demonstrating multi-turn context retention.']
          },
          {
            id: 'TC-16.5.1-2',
            title: 'Chat session management — create and resume sessions',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; AI chat is available.',
            steps: ['Open AI Chat; start a new session.', 'Send 3 messages.', 'Close the chat panel.', 'Reopen the chat panel.', 'Select the previous session from session history.'],
            expectedResults: ['New chat session is created with a session ID.', 'All 3 messages and responses are visible.', 'Chat panel closes.', 'Chat panel reopens; session list is shown.', 'Previous session loads with full conversation history intact (all 3 messages and responses).']
          },
          {
            id: 'TC-16.5.1-3',
            title: 'Verify source citations in AI responses',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; project has BRD documents indexed.',
            steps: ['Open AI Chat.', 'Ask: "What does the BRD say about user registration?"', 'Review the AI response for source citations.', 'Click on a citation link.'],
            expectedResults: ['Chat opens.', 'Message is sent.', 'Response includes inline citations like [Source: BRD_UserManagement.pdf, Page 5].', 'Clicking the citation opens the source document at the referenced page/section.']
          }
          ]
        },
        {
          id: 'US-16.5.2',
          story: 'As a user, I want RAG-powered context retrieval so that AI responses reference existing project data',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Vector search across requirements, TCs, defects, BRDs',
          testCases: [
          {
            id: 'TC-16.5.2-1',
            title: 'AI response references existing test cases and requirements',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; project has requirements (US-101, US-102), test cases (TC-201, TC-202), and defects (DEF-301) indexed.',
            steps: ['Open AI Chat.', 'Ask: "What test cases exist for the login module and are there any open defects?"', 'Review the response.'],
            expectedResults: ['Chat opens.', 'Message is sent.', 'AI response lists existing test cases (TC-201, TC-202) linked to the login module, mentions open defect DEF-301, and provides links to each entity.']
          },
          {
            id: 'TC-16.5.2-2',
            title: 'RAG retrieval with no matching project data',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'User is logged in; project is empty (no requirements, TCs, or defects).',
            steps: ['Open AI Chat.', 'Ask: "What are the login requirements?"'],
            expectedResults: ['Chat opens.', 'AI responds with: "No existing project data found for login requirements. Would you like me to help you create requirements for a login module?" — indicating no RAG context was available.']
          }
          ]
        }
        ]
      },
      {
        id: '16.6',
        title: 'Smart Model Routing',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-16.6.1',
          story: 'As a system, I want automatic model selection based on task complexity so that cost and quality are balanced',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'GPT-4o-mini for simple, Claude Opus for complex, GPT-4o for code/vision, Gemini Flash for bulk; 70-85% cost savings',
          testCases: [
          {
            id: 'TC-16.6.1-1',
            title: 'Simple task routes to cost-effective model',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Multiple AI providers are configured (GPT-4o-mini, Claude Opus, GPT-4o, Gemini Flash); smart routing is enabled.',
            steps: ['Trigger a simple AI task: "Summarize this user story in one sentence."', 'Check the execution log for which model was used.', 'Verify the cost logged for this task.'],
            expectedResults: ['Task completes successfully.', 'Execution log shows GPT-4o-mini (or Gemini Flash) was selected for the simple task.', 'Cost is minimal (< $0.01 per request).']
          },
          {
            id: 'TC-16.6.1-2',
            title: 'Complex task routes to premium model',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Multiple AI providers are configured; smart routing is enabled.',
            steps: ['Trigger a complex AI task: "Generate a comprehensive Epic-Feature-US hierarchy from this 50-page BRD with quality scoring."', 'Check the execution log for which model was used.'],
            expectedResults: ['Task completes with high-quality output.', 'Execution log shows Claude Opus (or equivalent premium model) was selected for the complex task.']
          },
          {
            id: 'TC-16.6.1-3',
            title: 'Routing fallback when preferred model is unavailable',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Smart routing is enabled; GPT-4o-mini is the preferred model for simple tasks but is currently unavailable.',
            steps: ['Trigger a simple AI task.', 'Observe routing behavior.', 'Check execution log.'],
            expectedResults: ['Task is submitted.', 'System detects GPT-4o-mini is unavailable and routes to the next available cost-effective model (Gemini Flash).', 'Execution log shows fallback routing with reason: "Primary model unavailable, routed to fallback."']
          }
          ]
        }
        ]
      }
    ]
  },
  {
    id: 17,
    title: 'Collaboration & Communication',
    description: '',
    module: 'M17: Collaboration & Communication',
    status: 'EXISTING',
    priority: 'P1',
    totalSP: 41,
    features: [
      {
        id: '17.1',
        title: 'Comments & Discussion Threads',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-17.1.1',
          story: 'As a user, I want to add comments on TCs, requirements, defects, and tasks so that collaboration happens in context',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Comment CRUD, @mentions, threading',
          testCases: [
          {
            id: 'TC-17.1.1-1',
            title: 'Add a comment with @mention on a test case',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; test case TC-501 exists; user "john.doe" exists in the project.',
            steps: ['Navigate to Test Case TC-501 detail page.', 'Scroll to the Comments section.', 'Click on the comment input field.', 'Type: "Reviewed the steps. @john.doe can you verify step 3?"', 'Click "Post Comment".'],
            expectedResults: ['TC-501 detail page loads.', 'Comments section is visible with existing comments (if any).', 'Comment input field is active with rich text formatting toolbar.', '@john.doe auto-completes from the user list; mention is highlighted in blue.', 'Comment is posted; appears at the top of the comment list with timestamp, user avatar, and formatted @mention link.'],
            testData: 'Test Case: `TC-501`; Mentioned User: `john.doe`'
          },
          {
            id: 'TC-17.1.1-2',
            title: 'Edit and delete a comment',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; user has previously posted a comment on a defect.',
            steps: ['Navigate to the defect with the existing comment.', 'Click the three-dot menu on the user\'s own comment.', 'Select "Edit".', 'Modify the comment text to: "Updated analysis — root cause confirmed."', 'Click "Save".', 'Click the three-dot menu again.', 'Select "Delete".', 'Confirm deletion.'],
            expectedResults: ['Defect detail page loads with comments.', 'Three-dot menu appears (only for the user\'s own comments).', 'Comment enters edit mode.', 'Text is modified.', 'Comment is updated; "(edited)" label appears next to timestamp.', 'Three-dot menu appears again.', 'Delete confirmation dialog appears.', 'Comment is removed from the list; success message shown.']
          },
          {
            id: 'TC-17.1.1-3',
            title: 'Threaded reply to an existing comment',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; a comment exists on a user story.',
            steps: ['Navigate to the user story with the existing comment.', 'Click "Reply" on the existing comment.', 'Type: "I agree with this assessment. Let me investigate further."', 'Click "Post Reply".', 'Verify the thread is collapsible.'],
            expectedResults: ['User story page loads with comments.', 'Reply input field appears nested under the parent comment.', 'Reply text is entered.', 'Reply is posted as a threaded response, indented under the parent comment.', 'Thread collapse/expand toggle works; collapsed view shows "1 reply" indicator.']
          },
          {
            id: 'TC-17.1.1-4',
            title: 'Cannot edit or delete another user\'s comment',
            type: 'Security',
            priority: 'P0',
            preconditions: 'User "alice" is logged in; a comment by "bob" exists on a test case.',
            steps: ['Navigate to the test case with Bob\'s comment.', 'Inspect Bob\'s comment for edit/delete options.', 'Attempt to call the edit API directly via browser dev tools with Bob\'s comment ID.'],
            expectedResults: ['Test case page loads with Bob\'s comment visible.', 'No three-dot menu (edit/delete) appears on Bob\'s comment for Alice.', 'API returns HTTP 403 Forbidden: "You do not have permission to modify this comment."']
          }
          ]
        },
        {
          id: 'US-17.1.2',
          story: 'As a user, I want comment notifications so that I\'m alerted when mentioned',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'In-app and email notifications',
          testCases: [
          {
            id: 'TC-17.1.2-1',
            title: 'Receive in-app notification when mentioned in a comment',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User "john.doe" is logged in; another user posts a comment mentioning @john.doe on TC-501.',
            steps: ['User "alice" posts a comment on TC-501: "@john.doe please review."', 'John checks his notification bell icon.', 'John clicks on the notification.'],
            expectedResults: ['Comment is posted successfully.', 'John\'s notification bell shows a red badge with count "1"; notification reads: "alice mentioned you in a comment on TC-501."', 'Clicking the notification navigates John to TC-501 with the comment scrolled into view and highlighted.']
          },
          {
            id: 'TC-17.1.2-2',
            title: 'Receive email notification when mentioned',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User "john.doe" has email notifications enabled; email service (Nodemailer) is configured.',
            steps: ['User "alice" mentions @john.doe in a comment on defect DEF-301.', 'Check john.doe\'s email inbox within 5 minutes.'],
            expectedResults: ['Comment is posted.', 'John receives an email with subject: "You were mentioned in a comment on DEF-301"; email body contains the comment text, a link to DEF-301, and commenter details.'],
            testData: 'Email: `john.doe@company.com`'
          }
          ]
        }
        ]
      },
      {
        id: '17.2',
        title: 'Notifications & Alerts',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-17.2.1',
          story: 'As a user, I want email notifications for key events so that I stay informed',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Configurable event triggers, email templates via Nodemailer',
          testCases: [
          {
            id: 'TC-17.2.1-1',
            title: 'Email notification sent on test execution completion',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User has email notifications enabled for "Execution Complete" event; Nodemailer is configured; a test suite execution is in progress.',
            steps: ['Complete a test suite execution (all TCs pass).', 'Check the user\'s email inbox.', 'Verify email content and formatting.'],
            expectedResults: ['Execution completes.', 'Email received within 2 minutes with subject: "Execution Complete — Suite: Smoke Tests — Status: Passed."', 'Email contains: execution summary (pass/fail counts), link to execution report, timestamp, and project name.']
          },
          {
            id: 'TC-17.2.1-2',
            title: 'No email sent when event notification is disabled',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'User has disabled email notifications for "Defect Created" event.',
            steps: ['Another user creates a defect assigned to the current user.', 'Wait 5 minutes.', 'Check the user\'s email inbox for defect notification.'],
            expectedResults: ['Defect is created and assigned.', 'Sufficient time passes.', 'No email notification for defect creation is received.']
          }
          ]
        },
        {
          id: 'US-17.2.2',
          story: 'As a user, I want in-app real-time notifications so that I see updates without email',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Socket.IO push notifications, notification bell',
          testCases: [
          {
            id: 'TC-17.2.2-1',
            title: 'Real-time notification appears without page refresh',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; Socket.IO connection is established; another user is about to assign a task.',
            steps: ['User is on the Dashboard page.', 'Another user assigns a task to the current user.', 'Observe the notification bell without refreshing the page.', 'Click the notification bell.'],
            expectedResults: ['Dashboard is displayed; Socket.IO connection is active.', 'Task assignment occurs.', 'Notification bell shows a red badge increment in real-time (within 2 seconds) without page refresh.', 'Notification dropdown shows: "You have been assigned task TASK-401" with timestamp.']
          },
          {
            id: 'TC-17.2.2-2',
            title: 'Notification bell count resets after viewing',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User has 5 unread notifications.',
            steps: ['Verify notification bell shows "5".', 'Click the notification bell to open the dropdown.', 'Click "Mark All as Read".', 'Close and reopen the notification dropdown.'],
            expectedResults: ['Badge shows "5".', 'Dropdown opens with 5 unread notifications highlighted.', 'All notifications are marked as read; badge disappears.', 'Dropdown shows all notifications without highlight; badge remains hidden.']
          },
          {
            id: 'TC-17.2.2-3',
            title: 'Notifications work after reconnecting from network interruption',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'User is logged in; Socket.IO connection is active.',
            steps: ['Simulate network disconnection (disable Wi-Fi for 10 seconds).', 'During disconnection, another user creates a defect assigned to the current user.', 'Re-enable network connection.', 'Wait for Socket.IO to reconnect.', 'Check the notification bell.'],
            expectedResults: ['Socket.IO connection drops; reconnection indicator may appear.', 'Defect is created (server-side).', 'Network reconnects.', 'Socket.IO reconnects automatically.', 'Missed notification appears in the bell — the defect assignment notification is delivered.']
          }
          ]
        },
        {
          id: 'US-17.2.3',
          story: 'As an admin, I want to configure notification templates so that messaging is branded',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Template management, variable substitution',
          testCases: [
          {
            id: 'TC-17.2.3-1',
            title: 'Create and customize a notification email template',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in as admin; notification template management page is accessible.',
            steps: ['Navigate to Admin > Notification Templates.', 'Select the "Execution Complete" template.', 'Modify the email subject to: "{{projectName}} — Test Execution {{status}} — {{suiteName}}".', 'Modify the body to include company logo and custom footer.', 'Click "Preview".', 'Click "Save".'],
            expectedResults: ['Template management page loads with list of event templates.', '"Execution Complete" template opens in editor with current content.', 'Subject field accepts variable placeholders.', 'Body editor (rich text) accepts logo image and custom footer text.', 'Preview renders the template with sample data substituted for variables.', 'Template is saved; success confirmation displayed.'],
            testData: 'Variables: `{{projectName}}`, `{{status}}`, `{{suiteName}}`'
          },
          {
            id: 'TC-17.2.3-2',
            title: 'Invalid variable in template shows error',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'User is logged in as admin; template editor is open.',
            steps: ['Edit a template subject to include: "{{invalidVariable}}".', 'Click "Preview".'],
            expectedResults: ['Variable is typed in the subject.', 'Preview shows a warning: "Unknown variable \'{{invalidVariable}}\'. Available variables: {{projectName}}, {{status}}, {{suiteName}}, {{executionDate}}." The invalid variable renders as blank or literal text in preview.']
          }
          ]
        },
        {
          id: 'US-17.2.4',
          story: 'As a user, I want to manage my notification preferences so that I control what I receive',
          priority: 'P2',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Per-event toggle, frequency settings',
          testCases: [
          {
            id: 'TC-17.2.4-1',
            title: 'Toggle individual event notifications on and off',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User is logged in; notification preferences page is accessible.',
            steps: ['Navigate to Profile > Notification Preferences.', 'Find "Defect Assigned" event.', 'Toggle off the "Email" channel.', 'Toggle off the "In-App" channel.', 'Click "Save Preferences".', 'Have another user assign a defect.', 'Check for notifications.'],
            expectedResults: ['Preferences page loads with event list and channel toggles.', '"Defect Assigned" row is found.', 'Email toggle turns off.', 'In-App toggle turns off.', 'Preferences saved; confirmation shown.', 'Defect is assigned.', 'No email and no in-app notification is received for defect assignment.']
          },
          {
            id: 'TC-17.2.4-2',
            title: 'Set notification frequency to digest mode',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User is logged in; notification preferences page is accessible.',
            steps: ['Navigate to Profile > Notification Preferences.', 'Change email frequency from "Immediate" to "Daily Digest".', 'Save preferences.', 'Trigger 5 events over the next hour.', 'Check email at the next digest send time.'],
            expectedResults: ['Preferences page loads.', 'Frequency dropdown changes to "Daily Digest."', 'Preferences saved.', 'No individual emails are sent for the 5 events.', 'A single digest email is received containing all 5 event summaries.']
          }
          ]
        }
        ]
      },
      {
        id: '17.3',
        title: 'Attachments & File Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-17.3.1',
          story: 'As a user, I want to attach files to any entity so that documentation is co-located',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Upload files to TCs, defects, US, execution results',
          testCases: [
          {
            id: 'TC-17.3.1-1',
            title: 'Attach a file to a test case',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; test case TC-601 exists.',
            steps: ['Navigate to Test Case TC-601 detail page.', 'Click "Attachments" tab.', 'Click "Upload File".', 'Select a PNG screenshot file (2 MB).', 'Wait for upload to complete.', 'Verify the file appears in the attachment list.'],
            expectedResults: ['TC-601 detail page loads.', 'Attachments tab shows existing attachments (or empty state).', 'File picker opens.', 'File is selected.', 'Upload progress bar completes; success message shown.', 'File appears in attachment list with filename, size (2 MB), upload date, and uploader name.'],
            testData: 'File: `login_error_screenshot.png` (2 MB)'
          },
          {
            id: 'TC-17.3.1-2',
            title: 'Reject file exceeding maximum size limit',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'User is logged in; maximum file size is configured to 25 MB.',
            steps: ['Navigate to any entity detail page.', 'Click "Upload File".', 'Select a file that is 30 MB.'],
            expectedResults: ['Entity page loads.', 'File picker opens.', 'Error message: "File size exceeds the maximum limit of 25 MB. Please select a smaller file." File is not uploaded.'],
            testData: 'File: `large_video.mp4` (30 MB)'
          },
          {
            id: 'TC-17.3.1-3',
            title: 'Attach files to execution results',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; a completed execution result exists.',
            steps: ['Navigate to Execution Results for a completed run.', 'Click on a specific test case result.', 'Click "Add Evidence" or "Attach File".', 'Upload a PDF file.', 'Verify attachment in execution report.'],
            expectedResults: ['Execution results page loads.', 'TC result detail opens.', 'Attachment option is available.', 'PDF uploads successfully.', 'PDF appears as evidence in the execution report and is downloadable.']
          }
          ]
        },
        {
          id: 'US-17.3.2',
          story: 'As a user, I want file preview (PDF, images) so that I can view without downloading',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'In-app file preview, image gallery',
          testCases: [
          {
            id: 'TC-17.3.2-1',
            title: 'Preview a PDF attachment in-app',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User is logged in; a PDF file is attached to a defect.',
            steps: ['Navigate to the defect with the PDF attachment.', 'Click the PDF filename in the attachment list.', 'Verify in-app PDF preview opens.', 'Navigate pages within the preview.', 'Close the preview.'],
            expectedResults: ['Defect page loads with attachments.', 'PDF preview modal/panel opens.', 'PDF renders within the browser; no download triggered.', 'Page navigation (next/prev) works; page count is shown.', 'Preview closes; user returns to the defect page.']
          },
          {
            id: 'TC-17.3.2-2',
            title: 'Preview multiple images in gallery mode',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User is logged in; 3 PNG images are attached to a test case.',
            steps: ['Navigate to the test case with image attachments.', 'Click the first image thumbnail.', 'Navigate to the next image using gallery arrows.', 'Navigate to the third image.'],
            expectedResults: ['Test case page loads; image thumbnails are visible.', 'Image opens in a lightbox/gallery viewer at full size.', 'Right arrow navigates to the second image.', 'Right arrow navigates to the third image; image counter shows "3/3".']
          }
          ]
        },
        {
          id: 'US-17.3.3',
          story: 'As a user, I want file versioning so that attachment updates are tracked',
          priority: 'P2',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Version history, download specific version',
          testCases: [
          {
            id: 'TC-17.3.3-1',
            title: 'Upload a new version of an existing attachment',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User is logged in; a file "test_plan.docx" (v1) is attached to a user story.',
            steps: ['Navigate to the user story with the attachment.', 'Click the "Update" or "Upload New Version" button next to "test_plan.docx".', 'Upload a revised version of "test_plan.docx".', 'Verify version history.'],
            expectedResults: ['User story page loads with attachment list.', 'Upload dialog opens for the specific file.', 'New version uploads; attachment shows "v2" indicator.', 'Version history shows: v1 (original upload date, original uploader) and v2 (current date, current user).']
          },
          {
            id: 'TC-17.3.3-2',
            title: 'Download a specific previous version',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'A file has 3 versions (v1, v2, v3) attached to a requirement.',
            steps: ['Navigate to the requirement with the versioned file.', 'Click on the file to view version history.', 'Select version "v1" and click "Download".', 'Verify the downloaded file is v1.'],
            expectedResults: ['Requirement page loads.', 'Version history panel opens showing v1, v2, v3 with dates and uploaders.', 'v1 file download starts.', 'Downloaded file matches the original v1 content (verified by file size or checksum).']
          }
          ]
        }
        ]
      },
      {
        id: '17.4',
        title: 'Review & Approval Workflows',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-17.4.1',
          story: 'As an admin, I want to configure multi-level approval workflows so that governance is enforced',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Approval chain configuration, multiple approvers',
          testCases: [
          {
            id: 'TC-17.4.1-1',
            title: 'Configure a two-level approval workflow',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in as admin; project exists; users with roles "Lead" and "Manager" exist.',
            steps: ['Navigate to Admin > Workflow Configuration.', 'Click "Create Approval Workflow".', 'Name the workflow "Test Case Approval".', 'Set entity type to "Test Case".', 'Add Level 1 approver: role "Lead".', 'Add Level 2 approver: role "Manager".', 'Click "Save Workflow".'],
            expectedResults: ['Workflow Configuration page loads.', 'Creation dialog opens.', 'Name is entered.', 'Entity type "Test Case" is selected.', 'Level 1 is configured with Lead role.', 'Level 2 is configured with Manager role.', 'Workflow is saved; appears in the workflow list with two approval levels.'],
            testData: 'Workflow Name: `Test Case Approval`; Levels: `Lead -> Manager`'
          },
          {
            id: 'TC-17.4.1-2',
            title: 'Attempt to create a workflow with no approvers',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'User is logged in as admin; workflow creation dialog is open.',
            steps: ['Enter workflow name "Empty Workflow".', 'Set entity type to "Requirement".', 'Do not add any approval levels.', 'Click "Save Workflow".'],
            expectedResults: ['Name is entered.', 'Entity type is selected.', 'No levels added.', 'Validation error: "At least one approval level is required." Workflow is not saved.']
          }
          ]
        },
        {
          id: 'US-17.4.2',
          story: 'As a user, I want to submit items for review so that approval process starts',
          priority: 'P1',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Submit for review action, reviewer notification',
          testCases: [
          {
            id: 'TC-17.4.2-1',
            title: 'Submit a test case for review',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; test case TC-701 is in "Draft" status; approval workflow is configured for test cases.',
            steps: ['Navigate to TC-701 detail page.', 'Click "Submit for Review" button.', 'Confirm the submission.', 'Verify TC status changes.', 'Verify reviewer is notified.'],
            expectedResults: ['TC-701 detail page loads with "Draft" status.', 'Confirmation dialog appears: "Submit TC-701 for review?"', 'User confirms.', 'TC status changes to "Pending Review"; Submit button is replaced with "Pending Approval" indicator.', 'Level 1 approver (Lead) receives in-app and email notification: "TC-701 has been submitted for your review."']
          },
          {
            id: 'TC-17.4.2-2',
            title: 'Cannot submit an already-submitted item for review again',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'TC-701 is already in "Pending Review" status.',
            steps: ['Navigate to TC-701 detail page.', 'Look for the "Submit for Review" button.'],
            expectedResults: ['TC-701 detail page loads with "Pending Review" status.', '"Submit for Review" button is not present; only "Pending Approval" status indicator is shown.']
          }
          ]
        },
        {
          id: 'US-17.4.3',
          story: 'As a reviewer, I want to approve/reject with comments so that feedback is provided',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Approve/reject buttons, comment field, feedback notification',
          testCases: [
          {
            id: 'TC-17.4.3-1',
            title: 'Approve an item with a comment',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in as a "Lead" (Level 1 approver); TC-701 is in "Pending Review" status.',
            steps: ['Navigate to TC-701 detail page (or click notification link).', 'Review the test case content.', 'Click "Approve".', 'Enter approval comment: "Looks good. Well-structured test steps."', 'Confirm approval.'],
            expectedResults: ['TC-701 detail page loads with review panel visible.', 'Test case content is displayed.', 'Approval dialog opens.', 'Comment is entered.', 'Level 1 approval is recorded; if Level 2 exists, status changes to "Pending Level 2 Approval" and Level 2 approver (Manager) is notified. Submitter receives notification of Level 1 approval.']
          },
          {
            id: 'TC-17.4.3-2',
            title: 'Reject an item with feedback',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in as approver; TC-702 is in "Pending Review" status.',
            steps: ['Navigate to TC-702 detail page.', 'Click "Reject".', 'Enter rejection comment: "Step 3 is vague. Please add specific expected values."', 'Confirm rejection.'],
            expectedResults: ['TC-702 detail page loads.', 'Rejection dialog opens.', 'Comment is entered.', 'TC-702 status changes to "Rejected"; submitter receives notification with the rejection comment.']
          },
          {
            id: 'TC-17.4.3-3',
            title: 'Reject without providing a comment',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'User is logged in as approver; an item is pending review.',
            steps: ['Navigate to the pending item.', 'Click "Reject".', 'Leave the comment field empty.', 'Click "Confirm Rejection".'],
            expectedResults: ['Item detail page loads.', 'Rejection dialog opens.', 'Comment field is empty.', 'Validation error: "A comment is required when rejecting an item." Rejection is not processed.']
          }
          ]
        },
        {
          id: 'US-17.4.4',
          story: 'As a user, I want approval status tracking so that I know where items are in the process',
          priority: 'P2',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Pending/Approved/Rejected status, approval chain progress',
          testCases: [
          {
            id: 'TC-17.4.4-1',
            title: 'View approval chain progress for a submitted item',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User is logged in; TC-703 is submitted for review; Level 1 (Lead) has approved; Level 2 (Manager) approval is pending.',
            steps: ['Navigate to TC-703 detail page.', 'Click "Approval Status" or view the approval progress section.', 'Verify the approval chain visualization.'],
            expectedResults: ['TC-703 detail page loads.', 'Approval progress section is visible.', 'Approval chain shows: Level 1 (Lead) — Approved (green checkmark, approver name, date, comment); Level 2 (Manager) — Pending (yellow clock icon, assigned approver name).']
          },
          {
            id: 'TC-17.4.4-2',
            title: 'Filter items by approval status in list view',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User is logged in; multiple test cases exist with various approval statuses.',
            steps: ['Navigate to Test Cases list view.', 'Apply filter: Approval Status = "Pending Review".', 'Verify filtered results.', 'Change filter to "Rejected".', 'Verify filtered results.'],
            expectedResults: ['Test cases list loads.', 'Filter is applied.', 'Only test cases with "Pending Review" status are displayed.', 'Filter changes.', 'Only test cases with "Rejected" status are displayed.']
          }
          ]
        }
        ]
      }
    ]
  },
  {
    id: 18,
    title: 'Marketplace & Extensions',
    description: '',
    module: 'M18: Marketplace & Extensions',
    status: 'EXISTING',
    priority: 'P2',
    totalSP: 24,
    features: [
      {
        id: '18.1',
        title: 'Marketplace',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-18.1.1',
          story: 'As a user, I want to browse cloud infrastructure options so that I can select execution environments',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Cloud provider listing (VM, K8s, ACI, On-Premise), feature comparison',
          testCases: [
          {
            id: 'TC-18.1.1-1',
            title: 'Browse and compare cloud infrastructure options',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; Marketplace page is accessible.',
            steps: ['Navigate to Marketplace > Cloud Infrastructure.', 'View the list of available cloud providers.', 'Click "Compare" to compare VM vs K8s vs ACI options.', 'Review the feature comparison table.'],
            expectedResults: ['Cloud Infrastructure page loads.', 'Available options are listed: VM, Kubernetes (K8s), Azure Container Instances (ACI), On-Premise; each with a description, icon, and pricing tier.', 'Comparison view opens as a side-by-side table.', 'Table shows features such as: scalability, cost per hour, auto-scaling support, max parallel executions, setup complexity.']
          },
          {
            id: 'TC-18.1.1-2',
            title: 'Filter cloud providers by capability',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User is logged in; Marketplace is accessible.',
            steps: ['Navigate to Marketplace > Cloud Infrastructure.', 'Apply filter: "Auto-scaling = Yes".', 'Review filtered results.'],
            expectedResults: ['Page loads with all providers.', 'Filter is applied.', 'Only providers supporting auto-scaling are shown (K8s, ACI); VM and On-Premise are filtered out.']
          },
          {
            id: 'TC-18.1.1-3',
            title: 'Access marketplace with no subscription',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'User is logged in; organization has no active cloud subscriptions.',
            steps: ['Navigate to Marketplace > Cloud Infrastructure.', 'Click on a cloud provider (e.g., Kubernetes).', 'Attempt to use "Launch Environment".'],
            expectedResults: ['Page loads with all providers listed.', 'Provider detail page opens with features and pricing.', '"Launch Environment" button shows a prompt: "Subscribe to this service to launch environments." A "Subscribe" button is provided.']
          }
          ]
        },
        {
          id: 'US-18.1.2',
          story: 'As a user, I want to subscribe to device cloud services so that cloud testing is enabled',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'BrowserStack/SauceLabs/LambdaTest subscription, Teams/Slack activation',
          testCases: [
          {
            id: 'TC-18.1.2-1',
            title: 'Subscribe to BrowserStack cloud testing service',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in as admin or project manager; BrowserStack listing exists in Marketplace.',
            steps: ['Navigate to Marketplace > Device Cloud.', 'Select "BrowserStack" from the listed services.', 'Click "Subscribe".', 'Enter BrowserStack API credentials (username and access key).', 'Click "Activate".', 'Verify activation status.'],
            expectedResults: ['Device Cloud page loads with available services.', 'BrowserStack detail page opens with features and integration details.', 'Subscription/activation dialog opens.', 'Credentials fields accept the values.', 'Activation is processed; connection test runs against BrowserStack API.', 'Status changes to "Active"; BrowserStack is now available as an execution environment.'],
            testData: 'Username: `testuser1`; Access Key: `abc123AccessKey`'
          },
          {
            id: 'TC-18.1.2-2',
            title: 'Subscribe with invalid credentials',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'User is logged in; BrowserStack subscription dialog is open.',
            steps: ['Enter invalid BrowserStack credentials.', 'Click "Activate".'],
            expectedResults: ['Credentials are entered.', 'Connection test fails; error message: "Authentication failed. Please verify your BrowserStack credentials." Service is not activated.'],
            testData: 'Username: `invalid_user`; Access Key: `wrong_key_123`'
          },
          {
            id: 'TC-18.1.2-3',
            title: 'Activate Slack integration from Marketplace',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User is logged in as admin; Slack integration listing exists.',
            steps: ['Navigate to Marketplace > Integrations.', 'Select "Slack".', 'Click "Activate".', 'Complete OAuth flow for Slack workspace.', 'Select a default notification channel.', 'Click "Save".'],
            expectedResults: ['Integrations page loads.', 'Slack detail page opens.', 'OAuth redirect to Slack authorization page.', 'Slack workspace authorization is completed; redirect back to SimplifyQA.', 'Channel dropdown shows available Slack channels.', 'Slack integration is activated; status shows "Connected to #channel-name."']
          }
          ]
        }
        ]
      },
      {
        id: '18.2',
        title: 'Custom JAR Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-18.2.1',
          story: 'As a user, I want to upload custom JAR files so that I can extend execution capabilities',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'JAR upload, validation, versioning',
          testCases: [
          {
            id: 'TC-18.2.1-1',
            title: 'Upload a valid custom JAR file',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; Custom JAR management page is accessible; a valid JAR file is available.',
            steps: ['Navigate to Marketplace > Custom JARs.', 'Click "Upload JAR".', 'Select a valid JAR file (e.g., `custom-actions-1.0.jar`).', 'Enter description: "Custom database validation actions."', 'Click "Upload".', 'Wait for validation to complete.'],
            expectedResults: ['Custom JARs page loads with existing JARs (if any).', 'Upload dialog opens.', 'JAR file is selected; filename is displayed.', 'Description is entered.', 'Upload starts; progress bar shown.', 'JAR is validated (class structure, dependencies checked); status shows "Valid"; JAR appears in the list as v1.0.'],
            testData: 'File: `custom-actions-1.0.jar` (5 MB)'
          },
          {
            id: 'TC-18.2.1-2',
            title: 'Reject upload of invalid/corrupt JAR file',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'User is logged in; Custom JAR page is accessible.',
            steps: ['Navigate to Marketplace > Custom JARs.', 'Click "Upload JAR".', 'Select a corrupt/renamed `.txt` file as `.jar`.', 'Click "Upload".'],
            expectedResults: ['Page loads.', 'Upload dialog opens.', 'File is selected.', 'Validation fails; error message: "Invalid JAR file. The file could not be validated as a valid Java archive." File is not stored.'],
            testData: 'File: `fake-jar.jar` (renamed text file)'
          },
          {
            id: 'TC-18.2.1-3',
            title: 'Upload new version of existing JAR',
            type: 'Positive',
            priority: 'P1',
            preconditions: '`custom-actions-1.0.jar` (v1.0) is already uploaded.',
            steps: ['Navigate to Marketplace > Custom JARs.', 'Find `custom-actions` in the list.', 'Click "Upload New Version".', 'Select `custom-actions-2.0.jar`.', 'Click "Upload".', 'Verify version history.'],
            expectedResults: ['Page loads with existing JARs.', 'JAR entry found.', 'Upload dialog opens with pre-filled metadata.', 'New JAR is selected.', 'Upload and validation complete; new version v2.0 appears.', 'Version history shows v1.0 and v2.0 with upload dates.']
          }
          ]
        },
        {
          id: 'US-18.2.2',
          story: 'As a user, I want custom actions via JARs so that domain-specific operations are supported',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'JAR-based custom action registration',
          testCases: [
          {
            id: 'TC-18.2.2-1',
            title: 'Register custom actions from uploaded JAR',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A valid JAR with annotated custom actions is uploaded; JAR contains actions: `validateDBRecord`, `generateTestReport`.',
            steps: ['Navigate to Marketplace > Custom JARs.', 'Click on the uploaded JAR entry.', 'Click "Register Actions".', 'Review discovered actions.', 'Select actions to register and click "Register".', 'Navigate to Test Case editor and verify custom actions are available.'],
            expectedResults: ['Custom JARs page loads.', 'JAR detail page opens.', 'System scans JAR for annotated action methods.', 'Discovered actions are listed: `validateDBRecord` (name, description, parameters) and `generateTestReport`.', 'Selected actions are registered; success message shown.', 'In the test case step editor, custom actions `validateDBRecord` and `generateTestReport` appear in the action dropdown under "Custom Actions" category.']
          },
          {
            id: 'TC-18.2.2-2',
            title: 'Attempt to register actions from JAR with no annotated methods',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'An uploaded JAR has no @Sync or @SyncAction annotated methods.',
            steps: ['Navigate to the JAR detail page.', 'Click "Register Actions".'],
            expectedResults: ['JAR detail page loads.', 'Message displayed: "No registerable actions found in this JAR. Ensure action methods are annotated with @SyncAction." No actions are registered.']
          }
          ]
        }
        ]
      },
      {
        id: '18.3',
        title: 'Agent Downloads',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-18.3.1',
          story: 'As a user, I want to download agents for my OS so that I can set up local execution',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'OS-specific installers (Windows/Mac/Linux), version management',
          testCases: [
          {
            id: 'TC-18.3.1-1',
            title: 'Download agent installer for Windows',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; Agent Downloads page is accessible.',
            steps: ['Navigate to Marketplace > Agent Downloads.', 'The system detects the user\'s OS (or user selects "Windows").', 'Click "Download" for the latest Windows agent.', 'Verify download starts and file details.'],
            expectedResults: ['Agent Downloads page loads with OS options.', 'Windows is highlighted/pre-selected based on the user\'s browser OS.', 'Download initiates.', 'File downloads as `SimplifyQA-Agent-Setup-x.x.x.exe`; file size is reasonable (50–200 MB); download completes without errors.'],
            testData: 'OS: Windows; Latest version: `3.2.1`'
          },
          {
            id: 'TC-18.3.1-2',
            title: 'Download agent for macOS',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; accessing from a macOS device.',
            steps: ['Navigate to Marketplace > Agent Downloads.', 'Select "macOS" tab.', 'Click "Download" for the latest version.', 'Verify download file format.'],
            expectedResults: ['Page loads.', 'macOS section is shown.', 'Download starts.', 'File downloads as `SimplifyQA-Agent-x.x.x.dmg` (macOS) or `.pkg`; checksum is provided for verification.']
          },
          {
            id: 'TC-18.3.1-3',
            title: 'Download agent for Linux',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in.',
            steps: ['Navigate to Marketplace > Agent Downloads.', 'Select "Linux" tab.', 'Click "Download".'],
            expectedResults: ['Page loads.', 'Linux section shows available formats (.deb, .rpm, .tar.gz).', 'Download initiates for the selected format.']
          }
          ]
        },
        {
          id: 'US-18.3.2',
          story: 'As a user, I want to view agent version history so that I can upgrade/rollback',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Version listing, release notes',
          testCases: [
          {
            id: 'TC-18.3.2-1',
            title: 'View agent version history with release notes',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User is logged in; multiple agent versions exist (3.0.0, 3.1.0, 3.2.1).',
            steps: ['Navigate to Marketplace > Agent Downloads.', 'Click "Version History" or "All Versions".', 'Review the version list.', 'Click on version 3.1.0 to view release notes.'],
            expectedResults: ['Agent Downloads page loads.', 'Version history page/panel opens.', 'All versions are listed in reverse chronological order: 3.2.1 (Latest), 3.1.0, 3.0.0; each with release date and download link.', 'Release notes for v3.1.0 are displayed: changelog, bug fixes, new features, known issues.']
          },
          {
            id: 'TC-18.3.2-2',
            title: 'Download a previous version for rollback',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User is logged in; version history is accessible; current installed version is 3.2.1.',
            steps: ['Navigate to version history.', 'Find version 3.0.0.', 'Click "Download" for version 3.0.0.'],
            expectedResults: ['Version history loads.', 'v3.0.0 is found in the list.', 'Download starts for v3.0.0 installer; filename includes version number: `SimplifyQA-Agent-Setup-3.0.0.exe`.']
          }
          ]
        }
        ]
      }
    ]
  },
  {
    id: 19,
    title: 'Import & Export',
    description: '',
    module: 'M19: Import & Export',
    status: 'EXISTING',
    priority: 'P1',
    totalSP: 28,
    features: [
      {
        id: '19.1',
        title: 'Excel Import/Export',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-19.1.1',
          story: 'As a user, I want to import test cases, user stories, test data, users, and modules from Excel so that bulk operations are efficient',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Excel template per entity via ExcelJS, validation, preview, error reporting',
          testCases: [
          {
            id: 'TC-19.1.1-1',
            title: 'Import test cases from a valid Excel file',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; project exists; a properly formatted Excel file with 50 test cases is available using the SimplifyQA template.',
            steps: ['Navigate to Import > Test Cases.', 'Download the test case import template.', 'Verify template has correct columns.', 'Upload the filled Excel file with 50 test cases.', 'Review the import preview.', 'Click "Import".', 'Verify imported test cases.'],
            expectedResults: ['Import page loads with entity type selection.', 'Template downloads as `.xlsx` file.', 'Template contains columns: TC ID, Title, Description, Module, Priority, Steps, Expected Results, Preconditions, Test Data, Tags.', 'File uploads; validation starts.', 'Preview shows 50 rows with green indicators (all valid); column mapping is displayed.', 'Import processes; progress bar shows completion.', 'All 50 test cases appear in the Test Case list with correct data in all fields.'],
            testData: 'File: `test_cases_import.xlsx` (50 rows)'
          },
          {
            id: 'TC-19.1.1-2',
            title: 'Import user stories from Excel',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; user story Excel template is filled with 20 user stories.',
            steps: ['Navigate to Import > User Stories.', 'Upload the filled Excel file.', 'Review preview.', 'Click "Import".', 'Verify imported user stories.'],
            expectedResults: ['Import page loads.', 'File uploads and validates.', 'Preview shows 20 rows; all valid.', 'Import completes.', '20 user stories appear in the US list with title, description, acceptance criteria, priority, and story points.']
          },
          {
            id: 'TC-19.1.1-3',
            title: 'Import with mixed valid and invalid rows',
            type: 'Edge Case',
            priority: 'P0',
            preconditions: 'Excel file has 30 rows: 25 valid, 5 with errors (missing required fields, invalid values).',
            steps: ['Navigate to Import > Test Cases.', 'Upload the Excel file.', 'Review the import preview.', 'Note error indicators.', 'Click "Import" (with option to skip errors).'],
            expectedResults: ['Import page loads.', 'File uploads and validation runs.', 'Preview shows 25 green rows and 5 red rows.', 'Red rows show specific errors: "Row 7: Title is required", "Row 15: Invalid priority value \'P5\'", etc.', '25 valid test cases are imported; 5 invalid rows are skipped; an error summary report is available for download.']
          },
          {
            id: 'TC-19.1.1-4',
            title: 'Upload non-Excel file format',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'User is logged in.',
            steps: ['Navigate to Import > Test Cases.', 'Upload a `.csv` file instead of `.xlsx`.'],
            expectedResults: ['Import page loads.', 'Error message: "Invalid file format. Please upload an Excel file (.xlsx)." File is not processed.'],
            testData: 'File: `test_cases.csv`'
          }
          ]
        },
        {
          id: 'US-19.1.2',
          story: 'As a user, I want to export all entity types to Excel so that data is available offline',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Formatted Excel export with all fields',
          testCases: [
          {
            id: 'TC-19.1.2-1',
            title: 'Export test cases to Excel',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; project has 100+ test cases.',
            steps: ['Navigate to Test Cases list view.', 'Select "Export to Excel" from the actions menu.', 'Choose "All Test Cases" (or apply filters first).', 'Click "Export".', 'Open the downloaded Excel file.'],
            expectedResults: ['Test cases list loads.', 'Export option is available.', 'Scope is selected.', 'Export begins; download starts.', 'Excel file contains all test cases with columns: TC ID, Title, Description, Module, Priority, Steps, Expected Results, Preconditions, Test Data, Tags, Status, Created Date, Created By. Formatting is clean with headers, borders, and auto-width columns.']
          },
          {
            id: 'TC-19.1.2-2',
            title: 'Export filtered test cases',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; test cases exist with various modules and priorities.',
            steps: ['Navigate to Test Cases list.', 'Apply filter: Module = "Login" AND Priority = "P0".', 'Click "Export to Excel".', 'Open the downloaded file.'],
            expectedResults: ['List loads.', 'Filter applied; list shows only Login P0 test cases.', 'Export generates.', 'Excel file contains only the filtered test cases (Login module, P0 priority).']
          },
          {
            id: 'TC-19.1.2-3',
            title: 'Export with no data',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'User is logged in; project has no test cases.',
            steps: ['Navigate to Test Cases list (empty).', 'Click "Export to Excel".'],
            expectedResults: ['Empty list displayed.', 'Message: "No data to export. Add test cases before exporting." OR an Excel file with only headers is downloaded.']
          }
          ]
        },
        {
          id: 'US-19.1.3',
          story: 'As a user, I want import validation with error reporting so that bad data is caught before import',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Pre-import validation, row-level errors, downloadable error report',
          testCases: [
          {
            id: 'TC-19.1.3-1',
            title: 'Pre-import validation catches all errors before import',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; Excel file has deliberate errors: missing titles (rows 3, 7), duplicate TC IDs (rows 10, 15), invalid module reference (row 20).',
            steps: ['Navigate to Import > Test Cases.', 'Upload the Excel file with errors.', 'Wait for validation to complete.', 'Review validation results.', 'Do NOT click Import yet.'],
            expectedResults: ['Import page loads.', 'File uploads.', 'Validation completes; no data is imported yet.', 'Validation report shows: Row 3 — "Title is required"; Row 7 — "Title is required"; Row 10 — "Duplicate TC ID \'TC-100\'"; Row 15 — "Duplicate TC ID \'TC-100\'"; Row 20 — "Module \'InvalidModule\' does not exist." Total: 5 errors.', 'Import button is disabled (or shows warning) until errors are resolved.']
          },
          {
            id: 'TC-19.1.3-2',
            title: 'Download error report as Excel',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Validation has completed with errors (from TC-19.1.3-1).',
            steps: ['On the validation results page, click "Download Error Report".', 'Open the downloaded error report.'],
            expectedResults: ['Error report downloads as `.xlsx` file.', 'Report contains columns: Row Number, Field, Error Description, Original Value. All 5 errors are listed with actionable descriptions.']
          },
          {
            id: 'TC-19.1.3-3',
            title: 'Validation passes for a perfectly formatted file',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A perfectly formatted Excel file with 20 valid rows is available.',
            steps: ['Upload the valid Excel file.', 'Wait for validation.', 'Review validation results.'],
            expectedResults: ['File uploads.', 'Validation completes.', 'All 20 rows show green checkmarks; message: "Validation passed. 20 rows ready to import." Import button is enabled.']
          }
          ]
        }
        ]
      },
      {
        id: '19.2',
        title: 'Import Templates',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-19.2.1',
          story: 'As a user, I want to create and save import templates so that repeated imports are streamlined',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Template CRUD, column mapping, reuse',
          testCases: [
          {
            id: 'TC-19.2.1-1',
            title: 'Create and save a custom import template',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; import page is accessible.',
            steps: ['Navigate to Import > Templates.', 'Click "Create Template".', 'Name the template: "QA Team TC Import".', 'Set entity type: "Test Case".', 'Define column mapping: Column A -> TC Title, Column B -> Description, Column C -> Module, Column D -> Priority.', 'Click "Save Template".', 'Verify the template appears in the list.'],
            expectedResults: ['Templates page loads.', 'Template creation dialog opens.', 'Name is entered.', 'Entity type is selected.', 'Column mapping interface allows drag-and-drop or dropdown mapping for each column.', 'Template is saved; success message shown.', '"QA Team TC Import" appears in the template list with entity type and column count.'],
            testData: 'Template Name: `QA Team TC Import`'
          },
          {
            id: 'TC-19.2.1-2',
            title: 'Reuse saved template for import',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Template "QA Team TC Import" exists; a new Excel file formatted per the template is available.',
            steps: ['Navigate to Import > Test Cases.', 'Select template: "QA Team TC Import".', 'Upload Excel file.', 'Verify column mapping is auto-applied.', 'Review preview and import.'],
            expectedResults: ['Import page loads.', 'Template is selected; column mapping is pre-configured.', 'File uploads.', 'Columns are automatically mapped per the saved template; no manual mapping needed.', 'Preview shows correctly mapped data; import proceeds successfully.']
          },
          {
            id: 'TC-19.2.1-3',
            title: 'Delete an import template',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'At least one import template exists.',
            steps: ['Navigate to Import > Templates.', 'Click the delete icon on an existing template.', 'Confirm deletion.', 'Verify template is removed.'],
            expectedResults: ['Templates page loads.', 'Deletion confirmation dialog appears.', 'User confirms.', 'Template is removed from the list; it no longer appears in the template dropdown during import.']
          }
          ]
        },
        {
          id: 'US-19.2.2',
          story: 'As a user, I want custom field mapping in templates so that data maps to custom fields',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Custom field to column mapping',
          testCases: [
          {
            id: 'TC-19.2.2-1',
            title: 'Map Excel columns to custom fields',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; project has custom fields defined (e.g., "Environment", "Automation Status"); template creation dialog is open.',
            steps: ['Create a new import template.', 'In the column mapping section, view available target fields.', 'Map Column E to custom field "Environment".', 'Map Column F to custom field "Automation Status".', 'Save the template.', 'Import an Excel file using this template with data in columns E and F.', 'Verify custom field values on imported items.'],
            expectedResults: ['Template creation opens.', 'Available fields include standard fields AND custom fields: "Environment", "Automation Status".', 'Column E mapped to "Environment".', 'Column F mapped to "Automation Status".', 'Template saved.', 'Import processes; columns E and F values are extracted.', 'Imported test cases have correct values in "Environment" and "Automation Status" custom fields.'],
            testData: 'Column E values: `QA`, `Staging`, `Production`; Column F values: `Manual`, `Automated`, `Planned`'
          },
          {
            id: 'TC-19.2.2-2',
            title: 'Map to a custom field that doesn\'t exist',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Template is being created; a custom field "ObsoleteField" was deleted after the template was last used.',
            steps: ['Open the template that references "ObsoleteField".', 'Attempt to import using this template.'],
            expectedResults: ['Template opens.', 'Warning message: "Mapped field \'ObsoleteField\' no longer exists. Please update the column mapping." Import is blocked until the mapping is corrected.']
          }
          ]
        }
        ]
      },
      {
        id: '19.3',
        title: 'RTM & Test Export',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-19.3.1',
          story: 'As a user, I want RTM and test exports in multiple formats (xlsx/csv/pdf/docx) so that compliance requirements are met',
          priority: 'P1',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'V3 API export endpoints, format selection',
          testCases: [
          {
            id: 'TC-19.3.1-1',
            title: 'Export RTM in PDF format',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; requirements and test cases are linked (traceability exists).',
            steps: ['Navigate to Reports > RTM (Requirements Traceability Matrix).', 'Select export format: "PDF".', 'Click "Export".', 'Open the downloaded PDF.'],
            expectedResults: ['RTM page loads with the traceability matrix.', 'PDF format is selected from the dropdown.', 'Export generates.', 'PDF contains: traceability matrix with requirement IDs, linked test case IDs, execution status, coverage percentage; formatted with headers, table borders, and page numbers.']
          },
          {
            id: 'TC-19.3.1-2',
            title: 'Export test data in CSV format',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in; test execution data exists.',
            steps: ['Navigate to Reports > Test Execution Summary.', 'Select export format: "CSV".', 'Click "Export".', 'Open the downloaded CSV file.'],
            expectedResults: ['Summary page loads.', 'CSV format selected.', 'Export completes.', 'CSV file contains comma-separated values with headers matching the report columns; file opens correctly in Excel/Google Sheets.']
          },
          {
            id: 'TC-19.3.1-3',
            title: 'Export RTM in DOCX format',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User is logged in; RTM data exists.',
            steps: ['Navigate to Reports > RTM.', 'Select export format: "DOCX".', 'Click "Export".', 'Open the downloaded DOCX file.'],
            expectedResults: ['RTM page loads.', 'DOCX format selected.', 'Export generates.', 'DOCX file contains formatted RTM table with styles, headers, and project metadata in the document header.']
          },
          {
            id: 'TC-19.3.1-4',
            title: 'Export via V3 API endpoint',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User has a valid API token; V3 API is accessible.',
            steps: ['Send GET request to `/api/v3/export/rtm?format=xlsx&projectId=123`.', 'Check response headers.', 'Save response body as a file.'],
            expectedResults: ['API returns HTTP 200.', 'Content-Type header is `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`; Content-Disposition includes filename.', 'Saved file is a valid Excel file with RTM data.'],
            testData: 'API Token: `Bearer eyJhbGci...`; Project ID: `123`'
          }
          ]
        }
        ]
      }
    ]
  },
  {
    id: 20,
    title: 'Agent & Plugin System',
    description: '',
    module: 'M20: Agent & Plugin System',
    status: 'EXISTING',
    priority: 'P0',
    totalSP: 79,
    features: [
      {
        id: '20.1',
        title: 'Agent Core',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-20.1.1',
          story: 'As a system, I want a Spring Boot agent that polls for test executions so that tests run on registered machines',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Agent polls execution queue every 5000ms, downloads TC data, executes via plugin manager',
          testCases: [
          {
            id: 'TC-20.1.1-1',
            title: 'Agent polls execution queue and picks up a test',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Agent is installed and running on a registered machine; agent is authenticated; a test execution is queued for this agent.',
            steps: ['Queue a test execution for the registered agent.', 'Monitor agent logs for polling activity.', 'Verify agent picks up the execution within 10 seconds.', 'Verify agent downloads test case data.', 'Verify agent invokes the plugin manager for execution.'],
            expectedResults: ['Execution is queued on the server.', 'Agent logs show polling every 5000ms: "Polling execution queue..."', 'Agent picks up the execution; log entry: "Execution EX-1001 received."', 'Agent downloads TC steps, test data, and configuration; log: "TC data downloaded for EX-1001."', 'Plugin manager is invoked; log: "Executing via [Web/API/Mobile] plugin."']
          },
          {
            id: 'TC-20.1.1-2',
            title: 'Agent handles empty execution queue',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Agent is running; no executions are queued.',
            steps: ['Start the agent.', 'Monitor logs for 30 seconds.', 'Queue an execution after 30 seconds.', 'Verify pickup.'],
            expectedResults: ['Agent starts.', 'Agent polls every 5000ms with log: "No pending executions." No errors or excessive resource usage.', 'Execution is queued.', 'Agent picks up the execution on the next poll cycle (within 5 seconds).']
          },
          {
            id: 'TC-20.1.1-3',
            title: 'Agent fails gracefully when server is unreachable',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Agent is running; server becomes unreachable (simulated network outage).',
            steps: ['Disconnect the agent from the server (block network).', 'Monitor agent logs.', 'Restore network after 60 seconds.', 'Queue an execution.'],
            expectedResults: ['Network is blocked.', 'Agent logs connection errors: "Failed to reach server. Retrying..." Agent does not crash; retries with exponential backoff.', 'Network restored; agent reconnects: "Server connection restored."', 'Agent picks up the queued execution normally.']
          }
          ]
        },
        {
          id: 'US-20.1.2',
          story: 'As a system, I want agent heartbeat monitoring so that unhealthy agents are detected',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Heartbeat interval, health check, auto-recovery',
          testCases: [
          {
            id: 'TC-20.1.2-1',
            title: 'Server detects agent heartbeat and marks as healthy',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Agent is running and connected to the server.',
            steps: ['Check agent status on the server dashboard.', 'Monitor heartbeat signals for 60 seconds.', 'Verify heartbeat interval.'],
            expectedResults: ['Agent shows "Online" status with green indicator.', 'Heartbeat signals are received at regular intervals.', 'Heartbeat interval is approximately every 30 seconds (configurable); agent status remains "Online."']
          },
          {
            id: 'TC-20.1.2-2',
            title: 'Server detects agent failure after missed heartbeats',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Agent is running; server is monitoring heartbeat.',
            steps: ['Kill the agent process abruptly.', 'Wait for 3 missed heartbeat intervals (approximately 90 seconds).', 'Check agent status on the server dashboard.'],
            expectedResults: ['Agent process is terminated.', 'Server detects missed heartbeats.', 'Agent status changes to "Offline" or "Unhealthy" with red indicator; admin notification is sent: "Agent [AgentName] is unresponsive."']
          },
          {
            id: 'TC-20.1.2-3',
            title: 'Agent auto-recovery after transient failure',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Agent is running; agent experiences a temporary internal error.',
            steps: ['Simulate a transient error (e.g., temporary memory spike).', 'Wait for auto-recovery mechanism.', 'Verify heartbeat resumes.'],
            expectedResults: ['Agent encounters error; logs the issue.', 'Auto-recovery triggers within 30 seconds; agent restarts internal services.', 'Heartbeat resumes; server status returns to "Online."']
          }
          ]
        },
        {
          id: 'US-20.1.3',
          story: 'As a system, I want agent authentication via tokens so that only authorized agents execute tests',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Agent token generation via Redis (30-min TTL), validation per execution',
          testCases: [
          {
            id: 'TC-20.1.3-1',
            title: 'Agent authenticates with valid token',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Agent is installed; Redis is running; agent has registration credentials.',
            steps: ['Agent starts and requests an authentication token.', 'Server generates a token via Redis with 30-minute TTL.', 'Agent uses the token to poll for executions.', 'Verify token is validated per execution request.'],
            expectedResults: ['Agent sends authentication request with credentials.', 'Token is generated; stored in Redis with 30-min TTL; returned to agent.', 'Agent includes token in poll requests; server validates and accepts.', 'Each execution request validates the token; execution proceeds.'],
            testData: 'Token TTL: 30 minutes'
          },
          {
            id: 'TC-20.1.3-2',
            title: 'Agent rejected with expired token',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Agent has a token that was issued 31 minutes ago (expired).',
            steps: ['Agent attempts to poll for executions with the expired token.', 'Observe server response.', 'Verify agent handles token refresh.'],
            expectedResults: ['Agent sends poll request with expired token.', 'Server returns HTTP 401 Unauthorized: "Token expired."', 'Agent automatically requests a new token; on success, resumes polling with the new token.']
          },
          {
            id: 'TC-20.1.3-3',
            title: 'Reject agent with invalid/forged token',
            type: 'Security',
            priority: 'P0',
            preconditions: 'An attacker has a forged token that does not exist in Redis.',
            steps: ['Send an execution poll request with a forged token: `forged-token-abc123`.', 'Observe server response.'],
            expectedResults: ['Request is sent.', 'Server returns HTTP 401 Unauthorized: "Invalid token." No execution data is returned. Security log entry is created.'],
            testData: 'Forged Token: `forged-token-abc123`'
          }
          ]
        }
        ]
      },
      {
        id: '20.2',
        title: 'Plugin Architecture',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-20.2.1',
          story: 'As a system, I want SPI-based plugin loading so that execution plugins are dynamically discovered',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'ServiceLoader pattern, plugin registration, lifecycle management',
          testCases: [
          {
            id: 'TC-20.2.1-1',
            title: 'Plugins are dynamically discovered at agent startup',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Agent is installed; plugin JARs (web, api, mobile) are in the plugins directory; each JAR has `META-INF/services` SPI configuration.',
            steps: ['Place web, API, and mobile plugin JARs in the agent\'s plugins directory.', 'Start the agent.', 'Check agent logs for plugin discovery.', 'Verify all plugins are registered.'],
            expectedResults: ['Plugin JARs are placed.', 'Agent starts.', 'Logs show: "Discovering plugins via ServiceLoader...", "Plugin discovered: WebPlugin v2.1", "Plugin discovered: APIPlugin v2.1", "Plugin discovered: MobilePlugin v2.1".', 'All three plugins are registered and available for execution.']
          },
          {
            id: 'TC-20.2.1-2',
            title: 'Agent starts with no plugins in directory',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Agent is installed; plugins directory is empty.',
            steps: ['Ensure the plugins directory is empty.', 'Start the agent.', 'Check agent logs.', 'Queue a web test execution.'],
            expectedResults: ['Directory is empty.', 'Agent starts without errors.', 'Log: "No plugins discovered. Agent will have limited execution capability."', 'Execution fails with: "No plugin available for execution type \'Web\'. Please install the web execution plugin."']
          },
          {
            id: 'TC-20.2.1-3',
            title: 'Plugin lifecycle — initialize and shutdown',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Agent is running with web plugin loaded.',
            steps: ['Verify plugin initialization on agent startup.', 'Trigger a test execution using the web plugin.', 'Shut down the agent gracefully.', 'Verify plugin cleanup in logs.'],
            expectedResults: ['Logs show: "WebPlugin initialized. Version: 2.1."', 'Execution runs using the web plugin.', 'Graceful shutdown initiated.', 'Logs show: "WebPlugin shutting down. Cleaning up resources..." followed by "WebPlugin shutdown complete."']
          }
          ]
        },
        {
          id: 'US-20.2.2',
          story: 'As a system, I want plugin manager with factory pattern so that plugin sessions are managed',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Plugin factory, session lifecycle, method invoker',
          testCases: [
          {
            id: 'TC-20.2.2-1',
            title: 'Plugin factory creates session for execution',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Agent is running; web plugin is loaded; an execution request is received.',
            steps: ['Agent receives execution EX-2001 (type: Web).', 'Plugin manager invokes the plugin factory.', 'Factory creates a web plugin session.', 'Session executes the test steps.', 'Session is closed after execution.'],
            expectedResults: ['Execution received.', 'Plugin factory resolves the correct plugin for type "Web."', 'New session created; log: "WebPlugin session created for EX-2001."', 'Test steps are executed via the session\'s method invoker.', 'Session is closed; resources released; log: "Session for EX-2001 closed."']
          },
          {
            id: 'TC-20.2.2-2',
            title: 'Concurrent sessions for parallel executions',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Agent supports parallel execution; 3 executions are queued simultaneously.',
            steps: ['Queue 3 executions: EX-3001 (Web), EX-3002 (API), EX-3003 (Web).', 'Agent picks up all 3 executions.', 'Verify 3 separate sessions are created.', 'Verify sessions do not interfere with each other.', 'All 3 complete.'],
            expectedResults: ['Three executions queued.', 'Agent processes all 3.', 'Three separate plugin sessions created (2 web, 1 API).', 'Each session operates independently; no shared state corruption.', 'All 3 executions complete with correct results.']
          }
          ]
        },
        {
          id: 'US-20.2.3',
          story: 'As a system, I want @Sync annotation for action methods so that actions are auto-registered',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: '8 auto-inject annotations, @SyncAction with name/description/display name',
          testCases: [
          {
            id: 'TC-20.2.3-1',
            title: 'Actions annotated with @SyncAction are auto-registered',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A plugin JAR contains methods annotated with `@SyncAction(name="clickElement", description="Clicks a web element", displayName="Click Element")`.',
            steps: ['Load the plugin at agent startup.', 'Check the action registry.', 'Verify the annotated action is registered with correct metadata.'],
            expectedResults: ['Plugin loads via SPI.', 'Action registry is populated.', 'Action "clickElement" is registered with: name = "clickElement", description = "Clicks a web element", displayName = "Click Element." It appears in the available actions list.']
          },
          {
            id: 'TC-20.2.3-2',
            title: 'Method without @SyncAction annotation is not registered',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Plugin JAR contains both annotated and unannotated methods.',
            steps: ['Load the plugin.', 'Check the action registry.', 'Search for the unannotated method name.'],
            expectedResults: ['Plugin loads.', 'Registry populated with annotated actions only.', 'Unannotated methods do not appear in the registry.']
          }
          ]
        }
        ]
      },
      {
        id: '20.3',
        title: 'Execution Plugins',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-20.3.1',
          story: 'As a system, I want a web execution plugin so that Selenium-based web tests are executed',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'WebDriver lifecycle, 100+ @Sync actions (34 driver + 41 element), CDP integration, self-healing',
          testCases: [
          {
            id: 'TC-20.3.1-1',
            title: 'Execute a basic web test with WebDriver lifecycle',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Agent is running with web plugin; Chrome browser is installed; a web test case with 5 steps (navigate, click, type, verify, close) is queued.',
            steps: ['Queue the web test case for execution.', 'Agent picks up the execution.', 'Web plugin launches Chrome via WebDriver.', 'All 5 test steps execute.', 'Browser closes after execution.'],
            expectedResults: ['Execution is queued.', 'Agent picks up execution.', 'Chrome browser launches; log: "WebDriver session created for Chrome."', 'All 5 steps execute: navigate to URL, click button, type in field, verify text, close browser. Each step logs pass/fail.', 'WebDriver session is terminated; browser closes cleanly.']
          },
          {
            id: 'TC-20.3.1-2',
            title: 'Self-healing locator finds element after UI change',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Web plugin with self-healing enabled; a test case references an element by ID "btn-submit" which has been changed to "submit-btn" in the latest UI.',
            steps: ['Execute the test case that references `id=btn-submit`.', 'Primary locator fails.', 'Self-healing mechanism activates.', 'Verify the step passes.'],
            expectedResults: ['Execution starts.', 'Primary locator `id=btn-submit` not found; logged as "Primary locator failed."', 'Self-healing tries alternative locators (CSS, XPath, text content); finds the element via alternative strategy.', 'Step passes; log includes: "Self-healed locator: used [alternative] instead of id=btn-submit." Suggested fix is reported.']
          },
          {
            id: 'TC-20.3.1-3',
            title: 'Web plugin handles browser crash during execution',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Web plugin is executing a test; browser crashes mid-execution.',
            steps: ['Start a web test execution.', 'Simulate browser crash during step 3.', 'Observe error handling.'],
            expectedResults: ['Execution starts; steps 1-2 pass.', 'Browser crashes at step 3.', 'Plugin detects the crash; remaining steps are marked as "Skipped" or "Error"; execution result is "Failed" with error: "Browser session lost unexpectedly at step 3." WebDriver resources are cleaned up.']
          }
          ]
        },
        {
          id: 'US-20.3.2',
          story: 'As a system, I want mobile execution plugins (Android/iOS) so that Appium-based mobile tests are executed',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Appium session management, UIAutomator2/XCUITest, gesture support, 29 iOS driver + 16 iOS element actions',
          testCases: [
          {
            id: 'TC-20.3.2-1',
            title: 'Execute Android test via UIAutomator2',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Agent is running with mobile plugin; Android device/emulator is connected; Appium server is running; a mobile test case for Android is queued.',
            steps: ['Queue an Android test execution.', 'Mobile plugin creates Appium session with UIAutomator2.', 'Test navigates the app: launch app, tap button, enter text, swipe gesture, verify text.', 'Session closes.'],
            expectedResults: ['Execution queued.', 'Appium session created; log: "Appium session started. Driver: UIAutomator2. Device: Pixel_6_API_33."', 'All steps execute on the Android device; gesture (swipe) is performed correctly; text verification passes.', 'Appium session terminates; device returns to home screen.']
          },
          {
            id: 'TC-20.3.2-2',
            title: 'Execute iOS test via XCUITest',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Agent is running on macOS; iOS simulator is available; Appium with XCUITest driver is configured.',
            steps: ['Queue an iOS test execution.', 'Mobile plugin creates Appium session with XCUITest.', 'Test performs iOS-specific actions: launch app, tap, long press, scroll, verify.', 'Session closes.'],
            expectedResults: ['Execution queued.', 'Appium session created with XCUITest; log: "Appium session started. Driver: XCUITest. Device: iPhone 15."', 'All iOS actions execute correctly including iOS-specific gestures.', 'Session terminates cleanly.']
          },
          {
            id: 'TC-20.3.2-3',
            title: 'Mobile plugin handles device disconnection',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Mobile test is in progress on a physical device; device is connected via USB.',
            steps: ['Start a mobile test execution.', 'Disconnect the USB cable during execution.', 'Observe error handling.'],
            expectedResults: ['Execution starts; first steps pass.', 'Device disconnects.', 'Plugin detects disconnection; remaining steps marked as "Error"; execution fails with: "Device connection lost during execution." Appium session cleanup is attempted.']
          }
          ]
        },
        {
          id: 'US-20.3.3',
          story: 'As a system, I want a desktop execution plugin so that WinAppDriver-based tests are executed',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'WinAppDriver lifecycle, 100+ @Sync actions (36 driver + 64 element), window management, keyboard/mouse',
          testCases: [
          {
            id: 'TC-20.3.3-1',
            title: 'Execute a desktop application test via WinAppDriver',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Agent is running on Windows; WinAppDriver is installed and running; a desktop test for Notepad is queued.',
            steps: ['Queue a desktop test execution for Notepad.', 'Desktop plugin creates WinAppDriver session.', 'Test performs: launch Notepad, type text, use keyboard shortcut (Ctrl+S), interact with Save dialog.', 'Session closes; Notepad exits.'],
            expectedResults: ['Execution queued.', 'WinAppDriver session created; log: "WinAppDriver session started for application: Notepad."', 'All steps execute: Notepad launches, text is typed, Ctrl+S triggers Save dialog, Save dialog interaction works.', 'Session terminated; Notepad process closed; resources freed.']
          },
          {
            id: 'TC-20.3.3-2',
            title: 'Window management — switch between multiple windows',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Desktop test involves interacting with 2 application windows.',
            steps: ['Start execution; launch Application A.', 'Launch Application B.', 'Switch to Application A window.', 'Perform actions in Application A.', 'Switch back to Application B.'],
            expectedResults: ['Application A launches.', 'Application B launches; focus shifts.', 'Window switches to Application A.', 'Actions in Application A succeed.', 'Window switches to Application B; actions can proceed.']
          }
          ]
        },
        {
          id: 'US-20.3.4',
          story: 'As a system, I want an API execution plugin so that REST/GraphQL/gRPC tests are executed',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'HTTP client, assertion engine, parameter extraction, GraphQL support',
          testCases: [
          {
            id: 'TC-20.3.4-1',
            title: 'Execute a REST API test with assertions',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Agent is running with API plugin; a REST API test case is queued: POST to /api/users with JSON body and assertions on response.',
            steps: ['Queue the API test execution.', 'API plugin sends POST request to the endpoint.', 'Assert response status code is 201.', 'Assert response body contains `"id"` field.', 'Extract `userId` from response for subsequent request.', 'Send GET request to `/api/users/{userId}`.', 'Assert response status is 200.'],
            expectedResults: ['Execution received.', 'POST request sent with headers and JSON body.', 'Status assertion passes: 201 Created.', 'Body assertion passes: `"id"` field exists.', '`userId` extracted and stored as variable.', 'GET request sent with extracted userId.', 'Status assertion passes: 200 OK; response matches the created user.'],
            testData: 'Endpoint: `https://api.example.com/api/users`; Body: `{"name": "Test User", "email": "test@example.com"}`'
          },
          {
            id: 'TC-20.3.4-2',
            title: 'Execute a GraphQL query test',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'API plugin is loaded; GraphQL endpoint is available.',
            steps: ['Queue a GraphQL test: query `{ users { id name email } }`.', 'API plugin sends the GraphQL POST request.', 'Assert response contains data array.', 'Assert no errors in response.'],
            expectedResults: ['Execution received.', 'POST request sent to GraphQL endpoint with query in body.', '`data.users` array is present and non-empty.', 'Response `errors` field is null or absent.'],
            testData: 'GraphQL Endpoint: `https://api.example.com/graphql`'
          },
          {
            id: 'TC-20.3.4-3',
            title: 'API test handles timeout',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'API plugin is loaded; endpoint is configured to respond slowly (>30 seconds).',
            steps: ['Queue an API test to a slow endpoint.', 'Wait for timeout.'],
            expectedResults: ['Execution starts; request is sent.', 'After the configured timeout (e.g., 30 seconds), step fails with: "Request timed out after 30000ms." Execution result reflects the timeout failure.']
          }
          ]
        },
        {
          id: 'US-20.3.5',
          story: 'As a system, I want a database execution plugin so that SQL/NoSQL tests are executed',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: '6 SQL drivers + MongoDB, 21 @Sync actions, CRUD operations, stored procedures',
          testCases: [
          {
            id: 'TC-20.3.5-1',
            title: 'Execute SQL CRUD operations test',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Agent has DB plugin; database connection string for a MySQL database is configured; a DB test case with CRUD operations is queued.',
            steps: ['Queue the DB test execution.', 'DB plugin connects to MySQL.', 'Execute INSERT: `INSERT INTO users (name, email) VALUES (\'TestUser\', \'test@db.com\')`.', 'Execute SELECT: `SELECT * FROM users WHERE email = \'test@db.com\'`.', 'Assert SELECT returns 1 row.', 'Execute UPDATE: `UPDATE users SET name = \'UpdatedUser\' WHERE email = \'test@db.com\'`.', 'Execute DELETE: `DELETE FROM users WHERE email = \'test@db.com\'`.', 'Connection closes.'],
            expectedResults: ['Execution received.', 'Connection established; log: "Connected to MySQL database."', 'INSERT succeeds; 1 row affected.', 'SELECT returns results.', 'Assertion passes: 1 row returned with correct data.', 'UPDATE succeeds; 1 row affected.', 'DELETE succeeds; 1 row affected.', 'Connection released back to pool.'],
            testData: 'DB: MySQL; Connection: `jdbc:mysql://localhost:3306/testdb`'
          },
          {
            id: 'TC-20.3.5-2',
            title: 'Execute stored procedure',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'DB plugin loaded; a stored procedure `sp_GetUserOrders` exists in the database.',
            steps: ['Queue test to call stored procedure with parameter `userId=123`.', 'DB plugin executes: `CALL sp_GetUserOrders(123)`.', 'Assert result set is returned.'],
            expectedResults: ['Execution received.', 'Stored procedure called with parameter.', 'Result set returned; assertion on expected column count and data passes.']
          },
          {
            id: 'TC-20.3.5-3',
            title: 'Database connection failure',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'DB plugin loaded; connection string points to an unreachable database.',
            steps: ['Queue a DB test with invalid connection string.', 'DB plugin attempts to connect.'],
            expectedResults: ['Execution received.', 'Connection fails; step fails with: "Unable to connect to database: Connection refused." All subsequent DB steps are skipped.'],
            testData: 'Connection: `jdbc:mysql://invalid-host:3306/testdb`'
          }
          ]
        },
        {
          id: 'US-20.3.6',
          story: 'As a system, I want a SAP execution plugin so that SAP GUI tests are executed',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'SAP driver, transaction automation, control interaction',
          testCases: [
          {
            id: 'TC-20.3.6-1',
            title: 'Execute a SAP GUI transaction test',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Agent is running with SAP plugin; SAP GUI is installed; SAP system credentials are configured; a SAP test case (transaction VA01 — Create Sales Order) is queued.',
            steps: ['Queue the SAP test execution.', 'SAP plugin launches SAP GUI and logs in.', 'Navigate to transaction code VA01.', 'Fill in order fields: Order Type, Sales Org, Distribution Channel.', 'Click "Save" to create the order.', 'Verify order number is generated.', 'Log out and close SAP GUI.'],
            expectedResults: ['Execution received.', 'SAP GUI launches; login succeeds; log: "SAP session established."', 'Transaction VA01 opens; screen title confirms "Create Sales Order."', 'Fields are populated with test data.', 'Save action processes.', 'Order number is generated and captured; log: "Sales Order created: [order number]."', 'SAP GUI closes cleanly.'],
            testData: 'Transaction: `VA01`; Order Type: `OR`; Sales Org: `1000`; Distribution Channel: `10`'
          },
          {
            id: 'TC-20.3.6-2',
            title: 'SAP plugin handles login failure',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'SAP plugin is loaded; invalid credentials are configured.',
            steps: ['Queue a SAP test with invalid credentials.', 'SAP plugin attempts to log in.'],
            expectedResults: ['Execution received.', 'Login fails; error: "SAP authentication failed. Invalid username or password." All subsequent steps are skipped; SAP GUI is closed.']
          }
          ]
        },
        {
          id: 'US-20.3.7',
          story: 'As a system, I want a mainframe execution plugin so that terminal-based tests are executed',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Terminal driver, 14 @Sync actions, screen navigation, field interaction',
          testCases: [
          {
            id: 'TC-20.3.7-1',
            title: 'Execute a mainframe terminal test',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Agent is running with mainframe plugin; TN3270 terminal connection is configured; a mainframe test case is queued.',
            steps: ['Queue the mainframe test execution.', 'Mainframe plugin establishes TN3270 terminal session.', 'Navigate to the CICS main menu.', 'Enter transaction code and press Enter.', 'Verify screen content matches expected output.', 'Enter data in terminal fields.', 'Disconnect terminal session.'],
            expectedResults: ['Execution received.', 'Terminal session established; log: "TN3270 session connected to host:port."', 'Main menu screen loads; screen text is readable.', 'Transaction executes; new screen appears.', 'Screen content assertion passes — expected text found at specified row/column.', 'Data entered at correct cursor positions.', 'Session disconnects cleanly.'],
            testData: 'Host: `mainframe.company.com:23`; Transaction: `CEMT`'
          },
          {
            id: 'TC-20.3.7-2',
            title: 'Screen navigation with multiple screen transitions',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Mainframe test involves navigating through 3 screens.',
            steps: ['Start at screen 1 (login screen).', 'Log in; navigate to screen 2 (main menu).', 'Select option; navigate to screen 3 (data entry).', 'Verify each screen transition.'],
            expectedResults: ['Screen 1 renders correctly.', 'Login succeeds; screen 2 loads with menu options.', 'Option selected; screen 3 loads with data entry fields.', 'Each screen transition is verified by checking screen title or unique text at specific positions.']
          },
          {
            id: 'TC-20.3.7-3',
            title: 'Mainframe connection timeout',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Mainframe host is unreachable.',
            steps: ['Queue a mainframe test with unreachable host.', 'Plugin attempts to connect.'],
            expectedResults: ['Execution received.', 'Connection times out after configured timeout; error: "TN3270 connection failed: Host unreachable." All steps skipped.']
          }
          ]
        },
        {
          id: 'US-20.3.8',
          story: 'As a system, I want a connector plugin so that device discovery and management works',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'ADB/iOS device detection, emulator management, device farm integration, cloud device support',
          testCases: [
          {
            id: 'TC-20.3.8-1',
            title: 'Discover connected Android devices via ADB',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Agent is running with connector plugin; 2 Android devices are connected via USB; ADB is installed.',
            steps: ['Connector plugin runs device discovery.', 'ADB detects connected devices.', 'Verify device list on the server dashboard.'],
            expectedResults: ['Device discovery triggers.', 'ADB returns 2 devices with serial numbers.', 'Server dashboard shows 2 Android devices: serial number, model name, OS version, status "Available."']
          },
          {
            id: 'TC-20.3.8-2',
            title: 'Discover iOS devices',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Agent is running on macOS; 1 iOS device is connected via USB; Xcode tools are installed.',
            steps: ['Connector plugin runs device discovery.', 'iOS device is detected via `ios-deploy` or `libimobiledevice`.', 'Verify device appears on the server dashboard.'],
            expectedResults: ['Discovery triggers.', 'iOS device detected with UDID.', 'Dashboard shows 1 iOS device: UDID, model (e.g., iPhone 15), iOS version, status "Available."']
          },
          {
            id: 'TC-20.3.8-3',
            title: 'Launch and manage an Android emulator',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Android SDK with emulator images is installed; agent has connector plugin.',
            steps: ['Request emulator launch for "Pixel_6_API_33" via API.', 'Connector plugin starts the emulator.', 'Verify emulator appears in device list.', 'Queue a test on the emulator.', 'After test, shut down the emulator.'],
            expectedResults: ['Launch request received.', 'Emulator boots; log: "Emulator Pixel_6_API_33 starting..."', 'Emulator appears in device list with status "Available" once boot is complete.', 'Test executes on the emulator.', 'Emulator shuts down; removed from active device list.']
          },
          {
            id: 'TC-20.3.8-4',
            title: 'Connect to cloud device farm (BrowserStack)',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'BrowserStack subscription is active; connector plugin is configured with BrowserStack credentials.',
            steps: ['Request cloud device list from BrowserStack.', 'Connector plugin queries BrowserStack API.', 'Verify cloud devices are listed in the dashboard.', 'Queue a test on a cloud device.'],
            expectedResults: ['Request sent.', 'BrowserStack API returns available devices/browsers.', 'Cloud devices appear in the dashboard marked as "Cloud" with provider name "BrowserStack."', 'Test is dispatched to BrowserStack; execution runs on the cloud device.']
          }
          ]
        }
        ]
      },
      {
        id: '20.4',
        title: 'Mobile App (Electron)',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-20.4.1',
          story: 'As a user, I want a desktop app for mobile device management so that devices are managed locally',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Electron + Angular app, screen streaming via Scrcpy, element inspection, floating toolbar',
          testCases: [
          {
            id: 'TC-20.4.1-1',
            title: 'Launch Electron app and view connected devices',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Electron app is installed; Android device is connected via USB; ADB is installed.',
            steps: ['Launch the SimplifyQA Mobile Manager Electron app.', 'Wait for the app to initialize.', 'View the device list panel.', 'Click on the connected Android device.'],
            expectedResults: ['Electron app window opens.', 'App initializes; Angular UI loads; ADB scan runs.', 'Device list shows the connected Android device with name, model, OS version, and "Connected" status.', 'Device detail panel opens with device specifications and action buttons (Stream, Inspect, Record).']
          },
          {
            id: 'TC-20.4.1-2',
            title: 'Stream device screen via Scrcpy',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Electron app is running; Android device is connected; Scrcpy is installed.',
            steps: ['Select a connected Android device.', 'Click "Stream" button.', 'Verify screen mirroring starts.', 'Interact with the mirrored screen (tap, swipe).', 'Stop streaming.'],
            expectedResults: ['Device selected.', 'Scrcpy session initiates.', 'Device screen is mirrored in the Electron app window in real-time with minimal latency (<200ms).', 'Touch interactions on the mirrored screen are reflected on the physical device.', 'Scrcpy session terminates; mirrored view closes.']
          },
          {
            id: 'TC-20.4.1-3',
            title: 'Element inspection via floating toolbar',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Electron app is running; device is streaming; an app is open on the device.',
            steps: ['Click the "Inspect" button on the floating toolbar.', 'Hover over an element on the mirrored screen.', 'Click the element to select it.', 'View the element properties panel.'],
            expectedResults: ['Inspection mode activates; floating toolbar shows inspection tools.', 'Element is highlighted with a bounding box on hover; element type is shown (e.g., "Button").', 'Element is selected; bounding box turns solid.', 'Properties panel shows: resource-id, class, text, content-desc, bounds, clickable, enabled; XPath and accessibility ID are generated for use in test cases.']
          },
          {
            id: 'TC-20.4.1-4',
            title: 'Electron app handles device disconnection during streaming',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Device is being streamed via Scrcpy in the Electron app.',
            steps: ['While streaming, disconnect the USB cable.', 'Observe the Electron app behavior.'],
            expectedResults: ['USB disconnected.', 'Stream freezes; after 5 seconds, message appears: "Device disconnected. Streaming stopped." App returns to the device list; disconnected device shows "Disconnected" status. App does not crash.']
          }
          ]
        }
        ]
      }
    ]
  }
];
