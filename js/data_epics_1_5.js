/* SimplifyQA - EPICS_1_5 Data (Auto-generated) */
const EPICS_1_5 = [
  {
    id: 1,
    title: 'Authentication & Security System',
    description: '',
    module: 'M1: Authentication & Security',
    status: 'EXISTING',
    priority: 'P0',
    totalSP: 99,
    features: [
      {
        id: '1.1',
        title: 'Email/Password Authentication',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-1.1.1',
          story: 'As a user, I want to log in with email and password so that I can access SimplifyQA',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Login form validates email format, authenticates against DB, returns JWT access + refresh tokens',
          testCases: [
          {
            id: 'TC-1.1.1-1',
            title: 'Successful login with valid credentials',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User account exists with email `testuser@simplifyqa.com` and password `Test@1234`, email is verified, account is active.',
            steps: ['Navigate to the SimplifyQA login page.', 'Enter `testuser@simplifyqa.com` in the email field.', 'Enter `Test@1234` in the password field.', 'Click the "Login" button.'],
            expectedResults: ['Login page loads with email and password fields visible.', 'Email field accepts the input without validation error.', 'Password field masks the input.', 'User is redirected to the dashboard; JWT access token and refresh token are returned in the response; user session is created in Redis.'],
            testData: 'Email: `testuser@simplifyqa.com`, Password: `Test@1234`'
          },
          {
            id: 'TC-1.1.1-2',
            title: 'Login fails with invalid email format',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Login page is accessible.',
            steps: ['Navigate to the SimplifyQA login page.', 'Enter `invalidemailformat` in the email field.', 'Enter `Test@1234` in the password field.', 'Click the "Login" button.'],
            expectedResults: ['Login page loads successfully.', 'Email field shows a validation error indicating invalid email format.', 'Password field accepts input.', 'Login request is not submitted; inline validation error is displayed: "Please enter a valid email address."'],
            testData: 'Email: `invalidemailformat`, Password: `Test@1234`'
          },
          {
            id: 'TC-1.1.1-3',
            title: 'Login fails with incorrect password',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'User account exists with email `testuser@simplifyqa.com`, email is verified, account is active.',
            steps: ['Navigate to the SimplifyQA login page.', 'Enter `testuser@simplifyqa.com` in the email field.', 'Enter `WrongPassword!99` in the password field.', 'Click the "Login" button.'],
            expectedResults: ['Login page loads successfully.', 'Email field accepts input.', 'Password field accepts input.', 'Error message is displayed: "Invalid email or password." No JWT tokens are issued. Failed login attempt is logged.'],
            testData: 'Email: `testuser@simplifyqa.com`, Password: `WrongPassword!99`'
          },
          {
            id: 'TC-1.1.1-4',
            title: 'Login with non-existent email',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'No user account exists with the given email.',
            steps: ['Navigate to the SimplifyQA login page.', 'Enter `nonexistent@simplifyqa.com` in the email field.', 'Enter `SomePass@123` in the password field.', 'Click the "Login" button.'],
            expectedResults: ['Login page loads successfully.', 'Email field accepts input.', 'Password field accepts input.', 'Error message is displayed: "Invalid email or password." The error message does not reveal whether the email exists to prevent enumeration attacks.'],
            testData: 'Email: `nonexistent@simplifyqa.com`, Password: `SomePass@123`'
          }
          ]
        },
        {
          id: 'US-1.1.2',
          story: 'As a user, I want email verification before login so that my identity is validated',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'System sends verification email, user cannot login without verified email',
          testCases: [
          {
            id: 'TC-1.1.2-1',
            title: 'Verification email sent upon registration',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'SMTP/Nodemailer is configured. No existing account for `newuser@simplifyqa.com`.',
            steps: ['Register a new user with email `newuser@simplifyqa.com`.', 'Check the inbox of `newuser@simplifyqa.com`.', 'Verify the email contains a verification link with a valid token.'],
            expectedResults: ['Registration succeeds; user record is created with `emailVerified = false`.', 'A verification email is received within 60 seconds.', 'Email contains a clickable verification link with a unique token that is valid and not expired.'],
            testData: 'Email: `newuser@simplifyqa.com`'
          },
          {
            id: 'TC-1.1.2-2',
            title: 'Login blocked for unverified email',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'User account exists with `emailVerified = false`.',
            steps: ['Navigate to the login page.', 'Enter `unverified@simplifyqa.com` and password `Test@1234`.', 'Click the "Login" button.'],
            expectedResults: ['Login page loads.', 'Fields accept input.', 'Login is rejected with message: "Please verify your email before logging in." No JWT tokens are issued.'],
            testData: 'Email: `unverified@simplifyqa.com`, Password: `Test@1234`'
          },
          {
            id: 'TC-1.1.2-3',
            title: 'Successful email verification and subsequent login',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User registered with unverified email. Verification email received.',
            steps: ['Open the verification email for `newuser@simplifyqa.com`.', 'Click the verification link.', 'Navigate to the login page and login with `newuser@simplifyqa.com` and valid password.'],
            expectedResults: ['Email opens successfully.', 'Verification page confirms "Email verified successfully." User record updated to `emailVerified = true`.', 'Login succeeds; user is redirected to the dashboard with valid JWT tokens.'],
            testData: 'Email: `newuser@simplifyqa.com`'
          }
          ]
        },
        {
          id: 'US-1.1.3',
          story: 'As a user, I want to receive JWT access and refresh tokens on login so that my session persists securely',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Access token has configurable expiry, refresh token stored in Redis with 30-min TTL, rotates on use',
          testCases: [
          {
            id: 'TC-1.1.3-1',
            title: 'JWT tokens issued on successful login',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Valid, verified user account exists.',
            steps: ['Send a POST request to the login endpoint with valid credentials.', 'Inspect the response body for `accessToken` and `refreshToken`.', 'Decode the access token JWT payload and verify claims.', 'Verify the refresh token exists in Redis.'],
            expectedResults: ['Response status is 200 OK.', 'Response body contains both `accessToken` and `refreshToken` fields.', 'Access token contains `userId`, `email`, `orgId`, `role` claims and has the configured expiry (e.g., 15 minutes).', 'Refresh token key exists in Redis with a 30-minute TTL.'],
            testData: 'Email: `testuser@simplifyqa.com`, Password: `Test@1234`'
          },
          {
            id: 'TC-1.1.3-2',
            title: 'Refresh token rotates on use',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in and has a valid refresh token stored in Redis.',
            steps: ['Send a POST request to the token refresh endpoint with the current refresh token.', 'Verify a new access token and a new refresh token are returned.', 'Attempt to use the old refresh token again.'],
            expectedResults: ['Response status is 200 OK with new tokens.', 'New access token has a fresh expiry; new refresh token replaces the old one in Redis with a new 30-minute TTL.', 'Old refresh token is rejected with 401 Unauthorized; it has been invalidated in Redis.'],
            testData: 'Original refresh token from login.'
          },
          {
            id: 'TC-1.1.3-3',
            title: 'Expired access token is rejected',
            type: 'Edge Case',
            priority: 'P0',
            preconditions: 'User has an access token that has expired (past its TTL).',
            steps: ['Wait for the access token to expire (or use a short-lived test token).', 'Send a GET request to a protected API endpoint with the expired access token in the Authorization header.'],
            expectedResults: ['Access token is past its expiry time.', 'Response status is 401 Unauthorized with message "Token expired." User is prompted to refresh.'],
            testData: 'Expired JWT access token.'
          }
          ]
        },
        {
          id: 'US-1.1.4',
          story: 'As a user, I want to log out so that my session is terminated',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Token is blacklisted, Redis session cleared, user redirected to login',
          testCases: [
          {
            id: 'TC-1.1.4-1',
            title: 'Successful logout clears session',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in with a valid session and JWT tokens.',
            steps: ['Click the "Logout" button in the user menu.', 'Verify the user is redirected to the login page.', 'Attempt to access a protected page using the old access token.', 'Verify the refresh token no longer exists in Redis.'],
            expectedResults: ['Logout request is sent to the server.', 'User is redirected to the login page.', 'Protected page returns 401 Unauthorized; the access token is blacklisted.', 'Redis no longer contains the session entry for the user.'],
            testData: 'N/A'
          },
          {
            id: 'TC-1.1.4-2',
            title: 'Logout with already expired token',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'User session exists but the access token has already expired.',
            steps: ['Allow the access token to expire while the user remains on a page.', 'Click the "Logout" button.', 'Verify behavior.'],
            expectedResults: ['Token is expired.', 'System handles logout gracefully.', 'User is redirected to the login page; Redis session is cleared; no error is displayed.'],
            testData: 'N/A'
          }
          ]
        },
        {
          id: 'US-1.1.5',
          story: 'As a user, I want to switch between admin and user modes so that I can access role-specific views',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'User type switch updates JWT claims, UI re-renders with correct navigation',
          testCases: [
          {
            id: 'TC-1.1.5-1',
            title: 'Switch from user mode to admin mode',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User has both admin and user roles assigned. User is currently logged in as user mode.',
            steps: ['Locate the mode switcher toggle in the top navigation bar.', 'Click the toggle to switch from "User" mode to "Admin" mode.', 'Observe the navigation menu and available options.', 'Inspect the updated JWT token claims.'],
            expectedResults: ['Mode switcher is visible and shows current mode as "User."', 'Mode changes to "Admin" without requiring re-login.', 'Navigation menu updates to show admin-specific options (User Management, Organization Settings, etc.).', 'JWT claims reflect the admin role; `userType` claim is updated.'],
            testData: 'User with dual roles: admin + user.'
          },
          {
            id: 'TC-1.1.5-2',
            title: 'User without admin role cannot switch to admin mode',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'User has only the "user" role assigned. User is logged in.',
            steps: ['Look for the mode switcher toggle in the top navigation bar.', 'Attempt to switch to admin mode if visible.'],
            expectedResults: ['Mode switcher toggle is either not displayed or the admin option is disabled/grayed out.', 'If attempted via API, the request returns 403 Forbidden.'],
            testData: 'User with role: user only.'
          }
          ]
        }
        ]
      },
      {
        id: '1.2',
        title: 'SAML 2.0 SSO',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-1.2.1',
          story: 'As an admin, I want to configure SAML 2.0 identity providers so that users can SSO via corporate IdP',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'Support Azure AD, Okta, OneLogin, ADFS, Google Workspace; store IdP metadata',
          testCases: [
          {
            id: 'TC-1.2.1-1',
            title: 'Configure Azure AD as SAML IdP',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Admin user is logged in. Azure AD IdP metadata XML is available. Organization SSO settings page is accessible.',
            steps: ['Navigate to Organization Settings > SSO Configuration.', 'Click "Add SAML Provider."', 'Select "Azure AD" from the provider dropdown.', 'Upload or paste the Azure AD IdP metadata XML.', 'Configure entity ID, ACS URL, and certificate.', 'Click "Save Configuration."'],
            expectedResults: ['SSO Configuration page loads with existing providers listed.', '"Add SAML Provider" dialog opens.', 'Azure AD is selectable from the list of supported providers.', 'Metadata XML is parsed; IdP SSO URL, entity ID, and certificate are auto-populated.', 'Fields are editable and accept valid values.', 'Configuration is saved; success message displayed; provider appears in the list with status "Active."'],
            testData: 'Azure AD Federation Metadata XML URL or file.'
          },
          {
            id: 'TC-1.2.1-2',
            title: 'Reject invalid SAML metadata XML',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Admin user is logged in. SSO Configuration page is accessible.',
            steps: ['Navigate to Organization Settings > SSO Configuration.', 'Click "Add SAML Provider."', 'Upload a malformed XML file (e.g., missing closing tags).', 'Click "Save Configuration."'],
            expectedResults: ['Page loads.', 'Dialog opens.', 'System displays validation error: "Invalid SAML metadata XML format."', 'Save is blocked; configuration is not persisted.'],
            testData: 'Malformed XML file: `<EntityDescriptor><unclosed>`'
          },
          {
            id: 'TC-1.2.1-3',
            title: 'Configure multiple supported IdPs',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Admin is logged in. No IdPs currently configured.',
            steps: ['Add and save an Azure AD SAML configuration.', 'Add and save an Okta SAML configuration.', 'View the SSO providers list.'],
            expectedResults: ['Azure AD configuration saved successfully.', 'Okta configuration saved successfully.', 'Both providers are listed with correct names, IdP URLs, and "Active" status.'],
            testData: 'Azure AD and Okta metadata XML files.'
          }
          ]
        },
        {
          id: 'US-1.2.2',
          story: 'As a user, I want to login via SAML SSO so that I don\'t need a separate password',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'SAML assertion is validated, user auto-provisioned if not exists, JWT issued',
          testCases: [
          {
            id: 'TC-1.2.2-1',
            title: 'Successful SAML SSO login with existing user',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'SAML IdP is configured. User `samluser@corp.com` exists in SimplifyQA and in the IdP.',
            steps: ['Navigate to the login page and click "Login with SSO."', 'Enter the organization domain or select the SSO provider.', 'Browser redirects to the IdP login page; authenticate with IdP credentials.', 'IdP redirects back to SimplifyQA ACS URL with SAML assertion.'],
            expectedResults: ['SSO login option is visible.', 'Correct IdP is resolved for the organization.', 'Authentication at IdP succeeds.', 'SAML assertion is validated (signature, conditions, audience); user is matched to existing account; JWT access and refresh tokens are issued; user is redirected to the dashboard.'],
            testData: 'IdP user: `samluser@corp.com`'
          },
          {
            id: 'TC-1.2.2-2',
            title: 'SAML SSO login auto-provisions new user',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'SAML IdP is configured with auto-provisioning enabled. User `newsamluser@corp.com` exists in IdP but not in SimplifyQA.',
            steps: ['Navigate to the login page and click "Login with SSO."', 'Authenticate at the IdP with `newsamluser@corp.com`.', 'Verify user account is created in SimplifyQA.', 'Verify the user lands on the dashboard.'],
            expectedResults: ['SSO flow initiates.', 'IdP authentication succeeds.', 'A new user record is created in the database with attributes from the SAML assertion (email, name); default role is assigned.', 'JWT tokens are issued; user is redirected to dashboard.'],
            testData: 'IdP user: `newsamluser@corp.com`'
          },
          {
            id: 'TC-1.2.2-3',
            title: 'SAML SSO login fails with tampered assertion',
            type: 'Security',
            priority: 'P0',
            preconditions: 'SAML IdP is configured. Intercepting proxy available.',
            steps: ['Initiate SAML SSO login flow.', 'Intercept the SAML response from IdP before it reaches SimplifyQA ACS.', 'Modify the SAML assertion (e.g., change the email attribute).', 'Forward the tampered response to SimplifyQA ACS URL.'],
            expectedResults: ['SSO flow initiates normally.', 'SAML response is intercepted.', 'Assertion is modified.', 'SimplifyQA rejects the assertion due to invalid signature; error message displayed: "SAML assertion validation failed." No JWT is issued. Event is logged for security audit.'],
            testData: 'Tampered SAML assertion.'
          }
          ]
        },
        {
          id: 'US-1.2.3',
          story: 'As a user, I want SAML single logout so that logging out of SimplifyQA also logs me out of IdP',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'SLO request sent to IdP, SAML nameID and session index tracked',
          testCases: [
          {
            id: 'TC-1.2.3-1',
            title: 'Single logout propagates to IdP',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in via SAML SSO. SAML SLO is configured for the IdP. Session has SAML nameID and session index stored.',
            steps: ['Click "Logout" in SimplifyQA.', 'Verify the SLO request is sent to the IdP.', 'Verify the user is logged out of SimplifyQA.', 'Attempt to access the IdP application directly without re-authenticating.'],
            expectedResults: ['Logout action triggers the SAML SLO flow.', 'An SLO request containing the nameID and session index is sent to the IdP\'s SLO endpoint.', 'SimplifyQA session is terminated; tokens are invalidated; user is redirected to login page.', 'IdP session is also terminated; user is prompted to re-authenticate at the IdP.'],
            testData: 'SAML session with nameID and session index.'
          },
          {
            id: 'TC-1.2.3-2',
            title: 'SLO gracefully handles IdP unavailability',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'User is logged in via SAML SSO. IdP SLO endpoint is temporarily unreachable.',
            steps: ['Simulate IdP SLO endpoint unavailability (e.g., firewall block).', 'Click "Logout" in SimplifyQA.', 'Observe behavior.'],
            expectedResults: ['IdP SLO endpoint is unreachable.', 'Logout request is initiated.', 'SimplifyQA local session is still terminated; user is redirected to login page; a warning is logged that SLO to IdP failed; user is not blocked from logging out of SimplifyQA.'],
            testData: 'N/A'
          }
          ]
        },
        {
          id: 'US-1.2.4',
          story: 'As an admin, I want to generate SP metadata so that I can register SimplifyQA with the IdP',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Metadata endpoint returns valid SAML SP metadata XML per customer',
          testCases: [
          {
            id: 'TC-1.2.4-1',
            title: 'Generate and download SP metadata XML',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Admin is logged in. SAML configuration exists for the organization.',
            steps: ['Navigate to Organization Settings > SSO Configuration.', 'Click "Download SP Metadata" button.', 'Open the downloaded XML file and validate its contents.'],
            expectedResults: ['SSO Configuration page loads.', 'An XML file is downloaded (e.g., `simplifyqa-sp-metadata.xml`).', 'XML contains valid SP entity ID, ACS URL (POST binding), SLO URL, and X.509 signing certificate; XML is well-formed and schema-valid.'],
            testData: 'N/A'
          },
          {
            id: 'TC-1.2.4-2',
            title: 'SP metadata endpoint returns per-customer metadata',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Two organizations exist: OrgA and OrgB, each with SAML configured.',
            steps: ['Access the SP metadata URL for OrgA: `/api/saml/metadata/orgA`.', 'Access the SP metadata URL for OrgB: `/api/saml/metadata/orgB`.', 'Compare the entity IDs in both metadata files.'],
            expectedResults: ['Returns valid SAML SP metadata XML for OrgA with OrgA-specific entity ID and ACS URL.', 'Returns valid SAML SP metadata XML for OrgB with OrgB-specific entity ID and ACS URL.', 'Entity IDs are different, reflecting per-customer isolation.'],
            testData: 'Organization keys: `orgA`, `orgB`.'
          }
          ]
        },
        {
          id: 'US-1.2.5',
          story: 'As an admin, I want to support multiple SAML providers per organization so that different departments can use different IdPs',
          priority: 'P2',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Multi-provider SAML configuration with provider key routing',
          testCases: [
          {
            id: 'TC-1.2.5-1',
            title: 'Configure two SAML providers for one organization',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Admin is logged in. Organization has no SAML providers configured.',
            steps: ['Add SAML provider "Engineering-IdP" with Okta metadata and provider key `engineering`.', 'Add SAML provider "Sales-IdP" with Azure AD metadata and provider key `sales`.', 'View the SSO providers list for the organization.'],
            expectedResults: ['Engineering-IdP is saved successfully with provider key `engineering`.', 'Sales-IdP is saved successfully with provider key `sales`.', 'Both providers are listed; each has a unique provider key and distinct IdP metadata.'],
            testData: 'Okta metadata XML (engineering), Azure AD metadata XML (sales).'
          },
          {
            id: 'TC-1.2.5-2',
            title: 'Provider key routing directs to correct IdP',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Two SAML providers configured with keys `engineering` and `sales`.',
            steps: ['Initiate SSO login with provider key `engineering`.', 'Verify the redirect goes to the Okta IdP login page.', 'Initiate SSO login with provider key `sales`.', 'Verify the redirect goes to the Azure AD IdP login page.'],
            expectedResults: ['SSO flow begins with provider key `engineering`.', 'Browser is redirected to Okta\'s SSO URL.', 'SSO flow begins with provider key `sales`.', 'Browser is redirected to Azure AD\'s SSO URL.'],
            testData: 'Provider keys: `engineering`, `sales`.'
          }
          ]
        }
        ]
      },
      {
        id: '1.3',
        title: 'OAuth 2.0 & OIDC SSO',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-1.3.1',
          story: 'As an admin, I want to configure OAuth 2.0 providers so that users can authenticate via external providers',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Store client ID, secret, auth/token/userinfo URLs, scopes',
          testCases: [
          {
            id: 'TC-1.3.1-1',
            title: 'Successfully configure an OAuth 2.0 provider',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Admin is logged in. OAuth provider (e.g., GitHub) client credentials are available.',
            steps: ['Navigate to Organization Settings > SSO Configuration > OAuth 2.0 tab.', 'Click "Add OAuth Provider."', 'Enter provider name: "GitHub", client ID, client secret, authorization URL, token URL, userinfo URL, and scopes (`openid profile email`).', 'Click "Save."', 'Verify the provider appears in the list.'],
            expectedResults: ['OAuth 2.0 configuration tab loads.', 'Add provider form opens.', 'All fields accept valid input.', 'Configuration is saved; success message displayed.', '"GitHub" provider is listed with status "Active."'],
            testData: 'GitHub OAuth App credentials; Auth URL: `https://github.com/login/oauth/authorize`; Token URL: `https://github.com/login/oauth/access_token`.'
          },
          {
            id: 'TC-1.3.1-2',
            title: 'Save fails with missing required fields',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Admin is logged in. Add OAuth provider form is open.',
            steps: ['Leave the client ID field empty.', 'Fill in all other required fields.', 'Click "Save."'],
            expectedResults: ['Client ID field is empty.', 'Other fields are populated.', 'Validation error displayed: "Client ID is required." Configuration is not saved.'],
            testData: 'Client ID: (empty), Client Secret: `abc123secret`.'
          }
          ]
        },
        {
          id: 'US-1.3.2',
          story: 'As a user, I want to login via OAuth 2.0 with PKCE so that authentication is secure',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'PKCE code challenge/verifier flow, state parameter validation',
          testCases: [
          {
            id: 'TC-1.3.2-1',
            title: 'Successful OAuth 2.0 login with PKCE flow',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'OAuth 2.0 provider is configured. User has an account at the OAuth provider.',
            steps: ['Click "Login with [Provider]" on the login page.', 'Verify the authorization URL includes `code_challenge`, `code_challenge_method=S256`, and `state` parameters.', 'Authenticate at the provider and authorize SimplifyQA.', 'Verify callback contains `code` and `state` parameters; state matches the original.', 'Verify JWT tokens are issued.'],
            expectedResults: ['Browser redirects to the OAuth provider\'s authorization endpoint.', 'URL contains valid PKCE parameters and a unique state value.', 'Provider authenticates and redirects back to SimplifyQA callback URL.', 'Code and matching state are present; state mismatch would be rejected.', 'SimplifyQA exchanges code + code_verifier for tokens; JWT access and refresh tokens are issued to the user; user is redirected to dashboard.'],
            testData: 'OAuth provider account credentials.'
          },
          {
            id: 'TC-1.3.2-2',
            title: 'OAuth login fails with state parameter mismatch',
            type: 'Security',
            priority: 'P0',
            preconditions: 'OAuth 2.0 provider is configured.',
            steps: ['Initiate OAuth login flow.', 'Intercept the callback URL and modify the `state` parameter to a different value.', 'Submit the modified callback URL to SimplifyQA.'],
            expectedResults: ['OAuth flow initiates normally.', 'State parameter is tampered.', 'SimplifyQA rejects the callback with error: "Invalid state parameter - possible CSRF attack." No tokens are issued. Security event is logged.'],
            testData: 'Tampered state parameter value.'
          }
          ]
        },
        {
          id: 'US-1.3.3',
          story: 'As an admin, I want to configure OIDC providers so that users can authenticate with OpenID Connect',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'OIDC discovery, ID token validation, userinfo endpoint support',
          testCases: [
          {
            id: 'TC-1.3.3-1',
            title: 'Configure OIDC provider with discovery URL',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Admin is logged in. OIDC provider (e.g., Okta) well-known discovery endpoint is available.',
            steps: ['Navigate to SSO Configuration > OIDC tab.', 'Click "Add OIDC Provider."', 'Enter the discovery URL: `https://dev-12345.okta.com/.well-known/openid-configuration`.', 'Enter client ID and client secret.', 'Click "Discover & Save."'],
            expectedResults: ['OIDC configuration tab loads.', 'Add provider form opens.', 'Discovery URL is accepted.', 'Credentials are entered.', 'System fetches the discovery document; auto-populates authorization endpoint, token endpoint, userinfo endpoint, JWKS URI, and supported scopes; configuration is saved.'],
            testData: 'Okta OIDC discovery URL, client ID, client secret.'
          },
          {
            id: 'TC-1.3.3-2',
            title: 'OIDC discovery fails with invalid URL',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Admin is logged in.',
            steps: ['Navigate to SSO Configuration > OIDC tab.', 'Enter an invalid discovery URL: `https://invalid.example.com/.well-known/openid-configuration`.', 'Click "Discover & Save."'],
            expectedResults: ['OIDC tab loads.', 'URL is entered.', 'System displays error: "Unable to fetch OIDC discovery document. Please verify the URL." Configuration is not saved.'],
            testData: 'Invalid discovery URL.'
          }
          ]
        },
        {
          id: 'US-1.3.4',
          story: 'As a user, I want to login via OIDC so that my identity is verified using OpenID Connect',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'OIDC authentication flow with ID token claims mapping',
          testCases: [
          {
            id: 'TC-1.3.4-1',
            title: 'Successful OIDC login with ID token claims mapping',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'OIDC provider is configured and active. User exists at the OIDC provider.',
            steps: ['Click "Login with OIDC" on the login page.', 'Authenticate at the OIDC provider.', 'Verify the ID token is validated (signature, issuer, audience, expiry).', 'Verify user attributes are mapped from ID token claims (email, name, groups).', 'Verify SimplifyQA JWT tokens are issued.'],
            expectedResults: ['Browser redirects to OIDC provider\'s authorization endpoint with `openid` scope.', 'Authentication succeeds at the provider.', 'ID token signature is verified against JWKS; issuer, audience, and expiry are validated.', 'User profile in SimplifyQA reflects claims from the ID token.', 'JWT access and refresh tokens are issued; user lands on dashboard.'],
            testData: 'OIDC provider user credentials.'
          },
          {
            id: 'TC-1.3.4-2',
            title: 'OIDC login fails with expired ID token',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'OIDC provider configured. ID token with past expiry is available.',
            steps: ['Initiate OIDC login flow.', 'Intercept the token response and replace the ID token with an expired one.', 'Observe SimplifyQA behavior.'],
            expectedResults: ['OIDC flow initiates.', 'Expired ID token is injected.', 'SimplifyQA rejects the token with error: "ID token has expired." No session is created.'],
            testData: 'Expired OIDC ID token.'
          }
          ]
        }
        ]
      },
      {
        id: '1.4',
        title: 'LDAP/Active Directory Authentication',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-1.4.1',
          story: 'As an admin, I want to configure LDAP/Active Directory connection so that users can authenticate via corporate directory',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'LDAP server URL, base DN, bind credentials, search filter configuration',
          testCases: [
          {
            id: 'TC-1.4.1-1',
            title: 'Successfully configure LDAP connection',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Admin is logged in. LDAP/AD server is accessible from SimplifyQA network. Bind DN credentials are available.',
            steps: ['Navigate to Organization Settings > Authentication > LDAP/AD.', 'Enter LDAP server URL: `ldaps://ad.corp.com:636`.', 'Enter Base DN: `DC=corp,DC=com`.', 'Enter Bind DN: `CN=svc_simplifyqa,OU=ServiceAccounts,DC=corp,DC=com` and password.', 'Enter search filter: `(&(objectClass=user)(sAMAccountName={{username}}))`.', 'Click "Test Connection."', 'Click "Save Configuration."'],
            expectedResults: ['LDAP configuration page loads.', 'Server URL field accepts LDAPS URL.', 'Base DN is entered.', 'Bind credentials are entered (password is masked).', 'Search filter is entered with placeholder syntax.', 'Test connection returns: "Connection successful. Found X users matching filter."', 'Configuration is saved; success message displayed.'],
            testData: 'LDAP server: `ldaps://ad.corp.com:636`, Base DN: `DC=corp,DC=com`.'
          },
          {
            id: 'TC-1.4.1-2',
            title: 'LDAP connection test fails with wrong credentials',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Admin is logged in. LDAP server is accessible.',
            steps: ['Navigate to LDAP configuration page.', 'Enter valid server URL and Base DN.', 'Enter incorrect bind DN password.', 'Click "Test Connection."'],
            expectedResults: ['Page loads.', 'Fields populated.', 'Password entered.', 'Error message: "LDAP bind failed. Invalid credentials." Connection test fails; configuration is not saved.'],
            testData: 'Incorrect bind password: `wrongpassword`.'
          }
          ]
        },
        {
          id: 'US-1.4.2',
          story: 'As a user, I want to login via LDAP credentials so that I use my corporate directory password',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'activedirectory2 library authenticates against AD, user auto-provisioned',
          testCases: [
          {
            id: 'TC-1.4.2-1',
            title: 'Successful LDAP login with auto-provisioning',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'LDAP connection is configured and tested. User `jdoe` exists in AD but not in SimplifyQA. Auto-provisioning is enabled.',
            steps: ['Navigate to the login page and select "Corporate Login" or "LDAP Login."', 'Enter username: `jdoe` and AD password.', 'Click "Login."', 'Verify user account is created in SimplifyQA.'],
            expectedResults: ['LDAP login option is available.', 'Credentials are entered.', 'LDAP authentication succeeds via activedirectory2 library; new user record created from AD attributes (displayName, email, department); default role assigned; JWT tokens issued; user is redirected to dashboard.', 'User `jdoe` exists in the SimplifyQA database with attributes synced from AD.'],
            testData: 'AD username: `jdoe`, AD password: valid corporate password.'
          },
          {
            id: 'TC-1.4.2-2',
            title: 'LDAP login fails with locked AD account',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'LDAP is configured. User `lockeduser` has a locked account in AD.',
            steps: ['Navigate to LDAP login page.', 'Enter username: `lockeduser` and correct AD password.', 'Click "Login."'],
            expectedResults: ['Login page loads.', 'Credentials entered.', 'LDAP authentication fails; error message: "Authentication failed. Your account may be locked or disabled. Contact your administrator."'],
            testData: 'AD username: `lockeduser`.'
          }
          ]
        }
        ]
      },
      {
        id: '1.5',
        title: 'Password Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-1.5.1',
          story: 'As a user, I want to reset my password via email so that I can recover access',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Reset token sent via Nodemailer, token validated, password updated',
          testCases: [
          {
            id: 'TC-1.5.1-1',
            title: 'Successful password reset flow',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User account exists for `testuser@simplifyqa.com`. SMTP is configured.',
            steps: ['Navigate to the login page and click "Forgot Password."', 'Enter email: `testuser@simplifyqa.com` and submit.', 'Open the reset email and click the reset link.', 'Enter new password `NewPass@5678` and confirm it.', 'Click "Reset Password."', 'Login with the new password.'],
            expectedResults: ['Forgot password page loads.', 'Success message: "If this email exists, a reset link has been sent." (Prevents email enumeration.)', 'Reset page loads; token is valid and not expired.', 'Password fields accept input; validation passes against policy.', 'Password is updated; reset token is invalidated; success message displayed.', 'Login succeeds with `NewPass@5678`.'],
            testData: 'Email: `testuser@simplifyqa.com`, New password: `NewPass@5678`.'
          },
          {
            id: 'TC-1.5.1-2',
            title: 'Password reset with expired token',
            type: 'Edge Case',
            priority: 'P0',
            preconditions: 'User requested password reset more than the token TTL ago (e.g., > 1 hour).',
            steps: ['Click a password reset link that has expired.', 'Enter a new password.', 'Click "Reset Password."'],
            expectedResults: ['Reset page loads or shows an error.', 'Password entered.', 'Error message: "Reset link has expired. Please request a new password reset." Password is not changed.'],
            testData: 'Expired reset token.'
          },
          {
            id: 'TC-1.5.1-3',
            title: 'Password reset for non-existent email',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'No user account for `nobody@simplifyqa.com`.',
            steps: ['Navigate to "Forgot Password."', 'Enter email: `nobody@simplifyqa.com` and submit.'],
            expectedResults: ['Page loads.', 'Same success message is displayed: "If this email exists, a reset link has been sent." No email is actually sent. Response time is consistent to prevent timing attacks.'],
            testData: 'Email: `nobody@simplifyqa.com`.'
          }
          ]
        },
        {
          id: 'US-1.5.2',
          story: 'As a user, I want to change my password while logged in so that I can update my credentials',
          priority: 'P1',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Old password verified, new password validated against policy, password updated with bcrypt',
          testCases: [
          {
            id: 'TC-1.5.2-1',
            title: 'Successfully change password',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in. Current password is `Test@1234`.',
            steps: ['Navigate to Profile > Change Password.', 'Enter current password: `Test@1234`.', 'Enter new password: `Updated@Pass9`.', 'Confirm new password: `Updated@Pass9`.', 'Click "Change Password."'],
            expectedResults: ['Change password form loads with three fields.', 'Current password accepted.', 'New password passes policy validation.', 'Confirmation matches.', 'Password updated; success message: "Password changed successfully." Password is hashed with bcrypt before storage. Existing sessions remain active.'],
            testData: 'Old: `Test@1234`, New: `Updated@Pass9`.'
          },
          {
            id: 'TC-1.5.2-2',
            title: 'Change password fails with incorrect current password',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'User is logged in.',
            steps: ['Navigate to Profile > Change Password.', 'Enter incorrect current password: `WrongOld@123`.', 'Enter new password and confirmation.', 'Click "Change Password."'],
            expectedResults: ['Form loads.', 'Current password entered.', 'New password entered.', 'Error message: "Current password is incorrect." Password is not updated.'],
            testData: 'Old (incorrect): `WrongOld@123`, New: `NewPass@456`.'
          }
          ]
        },
        {
          id: 'US-1.5.3',
          story: 'As an admin, I want to configure password policies so that passwords meet security requirements',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Configurable: min/max length, uppercase, lowercase, special chars, numbers, expiration, history',
          testCases: [
          {
            id: 'TC-1.5.3-1',
            title: 'Configure and enforce password policy',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Admin is logged in with access to organization settings.',
            steps: ['Navigate to Organization Settings > Security > Password Policy.', 'Set minimum length to 10, require uppercase, lowercase, numbers, and special characters.', 'Set password expiration to 90 days.', 'Set password history to 5 (cannot reuse last 5 passwords).', 'Save the policy.', 'As a regular user, attempt to set a password that violates the policy (e.g., `short1`).'],
            expectedResults: ['Password policy configuration page loads.', 'All fields accept valid values.', 'Expiration field saves correctly.', 'History depth saves correctly.', 'Policy saved; success message displayed.', 'Password is rejected with specific validation errors: "Password must be at least 10 characters, contain uppercase, lowercase, numbers, and special characters."'],
            testData: 'Weak password: `short1`.'
          },
          {
            id: 'TC-1.5.3-2',
            title: 'Password history prevents reuse',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Password history is set to 3. User has changed password 3 times (passwords: A, B, C; current is C).',
            steps: ['Navigate to Change Password.', 'Attempt to change password back to password A.'],
            expectedResults: ['Change password form loads.', 'Error message: "Cannot reuse any of your last 3 passwords." Password is not changed.'],
            testData: 'Attempting to reuse historical password.'
          }
          ]
        },
        {
          id: 'US-1.5.4',
          story: 'As a user, I want to receive password expiration reminders so that I change my password before it expires',
          priority: 'P2',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Reminder email sent X days before expiration via RabbitMQ email queue',
          testCases: [
          {
            id: 'TC-1.5.4-1',
            title: 'Expiration reminder email sent before deadline',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Password policy has 90-day expiration and 7-day reminder. User password was last changed 83 days ago. RabbitMQ and email service are running.',
            steps: ['Wait for the scheduled reminder job to run (or trigger it manually).', 'Check the user\'s email inbox.', 'Verify email content.'],
            expectedResults: ['Reminder job processes users with passwords expiring within 7 days.', 'Reminder email is received by the user.', 'Email contains: subject "Password Expiration Reminder", body states password expires in 7 days, link to change password page.'],
            testData: 'User with password age: 83 days; policy: 90-day expiry, 7-day reminder.'
          },
          {
            id: 'TC-1.5.4-2',
            title: 'No reminder sent when password is not near expiry',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Password policy has 90-day expiration and 7-day reminder. User password was changed 10 days ago.',
            steps: ['Run the scheduled reminder job.', 'Check the user\'s email inbox.'],
            expectedResults: ['Job runs and evaluates user password ages.', 'No reminder email is sent to the user (password has 80 days remaining).'],
            testData: 'User with password age: 10 days.'
          }
          ]
        }
        ]
      },
      {
        id: '1.6',
        title: 'Session Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-1.6.1',
          story: 'As an admin, I want to configure session timeouts so that idle sessions are terminated',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Configurable timeout per organization, auto-logout on expiry',
          testCases: [
          {
            id: 'TC-1.6.1-1',
            title: 'Idle session is auto-terminated after timeout',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Session timeout is configured to 15 minutes for the organization. User is logged in.',
            steps: ['Log in and navigate to the dashboard.', 'Remain idle (no API calls or UI interaction) for 16 minutes.', 'Attempt to perform an action (e.g., click on a menu item).'],
            expectedResults: ['Dashboard loads; session is active.', 'After 15 minutes of inactivity, the session expires.', 'User is redirected to the login page with a message: "Your session has expired due to inactivity." Any unsaved data prompts a warning.'],
            testData: 'Session timeout: 15 minutes.'
          },
          {
            id: 'TC-1.6.1-2',
            title: 'Active session is not terminated before timeout',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Session timeout is 15 minutes. User is logged in and active.',
            steps: ['Log in and start working.', 'Perform actions every 5 minutes for 30 minutes.', 'Verify session remains active.'],
            expectedResults: ['Session starts.', 'Each action resets the idle timer.', 'Session remains active throughout; user is not logged out because there was no 15-minute idle period.'],
            testData: 'Session timeout: 15 minutes.'
          }
          ]
        },
        {
          id: 'US-1.6.2',
          story: 'As an admin, I want to manage concurrent sessions so that users can\'t abuse multiple logins',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Configurable concurrent session limit, oldest session terminated',
          testCases: [
          {
            id: 'TC-1.6.2-1',
            title: 'Oldest session terminated when limit exceeded',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Concurrent session limit is set to 2 for the organization.',
            steps: ['Login as `user1@simplifyqa.com` from Browser A (Session 1).', 'Login as the same user from Browser B (Session 2).', 'Login as the same user from Browser C (Session 3).', 'Attempt an action in Browser A (Session 1).'],
            expectedResults: ['Session 1 is created.', 'Session 2 is created; Session 1 still active (limit is 2).', 'Session 3 is created; Session 1 (oldest) is terminated automatically.', 'Browser A shows "Session terminated. You have been logged out because the concurrent session limit was reached."'],
            testData: 'Concurrent session limit: 2.'
          },
          {
            id: 'TC-1.6.2-2',
            title: 'Sessions within limit remain active',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Concurrent session limit is set to 3.',
            steps: ['Login from Browser A.', 'Login from Browser B.', 'Login from Browser C.', 'Verify all three sessions are active.'],
            expectedResults: ['Session 1 active.', 'Session 2 active.', 'Session 3 active.', 'All three sessions remain functional; no session is terminated (limit is 3, count is 3).'],
            testData: 'Concurrent session limit: 3.'
          }
          ]
        },
        {
          id: 'US-1.6.3',
          story: 'As a system, I want to store sessions in Redis so that sessions are performant and scalable',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Redis-based token storage with TTL, session metadata (IP, user-agent)',
          testCases: [
          {
            id: 'TC-1.6.3-1',
            title: 'Session stored in Redis with metadata',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Redis is running and connected. User is not logged in.',
            steps: ['Login with valid credentials from a known IP and browser.', 'Query Redis for the session key associated with the user.', 'Verify session metadata.', 'Verify TTL is set on the Redis key.'],
            expectedResults: ['Login succeeds.', 'Redis contains a session key (e.g., `session:{userId}:{tokenId}`).', 'Session metadata includes: user ID, IP address, user-agent string, login timestamp, and token reference.', 'TTL matches the configured session timeout (e.g., 1800 seconds for 30 minutes).'],
            testData: 'Known IP: `192.168.1.100`, Browser: Chrome.'
          },
          {
            id: 'TC-1.6.3-2',
            title: 'Session is removed from Redis after logout',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in; session exists in Redis.',
            steps: ['Verify the session key exists in Redis.', 'Logout from SimplifyQA.', 'Query Redis for the session key.'],
            expectedResults: ['Session key exists with valid TTL.', 'Logout succeeds.', 'Session key is deleted from Redis; no residual data remains.'],
            testData: 'N/A'
          }
          ]
        }
        ]
      },
      {
        id: '1.7',
        title: 'Security Infrastructure',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-1.7.1',
          story: 'As a system, I want XSS protection middleware so that user input is sanitized',
          priority: 'P0',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'All auth/SSO routes protected via xss-protection.middleware.js, HTML entities escaped',
          testCases: [
          {
            id: 'TC-1.7.1-1',
            title: 'XSS payload in login field is sanitized',
            type: 'Security',
            priority: 'P0',
            preconditions: 'Application is running with xss-protection middleware enabled.',
            steps: ['Navigate to the login page.', 'Enter `<script>alert(\'XSS\')</script>` in the email field.', 'Submit the login form.', 'Inspect the server request payload and any error response.'],
            expectedResults: ['Login page loads.', 'Script tag is entered.', 'Form is submitted.', 'The script tag is sanitized/escaped (HTML entities: `&lt;script&gt;`); no JavaScript execution occurs; the input is treated as plain text. Server logs the sanitization event.'],
            testData: 'XSS payload: `<script>alert(\'XSS\')</script>`'
          },
          {
            id: 'TC-1.7.1-2',
            title: 'XSS payload in SSO callback is blocked',
            type: 'Security',
            priority: 'P0',
            preconditions: 'SAML or OAuth SSO is configured.',
            steps: ['Craft a callback URL with an XSS payload in the relay state or redirect parameter: `?RelayState="><img src=x onerror=alert(1)>`.', 'Send the crafted request to the SSO callback endpoint.'],
            expectedResults: ['Crafted URL is prepared.', 'XSS middleware sanitizes the malicious input; HTML entities are escaped; no script execution occurs; the request is processed safely or rejected.'],
            testData: 'XSS payload in relay state parameter.'
          }
          ]
        },
        {
          id: 'US-1.7.2',
          story: 'As a system, I want rate limiting so that brute force attacks are prevented',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Configurable rate limits per endpoint via rateLimit.js, 429 response on exceed',
          testCases: [
          {
            id: 'TC-1.7.2-1',
            title: 'Rate limit triggers 429 response on login endpoint',
            type: 'Security',
            priority: 'P0',
            preconditions: 'Rate limit for login endpoint is set to 10 requests per minute per IP.',
            steps: ['Send 10 login requests with incorrect credentials in rapid succession from the same IP.', 'Send the 11th login request.', 'Wait for the rate limit window to reset (1 minute).', 'Send another login request.'],
            expectedResults: ['All 10 requests return 401 Unauthorized (invalid credentials) as normal.', 'The 11th request returns 429 Too Many Requests with message: "Rate limit exceeded. Please try again later." Response includes `Retry-After` header.', 'Rate limit window resets.', 'Login request is processed normally (401 if invalid, 200 if valid).'],
            testData: '11 login requests from the same IP within 1 minute.'
          },
          {
            id: 'TC-1.7.2-2',
            title: 'Different IPs are rate-limited independently',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Rate limit is per-IP. Two distinct client IPs available.',
            steps: ['From IP-A, send 10 login requests (reaching the limit).', 'From IP-B, send 1 login request.'],
            expectedResults: ['IP-A reaches its rate limit.', 'IP-B request is processed normally; it has its own rate limit counter.'],
            testData: 'Two distinct source IPs.'
          }
          ]
        },
        {
          id: 'US-1.7.3',
          story: 'As a system, I want host header validation so that host-based attacks are prevented',
          priority: 'P1',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Whitelist of allowed hosts via host-validation.middleware.js, reject invalid',
          testCases: [
          {
            id: 'TC-1.7.3-1',
            title: 'Request with valid host header is accepted',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Allowed hosts whitelist includes `app.simplifyqa.com`.',
            steps: ['Send a request to SimplifyQA API with `Host: app.simplifyqa.com` header.'],
            expectedResults: ['Request is processed normally; response is 200 OK (or appropriate status based on endpoint).'],
            testData: 'Host header: `app.simplifyqa.com`.'
          },
          {
            id: 'TC-1.7.3-2',
            title: 'Request with invalid host header is rejected',
            type: 'Security',
            priority: 'P1',
            preconditions: 'Allowed hosts whitelist includes only `app.simplifyqa.com`.',
            steps: ['Send a request with `Host: evil.attacker.com` header.', 'Send a request with `Host: app.simplifyqa.com.evil.com` header.'],
            expectedResults: ['Request is rejected with 403 Forbidden: "Invalid host header."', 'Request is rejected with 403 Forbidden: "Invalid host header." (Partial match does not bypass validation.)'],
            testData: 'Invalid hosts: `evil.attacker.com`, `app.simplifyqa.com.evil.com`.'
          }
          ]
        },
        {
          id: 'US-1.7.4',
          story: 'As a system, I want CORS origin whitelisting so that cross-origin requests are controlled',
          priority: 'P1',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Configurable allowed origins per environment',
          testCases: [
          {
            id: 'TC-1.7.4-1',
            title: 'CORS allows whitelisted origin',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'CORS allowed origins include `https://app.simplifyqa.com`.',
            steps: ['Send a preflight OPTIONS request from origin `https://app.simplifyqa.com`.', 'Verify the CORS response headers.'],
            expectedResults: ['OPTIONS request is sent.', 'Response includes `Access-Control-Allow-Origin: https://app.simplifyqa.com`, appropriate `Access-Control-Allow-Methods` and `Access-Control-Allow-Headers`.'],
            testData: 'Origin: `https://app.simplifyqa.com`.'
          },
          {
            id: 'TC-1.7.4-2',
            title: 'CORS blocks non-whitelisted origin',
            type: 'Security',
            priority: 'P1',
            preconditions: 'CORS allowed origins do NOT include `https://evil-site.com`.',
            steps: ['Send a preflight OPTIONS request from origin `https://evil-site.com`.', 'Send an actual API request from origin `https://evil-site.com`.'],
            expectedResults: ['Response does not include `Access-Control-Allow-Origin` header, or it is rejected.', 'Browser blocks the response due to CORS policy; API may return the data but browser enforces the restriction.'],
            testData: 'Origin: `https://evil-site.com`.'
          }
          ]
        }
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'User & Team Management',
    description: '',
    module: 'M2: User & Team Management',
    status: 'EXISTING',
    priority: 'P0',
    totalSP: 62,
    features: [
      {
        id: '2.1',
        title: 'User CRUD & Lifecycle',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-2.1.1',
          story: 'As an admin, I want to create users with email invitations so that new team members can onboard',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'User created with email, invite sent via Nodemailer, setup account link generated',
          testCases: [
          {
            id: 'TC-2.1.1-1',
            title: 'Successfully create a user and send invitation',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Admin is logged in. SMTP/Nodemailer is configured. Email `newmember@simplifyqa.com` is not already in the system.',
            steps: ['Navigate to User Management > Add User.', 'Enter first name: "Jane", last name: "Doe", email: `newmember@simplifyqa.com`.', 'Select role: "Tester" and assign to project "Project Alpha."', 'Click "Create & Send Invite."', 'Check the inbox for `newmember@simplifyqa.com`.'],
            expectedResults: ['Add User form loads with all required fields.', 'Fields accept valid input.', 'Role and project are selectable.', 'User record is created with status "Pending"; success message: "User created and invitation sent."', 'Invitation email is received with a setup account link containing a unique token.'],
            testData: 'First name: Jane, Last name: Doe, Email: `newmember@simplifyqa.com`, Role: Tester, Project: Project Alpha.'
          },
          {
            id: 'TC-2.1.1-2',
            title: 'Create user fails with duplicate email',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Admin is logged in. User `existing@simplifyqa.com` already exists.',
            steps: ['Navigate to User Management > Add User.', 'Enter email: `existing@simplifyqa.com` and fill in other fields.', 'Click "Create & Send Invite."'],
            expectedResults: ['Form loads.', 'Email entered.', 'Error message: "A user with this email already exists." User is not created.'],
            testData: 'Email: `existing@simplifyqa.com`.'
          },
          {
            id: 'TC-2.1.1-3',
            title: 'Create user fails with invalid email format',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Admin is logged in.',
            steps: ['Navigate to User Management > Add User.', 'Enter email: `not-an-email` in the email field.', 'Attempt to submit.'],
            expectedResults: ['Form loads.', 'Email field shows validation error.', 'Form submission is blocked; inline error: "Please enter a valid email address."'],
            testData: 'Email: `not-an-email`.'
          }
          ]
        },
        {
          id: 'US-2.1.2',
          story: 'As an admin, I want to search and filter users so that I can find specific team members',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Search by name, email, role, project; pagination and sorting',
          testCases: [
          {
            id: 'TC-2.1.2-1',
            title: 'Search users by name',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Admin is logged in. Multiple users exist including "Jane Doe" and "John Smith."',
            steps: ['Navigate to User Management.', 'Enter "Jane" in the search field.', 'Press Enter or click Search.'],
            expectedResults: ['User list loads with all users.', 'Search field accepts input.', 'Results filtered to show users with "Jane" in their name. "Jane Doe" appears; "John Smith" does not. Result count is updated.'],
            testData: 'Search term: "Jane".'
          },
          {
            id: 'TC-2.1.2-2',
            title: 'Filter users by role and project with pagination',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Admin is logged in. 50+ users exist with various roles and project assignments.',
            steps: ['Navigate to User Management.', 'Select role filter: "Tester."', 'Select project filter: "Project Alpha."', 'Verify filtered results.', 'Navigate to page 2 of results.'],
            expectedResults: ['User list loads.', 'Role filter applied.', 'Project filter applied.', 'Only users with role "Tester" in "Project Alpha" are displayed.', 'Page 2 loads with additional matching users; pagination controls work correctly.'],
            testData: 'Role: Tester, Project: Project Alpha.'
          },
          {
            id: 'TC-2.1.2-3',
            title: 'Search returns no results',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Admin is logged in. No user named "Zzyzzyva" exists.',
            steps: ['Enter "Zzyzzyva" in the search field.', 'Click Search.'],
            expectedResults: ['Search term entered.', 'Empty state displayed: "No users found matching your search criteria." Result count shows 0.'],
            testData: 'Search term: "Zzyzzyva".'
          }
          ]
        },
        {
          id: 'US-2.1.3',
          story: 'As an admin, I want to update user details and roles so that user access stays current',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Edit user info, reassign roles, change project access',
          testCases: [
          {
            id: 'TC-2.1.3-1',
            title: 'Update user role and project assignment',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Admin is logged in. User "Jane Doe" exists with role "Tester" on "Project Alpha."',
            steps: ['Navigate to User Management and click on "Jane Doe."', 'Change role from "Tester" to "Lead Tester."', 'Add "Project Beta" to project assignments.', 'Click "Save."', 'Verify changes on the user detail page.'],
            expectedResults: ['User detail/edit page loads with current information.', 'Role dropdown allows selection of "Lead Tester."', '"Project Beta" is added to the project list.', 'Changes are saved; success message displayed.', 'User detail shows role "Lead Tester" and projects "Project Alpha, Project Beta."'],
            testData: 'New role: Lead Tester, Additional project: Project Beta.'
          },
          {
            id: 'TC-2.1.3-2',
            title: 'Update user email to an already-existing email',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Admin is logged in. Users "Jane Doe" (`jane@corp.com`) and "John Smith" (`john@corp.com`) both exist.',
            steps: ['Open "Jane Doe" for editing.', 'Change email to `john@corp.com`.', 'Click "Save."'],
            expectedResults: ['Edit form loads.', 'Email field updated.', 'Error: "This email is already associated with another user." Changes are not saved.'],
            testData: 'Duplicate email: `john@corp.com`.'
          }
          ]
        },
        {
          id: 'US-2.1.4',
          story: 'As an admin, I want to deactivate/delete users with dependency checking so that no data is orphaned',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Check user dependencies before deletion, soft delete',
          testCases: [
          {
            id: 'TC-2.1.4-1',
            title: 'Deactivate user with no dependencies',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Admin is logged in. User "Temp User" has no test cases, requirements, or active assignments.',
            steps: ['Navigate to User Management and select "Temp User."', 'Click "Deactivate User."', 'Confirm the deactivation in the dialog.', 'Verify user status.'],
            expectedResults: ['User detail loads.', 'Deactivation prompt appears.', 'Deactivation confirmed.', 'User status changes to "Inactive"; user cannot log in; user data is preserved (soft delete); success message displayed.'],
            testData: 'User: Temp User.'
          },
          {
            id: 'TC-2.1.4-2',
            title: 'Delete user with dependencies shows warning',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Admin is logged in. User "Active Tester" is the author of 15 test cases and assigned to 3 execution plans.',
            steps: ['Navigate to User Management and select "Active Tester."', 'Click "Delete User."', 'Review the dependency warning.'],
            expectedResults: ['User detail loads.', 'Dependency check is performed.', 'Warning displayed: "This user has dependencies: 15 test cases (author), 3 execution plan assignments. Please reassign these before deletion." Delete is blocked until dependencies are resolved.'],
            testData: 'User with 15 authored test cases, 3 execution plan assignments.'
          }
          ]
        },
        {
          id: 'US-2.1.5',
          story: 'As an admin, I want to bulk update users so that I can manage many users efficiently',
          priority: 'P2',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Multi-select users, apply bulk role/project changes',
          testCases: [
          {
            id: 'TC-2.1.5-1',
            title: 'Bulk update role for multiple users',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Admin is logged in. 5 users with role "Tester" exist.',
            steps: ['Navigate to User Management.', 'Select the checkboxes for 5 users.', 'Click "Bulk Actions" > "Change Role."', 'Select new role: "Senior Tester."', 'Click "Apply."'],
            expectedResults: ['User list loads.', 'Five users are selected; selection count shows "5 selected."', 'Bulk action menu opens with role change option.', 'New role is selected.', 'All 5 users are updated to "Senior Tester"; success message: "5 users updated successfully."'],
            testData: '5 users, New role: Senior Tester.'
          },
          {
            id: 'TC-2.1.5-2',
            title: 'Bulk update with no users selected',
            type: 'Edge Case',
            priority: 'P2',
            preconditions: 'Admin is logged in.',
            steps: ['Navigate to User Management.', 'Without selecting any users, click "Bulk Actions."'],
            expectedResults: ['User list loads.', '"Bulk Actions" button is disabled or grayed out; tooltip: "Select at least one user to perform bulk actions."'],
            testData: 'N/A.'
          }
          ]
        },
        {
          id: 'US-2.1.6',
          story: 'As an admin, I want to resend user invitations so that pending users can complete signup',
          priority: 'P2',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Resend invite email with new token',
          testCases: [
          {
            id: 'TC-2.1.6-1',
            title: 'Resend invitation to pending user',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Admin is logged in. User "Pending User" has status "Pending" (invitation not yet accepted).',
            steps: ['Navigate to User Management and find "Pending User."', 'Click "Resend Invitation."', 'Check the user\'s email inbox.'],
            expectedResults: ['User is listed with "Pending" status badge.', 'Resend action triggers; success message: "Invitation resent."', 'New invitation email is received with a fresh token (old token is invalidated).'],
            testData: 'Pending user email.'
          },
          {
            id: 'TC-2.1.6-2',
            title: 'Resend invitation not available for active user',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Admin is logged in. User "Active User" has status "Active."',
            steps: ['Navigate to User Management and find "Active User."', 'Look for "Resend Invitation" option.'],
            expectedResults: ['User is listed with "Active" status.', '"Resend Invitation" option is not available (hidden or disabled) for active users.'],
            testData: 'N/A.'
          }
          ]
        },
        {
          id: 'US-2.1.7',
          story: 'As a user, I want to upload and manage my profile image so that my identity is visible',
          priority: 'P3',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Profile image upload, remove, display in UI',
          testCases: [
          {
            id: 'TC-2.1.7-1',
            title: 'Upload profile image successfully',
            type: 'Positive',
            priority: 'P3',
            preconditions: 'User is logged in. No profile image currently set.',
            steps: ['Navigate to Profile Settings.', 'Click "Upload Photo."', 'Select a valid JPEG image (500KB, 200x200px).', 'Click "Save."', 'Navigate to a page where the profile image is displayed (e.g., top-right avatar).'],
            expectedResults: ['Profile settings page loads with default avatar.', 'File picker opens.', 'Image is selected and preview is shown.', 'Image is uploaded and saved; success message displayed.', 'Profile image is displayed in the avatar area across the UI.'],
            testData: 'JPEG image, 500KB, 200x200px.'
          },
          {
            id: 'TC-2.1.7-2',
            title: 'Upload fails with unsupported file type',
            type: 'Negative',
            priority: 'P3',
            preconditions: 'User is logged in.',
            steps: ['Navigate to Profile Settings.', 'Click "Upload Photo."', 'Select a `.exe` file.'],
            expectedResults: ['Profile page loads.', 'File picker opens.', 'File is rejected: "Unsupported file type. Please upload a JPEG, PNG, or GIF image." Upload is blocked.'],
            testData: 'File: `malware.exe`.'
          }
          ]
        },
        {
          id: 'US-2.1.8',
          story: 'As an admin, I want to import users from Excel so that bulk onboarding is efficient',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Validate Excel format via ExcelJS, preview data, import with error reporting',
          testCases: [
          {
            id: 'TC-2.1.8-1',
            title: 'Import users from valid Excel file',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Admin is logged in. Excel file with 10 valid user records prepared (columns: FirstName, LastName, Email, Role).',
            steps: ['Navigate to User Management > Import Users.', 'Upload the prepared Excel file.', 'Review the preview showing parsed data.', 'Click "Import."'],
            expectedResults: ['Import page loads.', 'File is uploaded and parsed via ExcelJS.', 'Preview table shows 10 rows with all fields correctly mapped; validation column shows "Valid" for all.', 'All 10 users are created; success message: "10 users imported successfully." Invitation emails are sent.'],
            testData: 'Excel with 10 users: columns FirstName, LastName, Email, Role.'
          },
          {
            id: 'TC-2.1.8-2',
            title: 'Import Excel with validation errors',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Admin is logged in. Excel file contains 5 rows: 3 valid, 2 with errors (missing email in row 3, duplicate email in row 5).',
            steps: ['Upload the Excel file with mixed valid/invalid data.', 'Review the preview.', 'Attempt to import.'],
            expectedResults: ['File is parsed.', 'Preview shows 3 rows as "Valid" and 2 rows with errors: Row 3 "Email is required," Row 5 "Email already exists." Error rows highlighted in red.', 'User can import valid rows only or fix errors. If importing valid only, 3 users created; error report generated for 2 failed rows.'],
            testData: 'Excel with 5 rows, 2 containing errors.'
          }
          ]
        },
        {
          id: 'US-2.1.9',
          story: 'As an admin, I want to export users to Excel so that I can report on user data',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Export all users with roles and project assignments',
          testCases: [
          {
            id: 'TC-2.1.9-1',
            title: 'Export all users to Excel',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Admin is logged in. Organization has 25 users.',
            steps: ['Navigate to User Management.', 'Click "Export to Excel."', 'Open the downloaded file.'],
            expectedResults: ['User list loads.', 'Excel file downloads (`.xlsx` format).', 'File contains 25 rows of user data with columns: Name, Email, Role, Project Assignments, Status, Created Date. Data matches the UI.'],
            testData: '25 users in the organization.'
          },
          {
            id: 'TC-2.1.9-2',
            title: 'Export filtered users to Excel',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Admin is logged in. Filter applied to show only "Tester" role users (8 users).',
            steps: ['Apply role filter: "Tester."', 'Click "Export to Excel."', 'Open the downloaded file.'],
            expectedResults: ['Filtered list shows 8 users.', 'Excel file downloads.', 'File contains only 8 rows matching the applied filter.'],
            testData: 'Role filter: Tester, Expected count: 8.'
          }
          ]
        }
        ]
      },
      {
        id: '2.2',
        title: 'Role & Permission Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-2.2.1',
          story: 'As an admin, I want to create custom roles with specific privileges so that access is granular',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Define role name, description, assign privileges from 25+ privilege list',
          testCases: [
          {
            id: 'TC-2.2.1-1',
            title: 'Create a custom role with selected privileges',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Admin is logged in with role management privileges.',
            steps: ['Navigate to Settings > Roles & Permissions.', 'Click "Create Role."', 'Enter role name: "QA Lead", description: "Lead tester with elevated permissions."', 'Select privileges: View Test Cases, Create Test Cases, Edit Test Cases, Execute Tests, View Reports, Manage Test Plans.', 'Click "Save."'],
            expectedResults: ['Roles page loads with existing roles listed.', 'Create role form opens.', 'Name and description accepted.', 'Privileges are selectable from a checklist of 25+ options; 6 privileges selected.', 'Role "QA Lead" is created; success message displayed; role appears in the list.'],
            testData: 'Role name: QA Lead, 6 privileges selected.'
          },
          {
            id: 'TC-2.2.1-2',
            title: 'Create role fails with duplicate name',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Role "QA Lead" already exists.',
            steps: ['Click "Create Role."', 'Enter role name: "QA Lead."', 'Click "Save."'],
            expectedResults: ['Create form opens.', 'Name entered.', 'Error: "A role with this name already exists." Role is not created.'],
            testData: 'Duplicate role name: QA Lead.'
          },
          {
            id: 'TC-2.2.1-3',
            title: 'Create role with no privileges selected',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Admin is logged in.',
            steps: ['Click "Create Role."', 'Enter role name: "Empty Role."', 'Do not select any privileges.', 'Click "Save."'],
            expectedResults: ['Create form opens.', 'Name entered.', 'No privileges checked.', 'Warning: "At least one privilege must be selected." Role is not created.'],
            testData: 'Role name: Empty Role, Privileges: none.'
          }
          ]
        },
        {
          id: 'US-2.2.2',
          story: 'As an admin, I want to assign roles to users per project so that users have project-specific access',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'User-Project-Role mapping, different roles per project',
          testCases: [
          {
            id: 'TC-2.2.2-1',
            title: 'Assign different roles to same user across projects',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Admin is logged in. User "Jane Doe" exists. Projects "Alpha" and "Beta" exist. Roles "Tester" and "QA Lead" exist.',
            steps: ['Navigate to User Management > "Jane Doe" > Project Assignments.', 'Assign role "Tester" to project "Alpha."', 'Assign role "QA Lead" to project "Beta."', 'Save assignments.', 'Verify Jane\'s role when switching between projects.'],
            expectedResults: ['Project assignment section loads.', 'Tester role mapped to Alpha.', 'QA Lead role mapped to Beta.', 'Both mappings saved; success message displayed.', 'In project Alpha, Jane has Tester privileges; in project Beta, Jane has QA Lead privileges.'],
            testData: 'User: Jane Doe, Alpha: Tester, Beta: QA Lead.'
          },
          {
            id: 'TC-2.2.2-2',
            title: 'Remove project role assignment',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User "Jane Doe" has role "Tester" on project "Alpha."',
            steps: ['Navigate to Jane Doe\'s project assignments.', 'Remove the role assignment for project "Alpha."', 'Save.', 'Verify Jane can no longer access project Alpha.'],
            expectedResults: ['Assignments load.', 'Alpha assignment is removed.', 'Changes saved.', 'Jane no longer sees project Alpha in her project list; accessing Alpha resources returns 403 Forbidden.'],
            testData: 'User: Jane Doe, Project: Alpha.'
          }
          ]
        },
        {
          id: 'US-2.2.3',
          story: 'As a system, I want to enforce privilege-based route protection so that unauthorized access is blocked',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'AuthGuard + checkUserPrivilege.js checks privileges before rendering modules',
          testCases: [
          {
            id: 'TC-2.2.3-1',
            title: 'User with privilege can access the module',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User "Jane Doe" has the "View Test Cases" privilege for the current project.',
            steps: ['Log in as Jane Doe.', 'Navigate to the Test Cases module.'],
            expectedResults: ['Login succeeds.', 'Test Cases module loads; test case list is displayed; AuthGuard and privilege check pass.'],
            testData: 'User: Jane Doe with "View Test Cases" privilege.'
          },
          {
            id: 'TC-2.2.3-2',
            title: 'User without privilege is blocked from module',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'User "John Viewer" has only "View Dashboard" privilege; no test case privileges.',
            steps: ['Log in as John Viewer.', 'Attempt to navigate to Test Cases module via URL: `/project/1/test-cases`.', 'Attempt to call the test cases API directly.'],
            expectedResults: ['Login succeeds.', 'Navigation menu does not show "Test Cases"; accessing the URL directly shows "Access Denied" or redirects to dashboard.', 'API returns 403 Forbidden: "Insufficient privileges."'],
            testData: 'User: John Viewer, no test case privileges.'
          }
          ]
        },
        {
          id: 'US-2.2.4',
          story: 'As an admin, I want to set a default role for new users so that onboarding is streamlined',
          priority: 'P2',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Default role auto-assigned when user is created',
          testCases: [
          {
            id: 'TC-2.2.4-1',
            title: 'New user receives default role',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Admin has set "Tester" as the default role for the organization.',
            steps: ['Create a new user without explicitly selecting a role.', 'View the new user\'s profile.'],
            expectedResults: ['User is created.', 'User profile shows role "Tester" auto-assigned as the default.'],
            testData: 'Default role: Tester.'
          },
          {
            id: 'TC-2.2.4-2',
            title: 'Explicit role overrides default',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Default role is "Tester."',
            steps: ['Create a new user and explicitly select role "QA Lead."', 'View the new user\'s profile.'],
            expectedResults: ['User created with explicit role.', 'User has role "QA Lead," not the default "Tester."'],
            testData: 'Default: Tester, Assigned: QA Lead.'
          }
          ]
        },
        {
          id: 'US-2.2.5',
          story: 'As an admin, I want to view and manage role assignments across projects so that I have visibility into access',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Project-user-role matrix view',
          testCases: [
          {
            id: 'TC-2.2.5-1',
            title: 'View project-user-role matrix',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Admin is logged in. 3 projects exist with 10+ users assigned across them.',
            steps: ['Navigate to Settings > Role Assignments Matrix.', 'View the matrix displaying projects as columns and users as rows.', 'Filter by a specific project.'],
            expectedResults: ['Matrix view loads.', 'Each cell shows the user\'s role for that project; empty cells indicate no assignment.', 'Matrix filters to show only the selected project column with all assigned users and their roles.'],
            testData: '3 projects, 10+ users.'
          },
          {
            id: 'TC-2.2.5-2',
            title: 'Edit role from matrix view',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Admin is viewing the role matrix. User "Jane Doe" has "Tester" role on project "Alpha."',
            steps: ['Click on the cell for Jane Doe / Project Alpha.', 'Change the role from "Tester" to "QA Lead."', 'Save.'],
            expectedResults: ['Cell becomes editable or a dropdown appears.', 'Role changed to "QA Lead."', 'Matrix updates to show "QA Lead" for Jane Doe / Project Alpha; change is persisted.'],
            testData: 'User: Jane Doe, Project: Alpha, New role: QA Lead.'
          }
          ]
        }
        ]
      },
      {
        id: '2.3',
        title: 'Team Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-2.3.1',
          story: 'As an admin, I want to create teams with members so that collaboration is organized',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Create team with name, description, assign members',
          testCases: [
          {
            id: 'TC-2.3.1-1',
            title: 'Create team with members',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Admin is logged in. Users Jane Doe, John Smith, and Bob Tester exist.',
            steps: ['Navigate to Team Management > Create Team.', 'Enter team name: "Automation Team", description: "Responsible for automation testing."', 'Add members: Jane Doe, John Smith, Bob Tester.', 'Click "Create."'],
            expectedResults: ['Create team form loads.', 'Name and description accepted.', 'Members are searchable and added; member count shows 3.', 'Team "Automation Team" is created with 3 members; success message displayed; team appears in the list.'],
            testData: 'Team: Automation Team, Members: Jane Doe, John Smith, Bob Tester.'
          },
          {
            id: 'TC-2.3.1-2',
            title: 'Create team with duplicate name',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Team "Automation Team" already exists.',
            steps: ['Navigate to Create Team.', 'Enter team name: "Automation Team."', 'Click "Create."'],
            expectedResults: ['Form loads.', 'Name entered.', 'Error: "A team with this name already exists." Team is not created.'],
            testData: 'Duplicate name: Automation Team.'
          }
          ]
        },
        {
          id: 'US-2.3.2',
          story: 'As an admin, I want to add/remove users from teams so that team composition stays current',
          priority: 'P1',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Add/remove members, validate user status before adding',
          testCases: [
          {
            id: 'TC-2.3.2-1',
            title: 'Add active user to team',
            type: 'Positive',
            priority: 'P1',
            preconditions: '"Automation Team" exists. User "Alice Active" has status "Active" and is not a member.',
            steps: ['Navigate to "Automation Team" details.', 'Click "Add Member."', 'Search for "Alice Active" and select her.', 'Click "Add."'],
            expectedResults: ['Team detail page loads with current members.', 'Add member dialog opens.', 'Alice is found and selected.', 'Alice is added to the team; member list updates; count increments.'],
            testData: 'User: Alice Active.'
          },
          {
            id: 'TC-2.3.2-2',
            title: 'Cannot add inactive user to team',
            type: 'Negative',
            priority: 'P1',
            preconditions: '"Automation Team" exists. User "Deactivated User" has status "Inactive."',
            steps: ['Open "Automation Team" and click "Add Member."', 'Search for "Deactivated User."'],
            expectedResults: ['Add member dialog opens.', '"Deactivated User" does not appear in search results, or appears grayed out with label "Inactive - cannot be added."'],
            testData: 'User: Deactivated User (Inactive).'
          },
          {
            id: 'TC-2.3.2-3',
            title: 'Remove user from team',
            type: 'Positive',
            priority: 'P1',
            preconditions: '"Automation Team" has member "Bob Tester."',
            steps: ['Navigate to "Automation Team" details.', 'Click "Remove" next to "Bob Tester."', 'Confirm removal.'],
            expectedResults: ['Team detail shows Bob Tester.', 'Confirmation dialog appears: "Remove Bob Tester from Automation Team?"', 'Bob is removed; member list updates; count decrements. Bob\'s user account is unaffected.'],
            testData: 'User: Bob Tester.'
          }
          ]
        },
        {
          id: 'US-2.3.3',
          story: 'As an admin, I want to search teams so that I can find specific teams',
          priority: 'P2',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Search by name, member, filter by project',
          testCases: [
          {
            id: 'TC-2.3.3-1',
            title: 'Search team by name',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Teams "Automation Team", "Performance Team", "API Team" exist.',
            steps: ['Navigate to Team Management.', 'Enter "Auto" in the search field.'],
            expectedResults: ['All teams listed.', 'Results filtered to show "Automation Team"; other teams are hidden.'],
            testData: 'Search: "Auto".'
          },
          {
            id: 'TC-2.3.3-2',
            title: 'Search team by member name',
            type: 'Positive',
            priority: 'P2',
            preconditions: '"Jane Doe" is a member of "Automation Team" only.',
            steps: ['Navigate to Team Management.', 'Enter "Jane Doe" in the search/filter field or use a member filter.'],
            expectedResults: ['Teams listed.', 'Results show "Automation Team" (contains Jane Doe); other teams without Jane are filtered out.'],
            testData: 'Search by member: Jane Doe.'
          }
          ]
        }
        ]
      },
      {
        id: '2.4',
        title: 'Business Unit Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-2.4.1',
          story: 'As an admin, I want to create business unit hierarchies so that the organization structure is reflected',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Create BU with parent-child relationships',
          testCases: [
          {
            id: 'TC-2.4.1-1',
            title: 'Create parent and child business units',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Admin is logged in. No business units exist.',
            steps: ['Navigate to Organization > Business Units.', 'Create a root BU: "Engineering."', 'Under "Engineering," create a child BU: "QA Department."', 'Under "QA Department," create a child BU: "Automation Team."', 'View the hierarchy tree.'],
            expectedResults: ['Business Units page loads.', '"Engineering" is created as a root node.', '"QA Department" is created as a child of "Engineering."', '"Automation Team" is created as a child of "QA Department."', 'Hierarchy displays: Engineering > QA Department > Automation Team in a tree structure.'],
            testData: 'BU hierarchy: Engineering > QA Department > Automation Team.'
          },
          {
            id: 'TC-2.4.1-2',
            title: 'Prevent circular parent-child relationship',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Hierarchy: Engineering > QA Department exists.',
            steps: ['Edit "Engineering" BU.', 'Attempt to set its parent to "QA Department."'],
            expectedResults: ['Edit form loads.', 'Error: "Cannot set a child business unit as the parent. This would create a circular reference." Change is blocked.'],
            testData: 'Attempting to set child as parent.'
          }
          ]
        },
        {
          id: 'US-2.4.2',
          story: 'As a user, I want to view projects scoped to my business unit so that I see relevant data',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'BU filter on project list, dashboard scoped to BU',
          testCases: [
          {
            id: 'TC-2.4.2-1',
            title: 'Project list filtered by business unit',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User belongs to BU "QA Department." Projects "Alpha" (QA Department) and "Gamma" (Sales) exist.',
            steps: ['Log in as user in "QA Department."', 'View the project list.', 'Apply BU filter: "QA Department."'],
            expectedResults: ['Login succeeds.', 'Project list loads.', 'Only "Alpha" is displayed (scoped to QA Department); "Gamma" is filtered out.'],
            testData: 'User BU: QA Department, Project Alpha: QA Department, Project Gamma: Sales.'
          },
          {
            id: 'TC-2.4.2-2',
            title: 'Dashboard scoped to business unit',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User belongs to BU "QA Department." Dashboard widgets show project metrics.',
            steps: ['Log in as user in "QA Department."', 'View the dashboard.', 'Verify metrics reflect only QA Department projects.'],
            expectedResults: ['Login succeeds.', 'Dashboard loads.', 'All widgets (test execution counts, defect counts, etc.) show data only from projects associated with "QA Department."'],
            testData: 'User BU: QA Department.'
          }
          ]
        }
        ]
      }
    ]
  },
  {
    id: 3,
    title: 'Project & Organization Management',
    description: '',
    module: 'M3: Project & Organization Management',
    status: 'EXISTING',
    priority: 'P0',
    totalSP: 62,
    features: [
      {
        id: '3.1',
        title: 'Project Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-3.1.1',
          story: 'As an admin, I want to create projects with settings so that testing work is organized',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Project name, description, general settings, user assignment',
          testCases: [
          {
            id: 'TC-3.1.1-1',
            title: 'Successfully create a new project',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Admin is logged in with project creation privileges.',
            steps: ['Navigate to Projects > Create New Project.', 'Enter project name: "E-Commerce Testing", description: "End-to-end testing for e-commerce platform."', 'Configure general settings (timezone, language).', 'Assign users: Jane Doe (Tester), John Smith (QA Lead).', 'Click "Create Project."'],
            expectedResults: ['Create project form loads.', 'Name and description accepted.', 'Settings configured.', 'Users assigned with roles.', 'Project is created; success message displayed; project appears in the project list; assigned users can see it.'],
            testData: 'Project name: E-Commerce Testing, Users: Jane Doe, John Smith.'
          },
          {
            id: 'TC-3.1.1-2',
            title: 'Create project with duplicate name',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Project "E-Commerce Testing" already exists.',
            steps: ['Navigate to Create New Project.', 'Enter project name: "E-Commerce Testing."', 'Click "Create Project."'],
            expectedResults: ['Form loads.', 'Name entered.', 'Error: "A project with this name already exists." Project is not created.'],
            testData: 'Duplicate name: E-Commerce Testing.'
          },
          {
            id: 'TC-3.1.1-3',
            title: 'Create project with empty name',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Admin is logged in.',
            steps: ['Navigate to Create New Project.', 'Leave the project name field empty.', 'Click "Create Project."'],
            expectedResults: ['Form loads.', 'Name field is empty.', 'Validation error: "Project name is required." Project is not created.'],
            testData: 'Project name: (empty).'
          }
          ]
        },
        {
          id: 'US-3.1.2',
          story: 'As an admin, I want to configure project settings (object recognition, video capture, report expiry, flaky threshold)',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Each setting saved per project, affects downstream behavior',
          testCases: [
          {
            id: 'TC-3.1.2-1',
            title: 'Configure project-level settings',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Admin is logged in. Project "E-Commerce Testing" exists.',
            steps: ['Navigate to Project Settings for "E-Commerce Testing."', 'Enable object recognition with confidence threshold: 85%.', 'Enable video capture for test executions.', 'Set report expiry to 30 days.', 'Set flaky test threshold to 3 retries.', 'Click "Save Settings."'],
            expectedResults: ['Project settings page loads with current values.', 'Object recognition enabled; threshold set to 85%.', 'Video capture toggle is ON.', 'Report expiry set to 30.', 'Flaky threshold set to 3.', 'All settings saved; success message; settings persist on page reload.'],
            testData: 'Object recognition: 85%, Video: enabled, Report expiry: 30 days, Flaky threshold: 3.'
          },
          {
            id: 'TC-3.1.2-2',
            title: 'Settings are project-scoped and independent',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Two projects exist: "Project A" and "Project B."',
            steps: ['Set video capture to ON for Project A.', 'Set video capture to OFF for Project B.', 'Verify each project\'s settings independently.'],
            expectedResults: ['Project A: video capture ON.', 'Project B: video capture OFF.', 'Each project retains its own settings; changing one does not affect the other.'],
            testData: 'Two projects with different settings.'
          }
          ]
        },
        {
          id: 'US-3.1.3',
          story: 'As an admin, I want to assign users to projects so that they have access to project resources',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'User-project mapping with role assignment',
          testCases: [
          {
            id: 'TC-3.1.3-1',
            title: 'Assign users to project with roles',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Project "E-Commerce Testing" exists. Users Jane, John, Bob exist.',
            steps: ['Navigate to Project Settings > Team Members.', 'Click "Add Members."', 'Search and add Jane Doe with role "Tester."', 'Search and add John Smith with role "QA Lead."', 'Save.'],
            expectedResults: ['Team members section loads.', 'Add members dialog opens.', 'Jane added as Tester.', 'John added as QA Lead.', 'Both users appear in the project\'s team list; they can now access the project.'],
            testData: 'Jane: Tester, John: QA Lead.'
          },
          {
            id: 'TC-3.1.3-2',
            title: 'User without project assignment cannot access project',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'User "Bob Tester" is not assigned to project "E-Commerce Testing."',
            steps: ['Log in as Bob Tester.', 'Attempt to access "E-Commerce Testing" via the project switcher.', 'Attempt to access project resources via direct URL.'],
            expectedResults: ['Login succeeds.', '"E-Commerce Testing" does not appear in Bob\'s project list.', 'Direct URL access returns 403 Forbidden: "You do not have access to this project."'],
            testData: 'User: Bob Tester, Project: E-Commerce Testing.'
          }
          ]
        },
        {
          id: 'US-3.1.4',
          story: 'As an admin, I want to clone projects so that similar projects can be created quickly',
          priority: 'P2',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Deep clone of project settings, modules, configurations',
          testCases: [
          {
            id: 'TC-3.1.4-1',
            title: 'Clone project with all settings',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Source project "E-Commerce Testing" exists with settings, modules, custom fields, and configurations.',
            steps: ['Navigate to Project Management.', 'Select "E-Commerce Testing" and click "Clone Project."', 'Enter new project name: "E-Commerce Testing v2."', 'Select what to clone: settings, modules, custom fields.', 'Click "Clone."'],
            expectedResults: ['Project list loads.', 'Clone dialog opens.', 'New name accepted.', 'Clone options selected.', 'New project "E-Commerce Testing v2" is created with identical settings, module hierarchy, and custom field configurations; user assignments are NOT cloned (security); success message displayed.'],
            testData: 'Source: E-Commerce Testing, Clone name: E-Commerce Testing v2.'
          },
          {
            id: 'TC-3.1.4-2',
            title: 'Clone project with duplicate name',
            type: 'Negative',
            priority: 'P2',
            preconditions: 'Project "E-Commerce Testing" exists.',
            steps: ['Clone "E-Commerce Testing" with the same name "E-Commerce Testing."'],
            expectedResults: ['Error: "A project with this name already exists. Please choose a different name."'],
            testData: 'Clone name: E-Commerce Testing (duplicate).'
          }
          ]
        },
        {
          id: 'US-3.1.5',
          story: 'As an admin, I want to archive/delete projects so that inactive projects are cleaned up',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Soft delete with dependency check, data retention',
          testCases: [
          {
            id: 'TC-3.1.5-1',
            title: 'Archive a project',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Admin is logged in. Project "Old Project" has no active executions.',
            steps: ['Navigate to Project Management.', 'Select "Old Project" and click "Archive."', 'Confirm archival.', 'Verify the project is no longer visible in the active project list.', 'Verify archived project is accessible via "Archived Projects" filter.'],
            expectedResults: ['Project list loads.', 'Archive confirmation dialog appears.', 'Archival confirmed.', '"Old Project" is removed from the active list.', 'Project is visible under "Archived Projects"; all data is retained (soft delete); project can be restored.'],
            testData: 'Project: Old Project.'
          },
          {
            id: 'TC-3.1.5-2',
            title: 'Delete project with active dependencies warns admin',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Project "Active Project" has 50 test cases, 10 execution plans, and 5 active users.',
            steps: ['Select "Active Project" and click "Delete."', 'Review the dependency warning.'],
            expectedResults: ['Dependency check runs.', 'Warning: "This project has 50 test cases, 10 execution plans, and 5 assigned users. Archiving is recommended instead of deletion. Proceed with deletion?" Admin must explicitly confirm.'],
            testData: 'Project with active dependencies.'
          }
          ]
        },
        {
          id: 'US-3.1.6',
          story: 'As a user, I want to search and switch between projects so that I can work across projects',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Project switcher in UI, search by name',
          testCases: [
          {
            id: 'TC-3.1.6-1',
            title: 'Switch between projects via project switcher',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in and assigned to projects "Alpha" and "Beta."',
            steps: ['Click the project switcher dropdown in the header.', 'Verify both projects are listed.', 'Select "Beta."', 'Verify the UI context switches to Beta.'],
            expectedResults: ['Dropdown opens showing assigned projects.', '"Alpha" and "Beta" are both listed.', '"Beta" is selected.', 'All UI components (navigation, data, breadcrumbs) update to reflect project "Beta"; current project indicator shows "Beta."'],
            testData: 'Projects: Alpha, Beta.'
          },
          {
            id: 'TC-3.1.6-2',
            title: 'Search projects in the switcher',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is assigned to 20 projects.',
            steps: ['Click the project switcher dropdown.', 'Type "Commerce" in the search field.', 'Verify filtered results.'],
            expectedResults: ['Dropdown opens with all 20 projects.', 'Search field accepts input.', 'Only projects containing "Commerce" in their name are shown; others are filtered out.'],
            testData: 'Search: "Commerce".'
          }
          ]
        }
        ]
      },
      {
        id: '3.2',
        title: 'Module Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-3.2.1',
          story: 'As a user, I want to create modules and sub-modules so that test cases and requirements are organized',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Hierarchical module tree with unlimited nesting',
          testCases: [
          {
            id: 'TC-3.2.1-1',
            title: 'Create hierarchical module structure',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in with module management privileges. Project "Alpha" is selected.',
            steps: ['Navigate to Modules.', 'Create root module: "Login Module."', 'Under "Login Module," create sub-module: "Email Login."', 'Under "Email Login," create sub-module: "Validation Tests."', 'Verify the tree structure.'],
            expectedResults: ['Module management page loads.', '"Login Module" created at root level.', '"Email Login" created as child of "Login Module."', '"Validation Tests" created as child of "Email Login."', 'Tree displays: Login Module > Email Login > Validation Tests with proper indentation.'],
            testData: 'Modules: Login Module > Email Login > Validation Tests.'
          },
          {
            id: 'TC-3.2.1-2',
            title: 'Create module with duplicate name at same level',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Module "Login Module" exists at root level.',
            steps: ['Attempt to create another root module named "Login Module."'],
            expectedResults: ['Error: "A module with this name already exists at this level." Module is not created.'],
            testData: 'Duplicate name: Login Module.'
          },
          {
            id: 'TC-3.2.1-3',
            title: 'Create deeply nested modules',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'User has module management privileges.',
            steps: ['Create a module hierarchy 10 levels deep (Level1 > Level2 > ... > Level10).', 'Verify the tree renders correctly.'],
            expectedResults: ['All 10 levels are created successfully.', 'Tree renders with proper nesting; all levels are expandable/collapsible; no UI overflow or truncation issues.'],
            testData: '10-level nested module hierarchy.'
          }
          ]
        },
        {
          id: 'US-3.2.2',
          story: 'As a user, I want to move/reorder modules so that the structure can evolve',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Drag-and-drop reordering, parent reassignment',
          testCases: [
          {
            id: 'TC-3.2.2-1',
            title: 'Drag and drop to reorder modules',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Three sibling modules exist at root: "Module A", "Module B", "Module C" (in that order).',
            steps: ['Navigate to Modules.', 'Drag "Module C" above "Module A."', 'Verify the new order.'],
            expectedResults: ['Module tree loads with A, B, C order.', 'Drag and drop interaction works smoothly.', 'New order: Module C, Module A, Module B. Order is persisted on page reload.'],
            testData: 'Three modules: A, B, C.'
          },
          {
            id: 'TC-3.2.2-2',
            title: 'Move module to a different parent',
            type: 'Positive',
            priority: 'P1',
            preconditions: '"Validation Tests" is a child of "Login Module." "Registration Module" exists separately.',
            steps: ['Drag "Validation Tests" from under "Login Module" to under "Registration Module."', 'Verify the hierarchy update.'],
            expectedResults: ['Drag and drop moves "Validation Tests."', '"Validation Tests" now appears under "Registration Module" and is no longer under "Login Module." All test cases assigned to the module retain their assignment.'],
            testData: 'Source parent: Login Module, Target parent: Registration Module.'
          }
          ]
        },
        {
          id: 'US-3.2.3',
          story: 'As a user, I want to import/export module structures so that modules can be shared across projects',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Excel import/export of module hierarchy',
          testCases: [
          {
            id: 'TC-3.2.3-1',
            title: 'Export module structure to Excel',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Project has a module hierarchy: Login > Email Login, Login > SSO Login, Registration > Form Validation.',
            steps: ['Navigate to Modules.', 'Click "Export Modules."', 'Open the downloaded Excel file.'],
            expectedResults: ['Module tree loads.', 'Excel file downloads.', 'Excel contains columns: Module Name, Parent Module, Level, Description. Hierarchy is correctly represented.'],
            testData: 'Module hierarchy with 4 modules.'
          },
          {
            id: 'TC-3.2.3-2',
            title: 'Import module structure from Excel',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Target project has no modules. Valid Excel file with module hierarchy is prepared.',
            steps: ['Navigate to Modules > Import.', 'Upload the Excel file.', 'Preview the import.', 'Click "Import."'],
            expectedResults: ['Import dialog opens.', 'File is parsed.', 'Preview shows the module hierarchy to be created.', 'Modules are created with correct parent-child relationships; success message displayed.'],
            testData: 'Excel with module hierarchy.'
          }
          ]
        },
        {
          id: 'US-3.2.4',
          story: 'As a user, I want to select modules via a dropdown tree so that I can assign entities to modules',
          priority: 'P1',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Reusable module dropdown component across all entities',
          testCases: [
          {
            id: 'TC-3.2.4-1',
            title: 'Module dropdown tree in test case creation',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Modules exist: Login > Email Login, Login > SSO Login. User is creating a test case.',
            steps: ['Navigate to Create Test Case.', 'Click the "Module" dropdown.', 'Expand "Login" in the dropdown tree.', 'Select "Email Login."'],
            expectedResults: ['Test case form loads.', 'Module dropdown opens showing a hierarchical tree.', '"Login" node expands to show "Email Login" and "SSO Login."', '"Email Login" is selected; dropdown closes showing "Login > Email Login" as the selected path.'],
            testData: 'Module: Login > Email Login.'
          },
          {
            id: 'TC-3.2.4-2',
            title: 'Module dropdown appears consistently across entities',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Modules are configured.',
            steps: ['Open create form for Test Case and verify module dropdown.', 'Open create form for Requirement and verify module dropdown.', 'Open create form for Defect and verify module dropdown.'],
            expectedResults: ['Module dropdown tree is present in test case form.', 'Same module dropdown tree is present in requirement form.', 'Same module dropdown tree is present in defect form. The component is consistent across all entities.'],
            testData: 'N/A.'
          }
          ]
        }
        ]
      },
      {
        id: '3.3',
        title: 'Custom Fields & Layout',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-3.3.1',
          story: 'As an admin, I want to create custom fields per entity type so that forms capture all needed data',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Text, number, dropdown, date, checkbox, rich text field types',
          testCases: [
          {
            id: 'TC-3.3.1-1',
            title: 'Create custom fields of various types',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Admin is logged in. Project exists.',
            steps: ['Navigate to Project Settings > Custom Fields > Test Case entity.', 'Add a Text field: "Environment Notes."', 'Add a Dropdown field: "Browser" with options: Chrome, Firefox, Safari, Edge.', 'Add a Date field: "Target Date."', 'Add a Checkbox field: "Automated."', 'Save all fields.'],
            expectedResults: ['Custom fields configuration page loads for Test Case entity.', 'Text field "Environment Notes" is created.', 'Dropdown field "Browser" is created with 4 options.', 'Date field "Target Date" is created.', 'Checkbox field "Automated" is created.', 'All 4 fields saved; they appear in the custom fields list; they render on the test case creation form.'],
            testData: '4 custom fields of different types.'
          },
          {
            id: 'TC-3.3.1-2',
            title: 'Create custom field with duplicate name',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Custom field "Environment Notes" already exists for Test Case entity.',
            steps: ['Attempt to add another field named "Environment Notes" for Test Case entity.'],
            expectedResults: ['Error: "A custom field with this name already exists for this entity type." Field is not created.'],
            testData: 'Duplicate field name: Environment Notes.'
          }
          ]
        },
        {
          id: 'US-3.3.2',
          story: 'As an admin, I want to configure field validation rules so that data quality is enforced',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Required, min/max length, regex, dropdown options',
          testCases: [
          {
            id: 'TC-3.3.2-1',
            title: 'Configure and enforce required field validation',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Custom text field "Environment Notes" exists.',
            steps: ['Edit "Environment Notes" field settings.', 'Set as required, minimum length: 10, maximum length: 500.', 'Save validation rules.', 'Create a test case without filling "Environment Notes."', 'Create a test case with "short" (5 chars) in "Environment Notes."', 'Create a test case with valid 50-character text.'],
            expectedResults: ['Field settings open.', 'Validation rules configured.', 'Rules saved.', 'Validation error: "Environment Notes is required."', 'Validation error: "Environment Notes must be at least 10 characters."', 'Test case created successfully.'],
            testData: 'Short text: "short", Valid text: 50 characters.'
          },
          {
            id: 'TC-3.3.2-2',
            title: 'Configure regex validation',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Custom text field "Version Number" exists.',
            steps: ['Set regex validation for "Version Number": `^\\d+\\.\\d+\\.\\d+$` (semver format).', 'Save.', 'Enter "1.2.3" in the field.', 'Enter "not-a-version" in the field.'],
            expectedResults: ['Regex rule configured.', 'Rule saved.', '"1.2.3" is accepted.', '"not-a-version" is rejected: "Version Number must match the format X.Y.Z."'],
            testData: 'Valid: "1.2.3", Invalid: "not-a-version".'
          }
          ]
        },
        {
          id: 'US-3.3.3',
          story: 'As an admin, I want to design form layouts with sections so that forms are organized',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Section ordering, field placement within sections',
          testCases: [
          {
            id: 'TC-3.3.3-1',
            title: 'Create form layout with sections',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Admin is logged in. Custom fields exist for Test Case entity.',
            steps: ['Navigate to Project Settings > Form Layout > Test Case.', 'Create section "General Information" and add fields: Title, Description, Priority.', 'Create section "Test Configuration" and add fields: Browser, Environment Notes.', 'Create section "Metadata" and add fields: Target Date, Automated.', 'Save layout.', 'Open the test case creation form and verify sections.'],
            expectedResults: ['Form layout designer loads.', '"General Information" section created with 3 fields.', '"Test Configuration" section created with 2 fields.', '"Metadata" section created with 2 fields.', 'Layout saved.', 'Test case form renders with 3 sections in the specified order, each containing the correct fields.'],
            testData: '3 sections with assigned fields.'
          },
          {
            id: 'TC-3.3.3-2',
            title: 'Reorder sections in form layout',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Form layout has sections: General, Configuration, Metadata.',
            steps: ['Drag "Metadata" section above "Configuration."', 'Save layout.', 'Open the test case form.'],
            expectedResults: ['Section is moved.', 'Layout saved.', 'Form displays sections in order: General, Metadata, Configuration.'],
            testData: 'Section reorder: Metadata before Configuration.'
          }
          ]
        },
        {
          id: 'US-3.3.4',
          story: 'As an admin, I want to control field visibility per role so that sensitive fields are hidden',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Role-based field visibility configuration',
          testCases: [
          {
            id: 'TC-3.3.4-1',
            title: 'Hide field from specific role',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Custom field "Internal Notes" exists. Roles "Tester" and "QA Lead" exist.',
            steps: ['Navigate to Custom Fields > "Internal Notes" > Visibility.', 'Set visibility: visible for "QA Lead", hidden for "Tester."', 'Save.', 'Log in as a user with "Tester" role and open a test case form.', 'Log in as a user with "QA Lead" role and open a test case form.'],
            expectedResults: ['Visibility settings load.', 'Roles configured.', 'Settings saved.', 'Tester does not see "Internal Notes" field on the form.', 'QA Lead sees "Internal Notes" field on the form.'],
            testData: 'Field: Internal Notes, Hidden for: Tester, Visible for: QA Lead.'
          },
          {
            id: 'TC-3.3.4-2',
            title: 'All roles can see field by default',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'New custom field "Public Notes" created with no visibility restrictions.',
            steps: ['Log in as Tester and verify "Public Notes" is visible.', 'Log in as QA Lead and verify "Public Notes" is visible.'],
            expectedResults: ['Tester sees "Public Notes."', 'QA Lead sees "Public Notes." Default behavior is visible to all roles.'],
            testData: 'Field: Public Notes.'
          }
          ]
        }
        ]
      },
      {
        id: '3.4',
        title: 'Client/Organization Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-3.4.1',
          story: 'As a super admin, I want to create organizations (customers) so that multi-tenancy is supported',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Create org with name, settings, admin user, license via superadmin_auth.js',
          testCases: [
          {
            id: 'TC-3.4.1-1',
            title: 'Create new organization',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Super admin is logged in via super admin portal.',
            steps: ['Navigate to Super Admin > Organizations > Create.', 'Enter org name: "Acme Corp", domain: "acme.com."', 'Enter admin user: "admin@acme.com", name: "Acme Admin."', 'Select license: "Enterprise", 50 users.', 'Click "Create Organization."'],
            expectedResults: ['Create organization form loads.', 'Org details accepted.', 'Admin user details entered.', 'License selected.', 'Organization is created; database/tenant is provisioned; admin user is created with invite sent; success message displayed.'],
            testData: 'Org: Acme Corp, Admin: admin@acme.com, License: Enterprise, 50 users.'
          },
          {
            id: 'TC-3.4.1-2',
            title: 'Create organization with duplicate domain',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Organization with domain "acme.com" already exists.',
            steps: ['Attempt to create another organization with domain "acme.com."'],
            expectedResults: ['Error: "An organization with this domain already exists." Organization is not created.'],
            testData: 'Duplicate domain: acme.com.'
          }
          ]
        },
        {
          id: 'US-3.4.2',
          story: 'As a super admin, I want to assign licenses and packages to organizations so that features are controlled',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'License count, feature package, start/end dates',
          testCases: [
          {
            id: 'TC-3.4.2-1',
            title: 'Assign license to organization',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Super admin is logged in. Organization "Acme Corp" exists.',
            steps: ['Navigate to Acme Corp > License Management.', 'Set license count: 100 users.', 'Set feature package: "Enterprise Plus" (includes AI features, advanced reporting).', 'Set license dates: start 2026-01-01, end 2026-12-31.', 'Save.'],
            expectedResults: ['License management page loads.', 'User count set to 100.', 'Package selected with feature list displayed.', 'Dates configured.', 'License saved; Acme Corp can now have up to 100 users; Enterprise Plus features are enabled.'],
            testData: 'Users: 100, Package: Enterprise Plus, Dates: 2026-01-01 to 2026-12-31.'
          },
          {
            id: 'TC-3.4.2-2',
            title: 'License user count exceeded',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Acme Corp has a license for 5 users. 5 users already exist.',
            steps: ['Log in as Acme Corp admin.', 'Attempt to create a 6th user.'],
            expectedResults: ['Login succeeds.', 'Error: "User license limit reached (5/5). Please contact your administrator to increase the license count." User is not created.'],
            testData: 'License: 5 users, Current: 5 users.'
          }
          ]
        },
        {
          id: 'US-3.4.3',
          story: 'As a super admin, I want to manage organization-level configurations so that each org is customized',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Password policies, SSO settings, notification templates per org',
          testCases: [
          {
            id: 'TC-3.4.3-1',
            title: 'Configure org-specific password policy',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Super admin is logged in. Organizations "Acme Corp" and "Beta Inc" exist.',
            steps: ['Navigate to Acme Corp > Configuration > Password Policy.', 'Set minimum password length to 12 for Acme Corp.', 'Navigate to Beta Inc > Configuration > Password Policy.', 'Set minimum password length to 8 for Beta Inc.', 'Verify policies are independent.'],
            expectedResults: ['Acme Corp config loads.', 'Min length set to 12 for Acme.', 'Beta Inc config loads.', 'Min length set to 8 for Beta.', 'Acme Corp users must have 12+ char passwords; Beta Inc users must have 8+ char passwords. Policies are organization-scoped.'],
            testData: 'Acme: min 12, Beta: min 8.'
          },
          {
            id: 'TC-3.4.3-2',
            title: 'Configure org-specific notification template',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Super admin is logged in. Acme Corp exists.',
            steps: ['Navigate to Acme Corp > Configuration > Notification Templates.', 'Customize the "Welcome Email" template with Acme Corp branding and custom text.', 'Save the template.', 'Create a new user in Acme Corp and verify the welcome email.'],
            expectedResults: ['Notification templates page loads.', 'Template editor allows customization.', 'Template saved.', 'New user receives a welcome email with Acme Corp branding and custom text.'],
            testData: 'Custom template with Acme Corp logo and text.'
          }
          ]
        }
        ]
      }
    ]
  },
  {
    id: 4,
    title: 'Requirement Management',
    description: '',
    module: 'M4: Requirement Management',
    status: 'EXISTING',
    priority: 'P0',
    totalSP: 92,
    features: [
      {
        id: '4.1',
        title: 'Epic Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-4.1.1',
          story: 'As a user, I want to create epics with title, description, and module assignment so that high-level requirements are captured',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Epic CRUD with custom fields, module linking',
          testCases: [
          {
            id: 'TC-4.1.1-1',
            title: 'Create an epic with all fields',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in with requirement management privileges. Modules exist.',
            steps: ['Navigate to Requirements > Epics > Create Epic.', 'Enter title: "User Authentication System."', 'Enter description: "Complete authentication system including SSO, LDAP, and email/password login."', 'Assign to module: "Login Module."', 'Fill in custom fields if any (e.g., Priority: High, Owner: Jane Doe).', 'Click "Create."'],
            expectedResults: ['Epic creation form loads with all fields.', 'Title accepted.', 'Description accepted (rich text editor).', 'Module assigned via dropdown tree.', 'Custom fields populated.', 'Epic is created; assigned an auto-generated ID (e.g., EP-001); appears in the epic list; success message displayed.'],
            testData: 'Title: User Authentication System, Module: Login Module.'
          },
          {
            id: 'TC-4.1.1-2',
            title: 'Create epic without required title',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'User is logged in.',
            steps: ['Navigate to Create Epic.', 'Leave title empty.', 'Click "Create."'],
            expectedResults: ['Form loads.', 'Title is empty.', 'Validation error: "Epic title is required." Epic is not created.'],
            testData: 'Title: (empty).'
          },
          {
            id: 'TC-4.1.1-3',
            title: 'Edit an existing epic',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Epic "User Authentication System" exists.',
            steps: ['Open epic "User Authentication System."', 'Update description to add new details.', 'Change module to "Security Module."', 'Click "Save."'],
            expectedResults: ['Epic detail page loads.', 'Description updated.', 'Module changed.', 'Changes saved; updated values displayed; last modified timestamp updated.'],
            testData: 'Updated module: Security Module.'
          }
          ]
        },
        {
          id: 'US-4.1.2',
          story: 'As a user, I want to track epic status and progress so that I know how work is progressing',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Status workflow, feature completion percentage',
          testCases: [
          {
            id: 'TC-4.1.2-1',
            title: 'Track epic progress via feature completion',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Epic "Auth System" exists with 4 features, 2 of which have status "Done."',
            steps: ['Open epic "Auth System."', 'View the progress section.', 'Mark a third feature as "Done."', 'Verify the progress updates.'],
            expectedResults: ['Epic detail loads.', 'Progress bar shows 50% (2/4 features done).', 'Third feature marked as Done.', 'Progress updates to 75% (3/4 features done).'],
            testData: 'Epic with 4 features, initially 2 done.'
          },
          {
            id: 'TC-4.1.2-2',
            title: 'Update epic status through workflow',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Epic "Auth System" has status "New."',
            steps: ['Open epic "Auth System."', 'Change status from "New" to "In Progress."', 'Verify status update.'],
            expectedResults: ['Epic detail loads with status "New."', 'Status dropdown allows transition to "In Progress."', 'Status updated; status history logged with timestamp and user.'],
            testData: 'Status transition: New -> In Progress.'
          }
          ]
        },
        {
          id: 'US-4.1.3',
          story: 'As a user, I want to link epics to releases and sprints so that delivery is planned',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Epic-release and epic-sprint association',
          testCases: [
          {
            id: 'TC-4.1.3-1',
            title: 'Link epic to a release',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Epic "Auth System" exists. Release "v2.0" exists.',
            steps: ['Open epic "Auth System."', 'In the "Release" field, select "v2.0."', 'Save.', 'Navigate to Release "v2.0" and verify the epic appears.'],
            expectedResults: ['Epic detail loads.', 'Release "v2.0" selected.', 'Association saved.', 'Release "v2.0" shows "Auth System" in its linked epics list.'],
            testData: 'Epic: Auth System, Release: v2.0.'
          },
          {
            id: 'TC-4.1.3-2',
            title: 'Link epic to multiple sprints',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Epic "Auth System" exists. Sprints "Sprint 1" and "Sprint 2" exist.',
            steps: ['Open epic "Auth System."', 'Add sprint link: "Sprint 1."', 'Add sprint link: "Sprint 2."', 'Save.'],
            expectedResults: ['Epic detail loads.', 'Sprint 1 linked.', 'Sprint 2 linked.', 'Both sprints associated with epic; epic appears in both sprint backlogs.'],
            testData: 'Epic: Auth System, Sprints: Sprint 1, Sprint 2.'
          }
          ]
        },
        {
          id: 'US-4.1.4',
          story: 'As a user, I want to view epic version history so that changes are auditable',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Change history with user attribution and timestamps',
          testCases: [
          {
            id: 'TC-4.1.4-1',
            title: 'View version history after edits',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Epic "Auth System" has been edited 3 times by different users.',
            steps: ['Open epic "Auth System."', 'Click "History" or "Version History" tab.', 'Review the change log.'],
            expectedResults: ['Epic detail loads.', 'Version history panel opens.', 'Three entries are displayed, each showing: timestamp, user who made the change, fields changed, old value, new value. Entries are sorted newest first.'],
            testData: 'Epic with 3 edit history entries.'
          },
          {
            id: 'TC-4.1.4-2',
            title: 'Version history shows field-level changes',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Epic "Auth System" had its status changed from "New" to "In Progress" by Jane Doe at 2026-02-19 10:30 AM.',
            steps: ['Open version history for "Auth System."', 'Locate the status change entry.'],
            expectedResults: ['History loads.', 'Entry shows: "Jane Doe changed Status from \'New\' to \'In Progress\' on Feb 19, 2026 10:30 AM."'],
            testData: 'Status change by Jane Doe.'
          }
          ]
        }
        ]
      },
      {
        id: '4.2',
        title: 'Feature Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-4.2.1',
          story: 'As a user, I want to create features under epics so that requirements are decomposed',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Feature CRUD with epic linkage, custom fields',
          testCases: [
          {
            id: 'TC-4.2.1-1',
            title: 'Create feature under an epic',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Epic "Auth System" exists. User has requirement management privileges.',
            steps: ['Navigate to Epic "Auth System."', 'Click "Add Feature."', 'Enter title: "Email/Password Login."', 'Enter description and fill custom fields.', 'Click "Create."'],
            expectedResults: ['Epic detail loads.', 'Add feature form opens with epic auto-linked.', 'Title accepted.', 'Description and custom fields filled.', 'Feature is created under "Auth System" epic; appears in the features list; auto-generated ID (e.g., FT-001).'],
            testData: 'Feature: Email/Password Login, Epic: Auth System.'
          },
          {
            id: 'TC-4.2.1-2',
            title: 'Create feature without parent epic',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'User is logged in.',
            steps: ['Navigate to Features > Create Feature.', 'Create a feature without selecting a parent epic.', 'Click "Create."'],
            expectedResults: ['Feature creation form loads.', 'Epic field is empty.', 'Feature is created as an unlinked/orphan feature (or error is shown if epic is required, depending on configuration).'],
            testData: 'Feature without epic linkage.'
          }
          ]
        },
        {
          id: 'US-4.2.2',
          story: 'As a user, I want to track feature status and user story progress so that delivery is visible',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Feature status, US completion tracking',
          testCases: [
          {
            id: 'TC-4.2.2-1',
            title: 'Track feature progress via user story completion',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Feature "Email/Password Login" has 5 user stories, 3 are "Done."',
            steps: ['Open feature "Email/Password Login."', 'View the progress indicator.', 'Mark a 4th user story as "Done."', 'Verify progress update.'],
            expectedResults: ['Feature detail loads.', 'Progress shows 60% (3/5 stories done).', 'Fourth story marked Done.', 'Progress updates to 80% (4/5 stories done).'],
            testData: 'Feature with 5 user stories, 3 initially done.'
          },
          {
            id: 'TC-4.2.2-2',
            title: 'Feature status reflects overall state',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Feature with all user stories marked "Done."',
            steps: ['Mark the last user story as "Done."', 'Check the feature status.'],
            expectedResults: ['Last story marked Done.', 'Progress shows 100%; feature status can be transitioned to "Done"; system may prompt to update feature status.'],
            testData: 'Feature at 100% completion.'
          }
          ]
        },
        {
          id: 'US-4.2.3',
          story: 'As a user, I want to version features so that requirement evolution is tracked',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Feature versioning with diff view',
          testCases: [
          {
            id: 'TC-4.2.3-1',
            title: 'Create a new version of a feature',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Feature "Email Login" exists at version 1.0.',
            steps: ['Open feature "Email Login."', 'Click "Create New Version."', 'Modify the description with updated requirements.', 'Save as version 2.0.'],
            expectedResults: ['Feature detail loads showing v1.0.', 'New version creation initiated.', 'Description updated.', 'Version 2.0 saved; both v1.0 and v2.0 are accessible; version dropdown shows available versions.'],
            testData: 'Feature: Email Login, v1.0 -> v2.0.'
          },
          {
            id: 'TC-4.2.3-2',
            title: 'View diff between feature versions',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Feature "Email Login" has versions 1.0 and 2.0 with different descriptions.',
            steps: ['Open feature "Email Login."', 'Click "Compare Versions."', 'Select v1.0 and v2.0 for comparison.'],
            expectedResults: ['Feature detail loads.', 'Version comparison dialog opens.', 'Diff view shows changes between v1.0 and v2.0: additions in green, deletions in red, unchanged text in normal color.'],
            testData: 'Two versions of Email Login feature.'
          }
          ]
        }
        ]
      },
      {
        id: '4.3',
        title: 'User Story Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-4.3.1',
          story: 'As a user, I want to create user stories with acceptance criteria so that testable requirements are defined',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'US CRUD with 5-section AC (UI, Functional, Validation, Security, Accessibility)',
          testCases: [
          {
            id: 'TC-4.3.1-1',
            title: 'Create user story with 5-section acceptance criteria',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Feature "Email/Password Login" exists. User has requirement management privileges.',
            steps: ['Navigate to Feature "Email/Password Login" > Add User Story.', 'Enter title: "Login with valid credentials."', 'Enter description using "As a user, I want to..." format.', 'Fill in acceptance criteria sections:', 'Click "Create."'],
            expectedResults: ['User story form loads linked to the feature.', 'Title accepted.', 'Description follows proper format.', 'All 5 AC sections are fillable with separate text areas.', 'User story created with auto-ID (e.g., US-001); all 5 AC sections saved; appears under the feature.'],
            testData: '5-section acceptance criteria as described.'
          },
          {
            id: 'TC-4.3.1-2',
            title: 'Create user story without required fields',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'User is logged in.',
            steps: ['Navigate to Create User Story.', 'Leave title empty.', 'Click "Create."'],
            expectedResults: ['Form loads.', 'Title is empty.', 'Validation error: "Title is required." User story is not created.'],
            testData: 'Title: (empty).'
          }
          ]
        },
        {
          id: 'US-4.3.2',
          story: 'As a user, I want to estimate story points and set priority so that sprint planning is data-driven',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Story point field, priority levels, effort tracking',
          testCases: [
          {
            id: 'TC-4.3.2-1',
            title: 'Set story points and priority',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User story "Login with valid credentials" exists.',
            steps: ['Open the user story.', 'Set story points to 5.', 'Set priority to "High."', 'Save.'],
            expectedResults: ['User story detail loads.', 'Story points field accepts numeric value 5.', 'Priority dropdown set to "High."', 'Values saved; visible in the user story list and sprint planning views.'],
            testData: 'Story points: 5, Priority: High.'
          },
          {
            id: 'TC-4.3.2-2',
            title: 'Story points accept only valid values',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'User story exists.',
            steps: ['Open a user story.', 'Enter story points: -3.', 'Enter story points: "abc."', 'Attempt to save each.'],
            expectedResults: ['Story opens.', 'Validation error: "Story points must be a positive number."', 'Validation error: "Story points must be a number."', 'Neither value is saved.'],
            testData: 'Invalid values: -3, "abc".'
          }
          ]
        },
        {
          id: 'US-4.3.3',
          story: 'As a user, I want to link user stories to features and test cases so that traceability is maintained',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Linkage management, cross-entity references',
          testCases: [
          {
            id: 'TC-4.3.3-1',
            title: 'Link user story to feature and test cases',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User story "Login with valid credentials" exists. Feature "Email Login" exists. Test cases TC-001 and TC-002 exist.',
            steps: ['Open user story "Login with valid credentials."', 'In the "Linked Feature" section, link to "Email Login."', 'In the "Linked Test Cases" section, add TC-001 and TC-002.', 'Save.', 'Open TC-001 and verify the reverse link.'],
            expectedResults: ['User story opens.', 'Feature linked.', 'Two test cases linked.', 'Links saved.', 'TC-001 shows a link back to user story "Login with valid credentials" in its traceability section.'],
            testData: 'US: Login with valid credentials, Feature: Email Login, TCs: TC-001, TC-002.'
          },
          {
            id: 'TC-4.3.3-2',
            title: 'Remove link between user story and test case',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User story is linked to TC-001.',
            steps: ['Open the user story.', 'Remove the link to TC-001.', 'Save.', 'Verify TC-001 no longer shows the reverse link.'],
            expectedResults: ['Story opens with TC-001 linked.', 'Link removed.', 'Changes saved.', 'TC-001 no longer shows the user story in its traceability section.'],
            testData: 'Removing link to TC-001.'
          }
          ]
        },
        {
          id: 'US-4.3.4',
          story: 'As a user, I want to import/export user stories from Excel so that bulk operations are supported',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Excel template, validation, preview, import with error reporting',
          testCases: [
          {
            id: 'TC-4.3.4-1',
            title: 'Import user stories from Excel',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User is logged in. Valid Excel file with 8 user stories prepared (columns: Title, Description, Feature, Priority, Story Points, AC-UI, AC-Functional, AC-Validation, AC-Security, AC-Accessibility).',
            steps: ['Navigate to User Stories > Import.', 'Upload the Excel file.', 'Review the preview.', 'Click "Import."'],
            expectedResults: ['Import dialog opens.', 'File parsed; columns auto-mapped.', 'Preview shows 8 rows, all valid.', '8 user stories created with correct data; feature links established; success message.'],
            testData: 'Excel with 8 user stories.'
          },
          {
            id: 'TC-4.3.4-2',
            title: 'Export user stories to Excel',
            type: 'Positive',
            priority: 'P1',
            preconditions: '20 user stories exist in the project.',
            steps: ['Navigate to User Stories.', 'Click "Export to Excel."', 'Open the downloaded file.'],
            expectedResults: ['User story list loads.', 'Excel file downloads.', 'File contains 20 rows with all user story fields including 5 AC sections, feature links, priority, and story points.'],
            testData: '20 user stories.'
          }
          ]
        },
        {
          id: 'US-4.3.5',
          story: 'As a user, I want to track US status through workflow states so that progress is visible',
          priority: 'P1',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Status: Backlog, In Progress, Testing, Done, Closed',
          testCases: [
          {
            id: 'TC-4.3.5-1',
            title: 'Transition user story through workflow states',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User story "Login with valid credentials" has status "Backlog."',
            steps: ['Open the user story.', 'Change status from "Backlog" to "In Progress."', 'Change status from "In Progress" to "Testing."', 'Change status from "Testing" to "Done."', 'Change status from "Done" to "Closed."'],
            expectedResults: ['Story opens with "Backlog" status.', 'Status updates to "In Progress"; transition logged.', 'Status updates to "Testing"; transition logged.', 'Status updates to "Done"; transition logged.', 'Status updates to "Closed"; transition logged. All transitions are tracked in the status history.'],
            testData: 'Status flow: Backlog -> In Progress -> Testing -> Done -> Closed.'
          },
          {
            id: 'TC-4.3.5-2',
            title: 'Invalid status transition is blocked',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'User story status is "Backlog."',
            steps: ['Attempt to change status directly from "Backlog" to "Closed."'],
            expectedResults: ['Status dropdown does not offer "Closed" as a valid transition from "Backlog," or error: "Invalid status transition. \'Backlog\' can only transition to \'In Progress\'."'],
            testData: 'Invalid transition: Backlog -> Closed.'
          }
          ]
        }
        ]
      },
      {
        id: '4.4',
        title: 'BRD Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-4.4.1',
          story: 'As a user, I want to upload BRD documents (PDF/DOCX/images) so that business requirements are captured',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'File upload with format validation (100MB limit), storage, preview',
          testCases: [
          {
            id: 'TC-4.4.1-1',
            title: 'Upload valid BRD document',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in. A valid PDF BRD document (5MB) is available.',
            steps: ['Navigate to Requirements > BRDs > Upload.', 'Select the PDF file (5MB).', 'Enter BRD title: "E-Commerce Requirements v1."', 'Click "Upload."', 'Verify the BRD appears in the list with a preview.'],
            expectedResults: ['Upload page loads.', 'File selected; format validated as PDF.', 'Title entered.', 'Upload completes; progress indicator shown; success message.', 'BRD listed with title, file type icon, size, upload date; clicking it opens a preview/viewer.'],
            testData: 'PDF file: 5MB, Title: E-Commerce Requirements v1.'
          },
          {
            id: 'TC-4.4.1-2',
            title: 'Upload fails for file exceeding 100MB',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'User is logged in. A 150MB PDF file is available.',
            steps: ['Navigate to BRD Upload.', 'Select the 150MB file.', 'Attempt to upload.'],
            expectedResults: ['Upload page loads.', 'File selected.', 'Error: "File size exceeds the 100MB limit. Please reduce the file size and try again." Upload is blocked.'],
            testData: 'PDF file: 150MB.'
          },
          {
            id: 'TC-4.4.1-3',
            title: 'Upload fails for unsupported format',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'User is logged in.',
            steps: ['Attempt to upload a `.zip` file as a BRD.'],
            expectedResults: ['Error: "Unsupported file format. Please upload PDF, DOCX, or image files (PNG, JPG)." Upload is blocked.'],
            testData: 'File: requirements.zip.'
          }
          ]
        },
        {
          id: 'US-4.4.2',
          story: 'As a user, I want the system to parse BRDs and extract requirements so that manual effort is reduced',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'AI-powered document parsing via PyPDF/PyMuPDF/PDFPlumber, semantic chunking, vectorization',
          testCases: [
          {
            id: 'TC-4.4.2-1',
            title: 'Parse PDF BRD and extract requirements',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'BRD PDF "E-Commerce Requirements v1" has been uploaded. AI parsing service is running.',
            steps: ['Open the uploaded BRD.', 'Click "Parse & Extract Requirements."', 'Wait for parsing to complete.', 'Review extracted requirements.'],
            expectedResults: ['BRD viewer opens.', 'Parsing initiated; progress indicator displayed.', 'Parsing completes within reasonable time (varies by document size).', 'Extracted requirements are listed with: section reference, requirement text, category (functional/non-functional), confidence score. Requirements are semantically chunked and vectorized for future AI use.'],
            testData: 'PDF BRD with clear requirement sections.'
          },
          {
            id: 'TC-4.4.2-2',
            title: 'Parse a scanned image BRD',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'BRD uploaded as a scanned image (JPEG, no selectable text).',
            steps: ['Upload a scanned BRD image.', 'Click "Parse & Extract Requirements."', 'Review results.'],
            expectedResults: ['Image uploaded.', 'OCR processing is applied (PyMuPDF/PDFPlumber with OCR fallback).', 'Requirements are extracted from OCR text; quality may be lower than text-based PDFs; confidence scores reflect OCR quality.'],
            testData: 'Scanned JPEG BRD document.'
          }
          ]
        }
        ]
      },
      {
        id: '4.5',
        title: 'Story Studio (AI-Powered)',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-4.5.1',
          story: 'As a user, I want AI to auto-generate epics from BRDs so that requirement creation is accelerated',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: '4-Agent pipeline: Extractor, Analyzer, Generator, Reviewer processes BRD',
          testCases: [
          {
            id: 'TC-4.5.1-1',
            title: 'Generate epics from BRD via AI',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'BRD "E-Commerce Requirements v1" is uploaded and parsed. AI service is running.',
            steps: ['Navigate to Story Studio.', 'Select BRD "E-Commerce Requirements v1."', 'Click "Generate Epics."', 'Wait for AI processing (4-agent pipeline).', 'Review the generated epics.'],
            expectedResults: ['Story Studio loads.', 'BRD selected.', 'Generation initiated; streaming UI shows progress through Extractor, Analyzer, Generator, Reviewer stages.', 'Processing completes.', 'Multiple epics are generated, each with: title, description, BRD section reference, confidence score. Epics are relevant to the BRD content.'],
            testData: 'Parsed BRD with 5+ distinct requirement areas.'
          },
          {
            id: 'TC-4.5.1-2',
            title: 'AI generation handles empty BRD gracefully',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'A BRD with minimal/no extractable content is uploaded.',
            steps: ['Select the near-empty BRD in Story Studio.', 'Click "Generate Epics."'],
            expectedResults: ['BRD selected.', 'AI processes the BRD; returns message: "Insufficient content to generate epics. Please upload a more detailed BRD." No low-quality epics are generated.'],
            testData: 'BRD with only a title and no requirements.'
          }
          ]
        },
        {
          id: 'US-4.5.2',
          story: 'As a user, I want AI to auto-generate features from epics so that decomposition is automated',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Feature generation with confidence scoring, quality assessment',
          testCases: [
          {
            id: 'TC-4.5.2-1',
            title: 'Generate features from an epic',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Epic "User Authentication System" exists with a detailed description.',
            steps: ['Open epic "User Authentication System" in Story Studio.', 'Click "Generate Features."', 'Wait for AI processing.', 'Review generated features.'],
            expectedResults: ['Epic loaded in Story Studio.', 'Feature generation initiated.', 'Processing completes.', 'Multiple features generated (e.g., Email Login, SSO Login, Password Management) with: title, description, confidence score (0-100%), quality assessment. Features are logically decomposed from the epic.'],
            testData: 'Epic with detailed authentication requirements.'
          },
          {
            id: 'TC-4.5.2-2',
            title: 'Low-confidence features are flagged',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Epic has vague requirements that lead to uncertain AI output.',
            steps: ['Generate features from an ambiguous epic.', 'Review confidence scores.'],
            expectedResults: ['Features generated.', 'Features with confidence below threshold (e.g., 70%) are visually flagged with a warning icon; tooltip says "Low confidence - review recommended."'],
            testData: 'Ambiguous epic description.'
          }
          ]
        },
        {
          id: 'US-4.5.3',
          story: 'As a user, I want AI to auto-generate user stories from features so that the full hierarchy is created',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'US generation with 5-section AC format, INVEST compliance',
          testCases: [
          {
            id: 'TC-4.5.3-1',
            title: 'Generate user stories from feature',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Feature "Email/Password Login" exists with description.',
            steps: ['Open feature "Email/Password Login" in Story Studio.', 'Click "Generate User Stories."', 'Wait for AI processing.', 'Review generated user stories.'],
            expectedResults: ['Feature loaded.', 'Generation initiated.', 'Processing completes.', 'User stories generated in "As a [role], I want [goal] so that [benefit]" format; each has 5-section AC (UI, Functional, Validation, Security, Accessibility); stories follow INVEST principles (Independent, Negotiable, Valuable, Estimable, Small, Testable).'],
            testData: 'Feature with clear login requirements.'
          },
          {
            id: 'TC-4.5.3-2',
            title: 'Generated user stories include all 5 AC sections',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User stories are generated from a feature.',
            steps: ['Open a generated user story.', 'Verify all 5 AC sections are present.'],
            expectedResults: ['Story opens.', 'All 5 sections (UI, Functional, Validation, Security, Accessibility) contain relevant acceptance criteria text. No section is empty.'],
            testData: 'AI-generated user story.'
          }
          ]
        },
        {
          id: 'US-4.5.4',
          story: 'As a user, I want AI to auto-generate test cases from user stories so that test coverage is bootstrapped',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'TC generation with steps, expected results, test data, 6-section format',
          testCases: [
          {
            id: 'TC-4.5.4-1',
            title: 'Generate test cases from user story',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User story "Login with valid credentials" exists with 5-section AC.',
            steps: ['Open the user story in Story Studio.', 'Click "Generate Test Cases."', 'Wait for AI processing.', 'Review generated test cases.'],
            expectedResults: ['Story loaded.', 'Generation initiated.', 'Processing completes.', 'Test cases generated with: title, steps, expected results, test data, priority, type (positive/negative/edge case). Test cases cover the acceptance criteria from all 5 sections.'],
            testData: 'User story with comprehensive AC.'
          },
          {
            id: 'TC-4.5.4-2',
            title: 'Generated test cases have specific steps and expected results',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Test cases are generated from a user story.',
            steps: ['Open a generated test case.', 'Review each step for specificity.', 'Review expected results for each step.'],
            expectedResults: ['Test case opens.', 'Steps are specific, actionable, and numbered (not vague like "verify it works").', 'Expected results correspond to each step and are measurable/verifiable.'],
            testData: 'AI-generated test case.'
          }
          ]
        },
        {
          id: 'US-4.5.5',
          story: 'As a user, I want to review and refine AI-generated content before saving so that quality is ensured',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Preview, edit, approve/reject generated items, cursor-style streaming UI',
          testCases: [
          {
            id: 'TC-4.5.5-1',
            title: 'Review and edit AI-generated content before saving',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'AI has generated 5 epics from a BRD.',
            steps: ['View the generated epics in the review panel.', 'Edit the title of epic #2.', 'Reject epic #4 by clicking "Reject."', 'Approve epics #1, #2, #3, #5 by clicking "Approve."', 'Click "Save Approved."'],
            expectedResults: ['Review panel shows 5 generated epics with streaming UI rendering.', 'Title is editable inline; changes are reflected.', 'Epic #4 is marked as rejected; visually grayed out.', 'Epics #1, #2, #3, #5 are marked as approved.', 'Only 4 approved epics are saved to the database; rejected epic is discarded; success message displayed.'],
            testData: '5 AI-generated epics.'
          },
          {
            id: 'TC-4.5.5-2',
            title: 'Streaming UI shows real-time generation',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'AI generation is in progress.',
            steps: ['Initiate epic generation from a BRD.', 'Observe the UI during generation.'],
            expectedResults: ['Generation started.', 'Content appears incrementally in a cursor-style streaming fashion (similar to ChatGPT); each epic builds in real-time; user can see partial results as they are generated.'],
            testData: 'N/A.'
          }
          ]
        },
        {
          id: 'US-4.5.6',
          story: 'As a user, I want hallucination detection on AI output so that inaccurate content is flagged',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Confidence scoring, low-confidence items highlighted',
          testCases: [
          {
            id: 'TC-4.5.6-1',
            title: 'Hallucination detection flags low-confidence items',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'AI has generated epics/features/stories with varying confidence.',
            steps: ['Review AI-generated content.', 'Identify items with low confidence scores (below 70%).', 'Verify visual flagging.'],
            expectedResults: ['Generated content displayed with confidence scores.', 'Low-confidence items are identifiable.', 'Items below 70% confidence are highlighted with a warning indicator (e.g., yellow/orange badge); tooltip explains: "Low confidence - this content may contain inaccuracies. Please review carefully."'],
            testData: 'Mix of high and low confidence generated items.'
          },
          {
            id: 'TC-4.5.6-2',
            title: 'All items show confidence scores',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'AI generation completed.',
            steps: ['Review generated items.', 'Verify each item has a confidence score.'],
            expectedResults: ['Items displayed.', 'Every generated item shows a confidence percentage (0-100%); no items are missing scores.'],
            testData: 'AI-generated items.'
          }
          ]
        },
        {
          id: 'US-4.5.7',
          story: 'As a user, I want semantic deduplication so that AI doesn\'t create duplicate items',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: '95% similarity threshold, duplicate detection and merge via embeddings',
          testCases: [
          {
            id: 'TC-4.5.7-1',
            title: 'Duplicate detection identifies similar items',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'AI generates user stories, two of which are semantically very similar (>95% embedding similarity).',
            steps: ['Generate user stories from a feature.', 'Review the deduplication results.', 'View the flagged duplicates.'],
            expectedResults: ['User stories generated.', 'System runs semantic deduplication via embeddings.', 'Similar stories (>95% similarity) are flagged as potential duplicates; user is prompted: "2 stories appear to be duplicates. Would you like to merge or keep both?"'],
            testData: 'Feature that leads to semantically overlapping stories.'
          },
          {
            id: 'TC-4.5.7-2',
            title: 'Non-duplicate items are not flagged',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'AI generates 5 distinct, non-overlapping user stories.',
            steps: ['Generate user stories.', 'Review deduplication results.'],
            expectedResults: ['5 stories generated.', 'No duplicates flagged; all stories are below the 95% similarity threshold.'],
            testData: 'Feature with diverse requirements.'
          }
          ]
        }
        ]
      }
    ]
  },
  {
    id: 5,
    title: 'Test Case Management',
    description: '',
    module: 'M5: Test Case Management',
    status: 'EXISTING',
    priority: 'P0',
    totalSP: 106,
    features: [
      {
        id: '5.1',
        title: 'Test Case CRUD & Versioning',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-5.1.1',
          story: 'As a user, I want to create test cases with multi-step design so that test scenarios are defined',
          priority: 'P0',
          sp: 8,
          status: 'EXISTING',
          acceptanceCriteria: 'TC creation with steps, actions (50+ action types across 8 platforms), expected results',
          testCases: [
          {
            id: 'TC-5.1.1-1',
            title: 'Create a test case with multiple steps',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is logged in with test case creation privileges. Module "Login Module" exists.',
            steps: ['Navigate to Test Cases > Create New.', 'Enter title: "Verify successful login with valid credentials."', 'Assign to module: "Login Module."', 'Add Step 1: Action "Navigate to URL", Target: "https://app.simplifyqa.com/login", Expected Result: "Login page loads."', 'Add Step 2: Action "Enter Text", Target: "Email field", Data: "test@corp.com", Expected Result: "Email is entered."', 'Add Step 3: Action "Enter Text", Target: "Password field", Data: "Test@1234", Expected Result: "Password is masked and entered."', 'Add Step 4: Action "Click", Target: "Login button", Expected Result: "User is redirected to dashboard."', 'Click "Save."'],
            expectedResults: ['Test case creation form loads.', 'Title accepted.', 'Module assigned.', 'Step 1 added with correct action type and parameters.', 'Step 2 added.', 'Step 3 added.', 'Step 4 added.', 'Test case saved with 4 steps; auto-generated ID (e.g., TC-001); version set to 1.0; appears in the test case list.'],
            testData: 'Login test scenario with 4 steps.'
          },
          {
            id: 'TC-5.1.1-2',
            title: 'Action type dropdown shows 50+ actions across platforms',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User is creating/editing a test case step.',
            steps: ['Add a new step to a test case.', 'Click the "Action" dropdown.', 'Filter by platform: "Web."', 'Filter by platform: "Mobile."', 'Count total available actions.'],
            expectedResults: ['Step row added.', 'Action dropdown opens with categorized actions.', 'Web actions shown: Navigate, Click, Enter Text, Select Dropdown, Verify Text, etc.', 'Mobile actions shown: Tap, Swipe, Long Press, Scroll, etc.', 'Total actions across all 8 platforms (Web, Mobile, Desktop, API, DB, etc.) exceeds 50.'],
            testData: 'N/A.'
          },
          {
            id: 'TC-5.1.1-3',
            title: 'Create test case without title fails',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'User is logged in.',
            steps: ['Navigate to Create Test Case.', 'Leave title empty.', 'Add one step.', 'Click "Save."'],
            expectedResults: ['Form loads.', 'Title is empty.', 'Step added.', 'Validation error: "Test case title is required." Test case is not saved.'],
            testData: 'Title: (empty).'
          }
          ]
        },
        {
          id: 'US-5.1.2',
          story: 'As a user, I want to edit test cases with concurrent edit detection so that conflicts are avoided',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Lock detection, warning when another user is editing',
          testCases: [
          {
            id: 'TC-5.1.2-1',
            title: 'Concurrent edit warning shown',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Test case TC-001 exists. User A is currently editing TC-001.',
            steps: ['As User B, navigate to TC-001 and click "Edit."', 'Observe the warning.'],
            expectedResults: ['User B opens TC-001.', 'Warning displayed: "This test case is currently being edited by User A. You can view it in read-only mode or force edit (changes may conflict)." Options: "View Only" or "Force Edit."'],
            testData: 'Two users accessing TC-001 simultaneously.'
          },
          {
            id: 'TC-5.1.2-2',
            title: 'Editing without concurrent users works normally',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'TC-001 exists. No other user is editing it.',
            steps: ['Open TC-001 and click "Edit."', 'Modify a step\'s expected result.', 'Click "Save."'],
            expectedResults: ['Edit mode opens without warnings; edit lock is acquired.', 'Step modified.', 'Changes saved; version incremented; lock released.'],
            testData: 'TC-001 with no concurrent editors.'
          }
          ]
        },
        {
          id: 'US-5.1.3',
          story: 'As a user, I want to version test cases so that I can track changes and revert',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Auto-versioning on save, version history, revert to previous',
          testCases: [
          {
            id: 'TC-5.1.3-1',
            title: 'Auto-versioning on save',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'TC-001 exists at version 1.0.',
            steps: ['Open TC-001 and edit a step.', 'Save the test case.', 'Check the version number.', 'Edit again and save.', 'Check the version number.'],
            expectedResults: ['TC-001 opens at v1.0.', 'Save succeeds.', 'Version is now 2.0.', 'Saved again.', 'Version is now 3.0. Each save auto-increments the version.'],
            testData: 'TC-001.'
          },
          {
            id: 'TC-5.1.3-2',
            title: 'Revert to a previous version',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'TC-001 has versions 1.0, 2.0, and 3.0. Current is 3.0.',
            steps: ['Open TC-001 version history.', 'Select version 1.0.', 'Click "Revert to this version."', 'Confirm.'],
            expectedResults: ['Version history shows 3 versions.', 'Version 1.0 details are displayed.', 'Revert confirmation dialog appears.', 'TC-001 is restored to version 1.0 content; a new version 4.0 is created with the v1.0 content (preserving history); success message.'],
            testData: 'TC-001 with 3 versions.'
          }
          ]
        },
        {
          id: 'US-5.1.4',
          story: 'As a user, I want to search and filter test cases so that I can find relevant tests',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Advanced search with module, status, tag, type filters',
          testCases: [
          {
            id: 'TC-5.1.4-1',
            title: 'Search test cases by keyword',
            type: 'Positive',
            priority: 'P0',
            preconditions: '100+ test cases exist. Some contain "login" in the title.',
            steps: ['Navigate to Test Cases.', 'Enter "login" in the search field.', 'Press Enter.'],
            expectedResults: ['Test case list loads.', 'Search term entered.', 'Results filtered to show only test cases with "login" in the title or description; result count updated.'],
            testData: 'Search: "login".'
          },
          {
            id: 'TC-5.1.4-2',
            title: 'Advanced filter by module, status, and tag',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Test cases exist with various modules, statuses, and tags.',
            steps: ['Open advanced filters.', 'Set module: "Login Module."', 'Set status: "Active."', 'Set tag: "Regression."', 'Apply filters.'],
            expectedResults: ['Advanced filter panel opens.', 'Module filter applied.', 'Status filter applied.', 'Tag filter applied.', 'Only test cases matching ALL three criteria are displayed.'],
            testData: 'Module: Login Module, Status: Active, Tag: Regression.'
          }
          ]
        },
        {
          id: 'US-5.1.5',
          story: 'As a user, I want to bulk import/export test cases via Excel so that mass operations are efficient',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Excel template with validation via ExcelJS, preview, error reporting',
          testCases: [
          {
            id: 'TC-5.1.5-1',
            title: 'Import test cases from Excel',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Valid Excel file with 15 test cases prepared (columns: Title, Module, Steps, Expected Results, Priority, Tags).',
            steps: ['Navigate to Test Cases > Import.', 'Download the import template.', 'Upload the filled Excel file.', 'Review the preview.', 'Click "Import."'],
            expectedResults: ['Import page loads.', 'Template downloads with correct column headers.', 'File parsed via ExcelJS.', 'Preview shows 15 test cases; all marked "Valid."', '15 test cases created; success message; test cases appear in the list.'],
            testData: 'Excel with 15 test cases.'
          },
          {
            id: 'TC-5.1.5-2',
            title: 'Import with validation errors',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Excel file has 10 rows: 7 valid, 3 with errors (missing title in row 2, invalid module in row 5, missing steps in row 8).',
            steps: ['Upload the Excel file.', 'Review the preview with errors.', 'Import only valid rows.'],
            expectedResults: ['File parsed.', 'Preview shows 7 valid, 3 errors with specific error messages per row.', '7 test cases created; error report available for download.'],
            testData: 'Excel with 10 rows, 3 errors.'
          }
          ]
        },
        {
          id: 'US-5.1.6',
          story: 'As a user, I want to copy/clone test cases across modules and projects so that reuse is easy',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Deep clone with parameter/data mapping, RabbitMQ async copy',
          testCases: [
          {
            id: 'TC-5.1.6-1',
            title: 'Clone test case to another module',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'TC-001 exists in "Login Module." "Registration Module" exists.',
            steps: ['Select TC-001.', 'Click "Clone" > "To Module."', 'Select target module: "Registration Module."', 'Click "Clone."'],
            expectedResults: ['TC-001 selected.', 'Clone dialog opens.', 'Target module selected.', 'A new test case is created in "Registration Module" with identical steps, expected results, and parameters; new ID assigned; success message.'],
            testData: 'Source: TC-001 in Login Module, Target: Registration Module.'
          },
          {
            id: 'TC-5.1.6-2',
            title: 'Clone test case to another project (async)',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'TC-001 exists in Project Alpha. Project Beta exists.',
            steps: ['Select TC-001 in Project Alpha.', 'Click "Clone" > "To Project."', 'Select target project: "Project Beta."', 'Click "Clone."', 'Switch to Project Beta and verify.'],
            expectedResults: ['TC-001 selected.', 'Clone to project dialog opens.', 'Project Beta selected.', 'Clone job queued via RabbitMQ; notification: "Clone in progress. You will be notified when complete."', 'Test case appears in Project Beta with correct steps and parameter mappings.'],
            testData: 'Source: Project Alpha TC-001, Target: Project Beta.'
          }
          ]
        },
        {
          id: 'US-5.1.7',
          story: 'As a user, I want to mark test cases as obsolete so that outdated tests are flagged',
          priority: 'P2',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Obsolete status, excluded from execution plans',
          testCases: [
          {
            id: 'TC-5.1.7-1',
            title: 'Mark test case as obsolete',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'TC-001 exists with status "Active."',
            steps: ['Open TC-001.', 'Change status to "Obsolete."', 'Save.', 'Verify TC-001 is excluded from new execution plans.'],
            expectedResults: ['TC-001 opens.', 'Status changed to "Obsolete."', 'Saved; status badge shows "Obsolete" in a muted color.', 'When creating a new execution plan, TC-001 does not appear in the available test cases list (or is filtered out by default).'],
            testData: 'TC-001.'
          },
          {
            id: 'TC-5.1.7-2',
            title: 'Obsolete test case can be reactivated',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'TC-001 has status "Obsolete."',
            steps: ['Open TC-001.', 'Change status back to "Active."', 'Save.'],
            expectedResults: ['TC-001 opens with "Obsolete" status.', 'Status changed to "Active."', 'Saved; TC-001 is again available for execution plans.'],
            testData: 'TC-001.'
          }
          ]
        },
        {
          id: 'US-5.1.8',
          story: 'As a user, I want to assign test cases to modules so that they are organized hierarchically',
          priority: 'P0',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Module assignment, module-based filtering',
          testCases: [
          {
            id: 'TC-5.1.8-1',
            title: 'Assign test case to a module',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'TC-002 exists without a module assignment. Module "Payment Module" exists.',
            steps: ['Open TC-002.', 'Set module to "Payment Module."', 'Save.', 'Filter test cases by "Payment Module."'],
            expectedResults: ['TC-002 opens.', 'Module set via dropdown tree.', 'Saved.', 'TC-002 appears in the filtered results for "Payment Module."'],
            testData: 'TC-002, Module: Payment Module.'
          },
          {
            id: 'TC-5.1.8-2',
            title: 'Change test case module assignment',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'TC-002 is assigned to "Payment Module." "Checkout Module" exists.',
            steps: ['Open TC-002.', 'Change module from "Payment Module" to "Checkout Module."', 'Save.', 'Verify TC-002 no longer appears under "Payment Module."'],
            expectedResults: ['TC-002 opens with "Payment Module."', 'Module changed to "Checkout Module."', 'Saved.', 'Filtering by "Payment Module" does not show TC-002; filtering by "Checkout Module" shows TC-002.'],
            testData: 'TC-002, New Module: Checkout Module.'
          }
          ]
        },
        {
          id: 'US-5.1.9',
          story: 'As a user, I want to bulk update test case properties so that mass changes are efficient',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Multi-select, bulk status/priority/module update',
          testCases: [
          {
            id: 'TC-5.1.9-1',
            title: 'Bulk update priority for multiple test cases',
            type: 'Positive',
            priority: 'P1',
            preconditions: '10 test cases exist with priority "Medium."',
            steps: ['Navigate to Test Cases.', 'Select 10 test cases via checkboxes.', 'Click "Bulk Actions" > "Change Priority."', 'Select "High."', 'Click "Apply."'],
            expectedResults: ['Test case list loads.', '10 test cases selected; count shows "10 selected."', 'Priority change option opens.', '"High" selected.', 'All 10 test cases updated to priority "High"; success message: "10 test cases updated."'],
            testData: '10 test cases, New priority: High.'
          },
          {
            id: 'TC-5.1.9-2',
            title: 'Bulk update module for test cases',
            type: 'Positive',
            priority: 'P1',
            preconditions: '5 test cases in "Login Module." "Security Module" exists.',
            steps: ['Select 5 test cases.', 'Click "Bulk Actions" > "Change Module."', 'Select "Security Module."', 'Apply.'],
            expectedResults: ['5 test cases selected.', 'Module change option opens.', '"Security Module" selected.', 'All 5 test cases moved to "Security Module"; they now appear under "Security Module" filter.'],
            testData: '5 test cases, Target module: Security Module.'
          }
          ]
        }
        ]
      },
      {
        id: '5.2',
        title: 'Reusable Functions',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-5.2.1',
          story: 'As a user, I want to create reusable functions so that common steps are shared across test cases',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Function CRUD with steps, parameters, versioning',
          testCases: [
          {
            id: 'TC-5.2.1-1',
            title: 'Create a reusable function',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User has function management privileges.',
            steps: ['Navigate to Functions > Create Function.', 'Enter name: "Login Function."', 'Enter description: "Performs login with given credentials."', 'Add parameter: `username` (type: text), `password` (type: text).', 'Add Step 1: Action "Navigate to URL", Target: "login page."', 'Add Step 2: Action "Enter Text", Target: "email field", Data: `{{username}}`.', 'Add Step 3: Action "Enter Text", Target: "password field", Data: `{{password}}`.', 'Add Step 4: Action "Click", Target: "login button."', 'Click "Save."'],
            expectedResults: ['Function creation form loads.', 'Name accepted.', 'Description accepted.', 'Two parameters added with types.', 'Four steps added with parameter references.', 'Function saved with version 1.0; appears in the function library; auto-ID assigned (e.g., FN-001).'],
            testData: 'Function: Login Function, Parameters: username, password.'
          },
          {
            id: 'TC-5.2.1-2',
            title: 'Create function with duplicate name',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Function "Login Function" already exists.',
            steps: ['Create another function named "Login Function."'],
            expectedResults: ['Error: "A function with this name already exists." Function is not created.'],
            testData: 'Duplicate name: Login Function.'
          }
          ]
        },
        {
          id: 'US-5.2.2',
          story: 'As a user, I want to call functions within test cases so that steps are modularized',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Function reference in TC steps, parameter binding',
          testCases: [
          {
            id: 'TC-5.2.2-1',
            title: 'Call function within a test case with parameter binding',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Function "Login Function" exists with parameters `username` and `password`. Test case TC-003 is being created.',
            steps: ['Create or edit test case TC-003.', 'Add a step with action type "Call Function."', 'Select function: "Login Function."', 'Bind parameters: username = "testuser@corp.com", password = "Test@1234."', 'Save the test case.'],
            expectedResults: ['Test case form open.', '"Call Function" action type selected.', 'Function selected from the library.', 'Parameter binding fields appear; values entered.', 'Test case saved; the function call step shows the function name and bound parameters; function steps will execute inline during test execution.'],
            testData: 'Function: Login Function, Params: testuser@corp.com, Test@1234.'
          },
          {
            id: 'TC-5.2.2-2',
            title: 'Function parameter binding with missing required param',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'Function "Login Function" has required parameters `username` and `password`.',
            steps: ['Add a "Call Function" step for "Login Function."', 'Bind only `username`, leave `password` empty.', 'Save.'],
            expectedResults: ['Function selected.', 'Only username bound.', 'Validation error: "Required parameter \'password\' is not bound." Save is blocked.'],
            testData: 'Missing password parameter.'
          }
          ]
        },
        {
          id: 'US-5.2.3',
          story: 'As a user, I want to version functions independently so that function changes don\'t break test cases',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Function versioning, TC references specific version',
          testCases: [
          {
            id: 'TC-5.2.3-1',
            title: 'Function version update does not affect existing TC references',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Function "Login Function" v1.0 is referenced by TC-003. Function is updated to v2.0 (new step added).',
            steps: ['Edit "Login Function" and add a new step.', 'Save (creates v2.0).', 'Open TC-003 and check which function version it references.'],
            expectedResults: ['Function edited.', 'Saved as v2.0.', 'TC-003 still references v1.0 of "Login Function." It does not automatically use v2.0 unless explicitly updated.'],
            testData: 'Function v1.0 -> v2.0, TC-003 referencing v1.0.'
          },
          {
            id: 'TC-5.2.3-2',
            title: 'Update TC to use new function version',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'TC-003 references "Login Function" v1.0. v2.0 is available.',
            steps: ['Open TC-003 and locate the function call step.', 'Change the function version from v1.0 to v2.0.', 'Save TC-003.'],
            expectedResults: ['TC-003 opens with function call showing v1.0.', 'Version dropdown shows v1.0 and v2.0; v2.0 selected.', 'TC-003 saved; now references v2.0; any new parameters from v2.0 need binding.'],
            testData: 'TC-003, Function: Login Function v2.0.'
          }
          ]
        },
        {
          id: 'US-5.2.4',
          story: 'As a user, I want to copy functions across projects so that cross-project reuse is possible',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Async copy via RabbitMQ, parameter/object mapping',
          testCases: [
          {
            id: 'TC-5.2.4-1',
            title: 'Copy function to another project',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Function "Login Function" exists in Project Alpha. Project Beta exists.',
            steps: ['Select "Login Function" in Project Alpha.', 'Click "Copy to Project."', 'Select Project Beta.', 'Map parameters and objects if needed.', 'Click "Copy."', 'Switch to Project Beta and verify.'],
            expectedResults: ['Function selected.', 'Copy dialog opens.', 'Project Beta selected.', 'Mapping interface shows any objects/parameters that need mapping to Project Beta equivalents.', 'Copy job queued via RabbitMQ; notification shown.', 'Function appears in Project Beta with mapped parameters and objects.'],
            testData: 'Function: Login Function, Source: Alpha, Target: Beta.'
          },
          {
            id: 'TC-5.2.4-2',
            title: 'Copy function with unmapped objects shows warning',
            type: 'Edge Case',
            priority: 'P1',
            preconditions: 'Function references objects that don\'t exist in the target project.',
            steps: ['Initiate copy of a function with object references.', 'Target project lacks the referenced objects.'],
            expectedResults: ['Copy initiated.', 'Warning: "The following objects referenced by this function do not exist in the target project: [list]. Please map them or create them in the target project." Copy proceeds with unmapped objects marked for manual resolution.'],
            testData: 'Function with object references not in target project.'
          }
          ]
        }
        ]
      },
      {
        id: '5.3',
        title: 'Object Repository',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-5.3.1',
          story: 'As a user, I want to manage UI locators (XPath, CSS, ID, Name) so that test steps reference stable elements',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Object CRUD with locator strategies, multi-locator per object',
          testCases: [
          {
            id: 'TC-5.3.1-1',
            title: 'Create object with multiple locator strategies',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User has object repository management privileges. Project is selected.',
            steps: ['Navigate to Object Repository > Create Object.', 'Enter name: "Login Button."', 'Add locator: XPath = `//button[@id=\'login-btn\']`.', 'Add locator: CSS = `#login-btn`.', 'Add locator: ID = `login-btn`.', 'Set primary locator to XPath.', 'Click "Save."'],
            expectedResults: ['Object creation form loads.', 'Name accepted.', 'XPath locator added.', 'CSS locator added.', 'ID locator added.', 'Primary locator set to XPath (used first during execution).', 'Object saved; 3 locators stored; appears in the repository.'],
            testData: 'Object: Login Button, 3 locators.'
          },
          {
            id: 'TC-5.3.1-2',
            title: 'Create object with invalid XPath',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'User is creating an object.',
            steps: ['Add locator: XPath = `///invalid[xpath`.', 'Click "Save."'],
            expectedResults: ['Invalid XPath entered.', 'Validation error: "Invalid XPath expression." Object is not saved.'],
            testData: 'Invalid XPath: `///invalid[xpath`.'
          }
          ]
        },
        {
          id: 'US-5.3.2',
          story: 'As a user, I want XPath auto-generation so that locators are created without manual coding',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: '@medv/finder algorithm for optimal selector generation',
          testCases: [
          {
            id: 'TC-5.3.2-1',
            title: 'Auto-generate XPath from element selection',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Web application is accessible. Object repository element picker is available.',
            steps: ['Navigate to Object Repository > Create Object.', 'Click "Pick Element" (launches browser extension or picker).', 'Click on the login button element on the target web page.', 'Verify the auto-generated locators.'],
            expectedResults: ['Object form loads.', 'Element picker launches.', 'Element is selected.', 'System auto-generates optimal locators via @medv/finder: XPath, CSS selector, and ID (if available). Generated selectors are unique and stable.'],
            testData: 'Target element: login button on web page.'
          },
          {
            id: 'TC-5.3.2-2',
            title: 'Auto-generated selector is unique',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Page has multiple similar elements (e.g., multiple buttons).',
            steps: ['Use element picker on a specific button among several.', 'Verify the generated selector uniquely identifies that button.'],
            expectedResults: ['Element selected.', 'Generated XPath/CSS uniquely matches only the selected element; running the selector on the page returns exactly 1 match.'],
            testData: 'Page with multiple similar elements.'
          }
          ]
        },
        {
          id: 'US-5.3.3',
          story: 'As a user, I want self-healing locators so that tests don\'t fail due to minor UI changes',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Healenium v3.5.4 integration, auto-heal on locator failure',
          testCases: [
          {
            id: 'TC-5.3.3-1',
            title: 'Self-healing locator recovers from minor change',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Object "Login Button" has XPath `//button[@id=\'login-btn\']`. The web application has been updated and the button ID changed to `loginButton`.',
            steps: ['Execute a test case that references "Login Button."', 'Primary locator fails (ID changed).', 'Observe Healenium self-healing behavior.'],
            expectedResults: ['Test execution begins.', 'Primary XPath locator `//button[@id=\'login-btn\']` fails to find the element.', 'Healenium v3.5.4 analyzes the DOM, finds the closest matching element using historical data and attributes, auto-heals to the new locator; test continues without failure; healing event is logged for review.'],
            testData: 'Original ID: login-btn, New ID: loginButton.'
          },
          {
            id: 'TC-5.3.3-2',
            title: 'Self-healing reports healed locators for review',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'A test execution has triggered self-healing.',
            steps: ['Navigate to the test execution report.', 'View the self-healing log.'],
            expectedResults: ['Report loads.', 'Healing log shows: original locator, healed locator, confidence of match, element details. Admin can approve the healed locator to update the object repository.'],
            testData: 'Healed locator event.'
          }
          ]
        },
        {
          id: 'US-5.3.4',
          story: 'As a user, I want to manage mobile and desktop objects so that all platforms are supported',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Platform-specific object types (WEB, MOBILE, DESKTOP, API, DB)',
          testCases: [
          {
            id: 'TC-5.3.4-1',
            title: 'Create mobile object with mobile-specific locators',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User has object management privileges.',
            steps: ['Navigate to Object Repository > Create Object.', 'Select platform: "MOBILE."', 'Enter name: "Login Button (Mobile)."', 'Add locator: Accessibility ID = "loginBtn."', 'Add locator: XPath = `//android.widget.Button[@resource-id=\'loginBtn\']`.', 'Save.'],
            expectedResults: ['Form loads.', 'Platform set to MOBILE; form fields adapt to show mobile-specific locator types (Accessibility ID, UIAutomator, etc.).', 'Name accepted.', 'Accessibility ID locator added.', 'XPath locator added (Android format).', 'Object saved with platform type "MOBILE."'],
            testData: 'Mobile object with Android locators.'
          },
          {
            id: 'TC-5.3.4-2',
            title: 'Filter objects by platform type',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Objects exist for WEB, MOBILE, and DESKTOP platforms.',
            steps: ['Navigate to Object Repository.', 'Filter by platform: "MOBILE."'],
            expectedResults: ['All objects listed.', 'Only MOBILE platform objects are displayed; WEB and DESKTOP objects are filtered out.'],
            testData: 'Mixed platform objects.'
          }
          ]
        },
        {
          id: 'US-5.3.5',
          story: 'As a user, I want object templates so that common patterns are reusable',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Template CRUD, template-based object creation',
          testCases: [
          {
            id: 'TC-5.3.5-1',
            title: 'Create object from template',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Template "Standard Web Button" exists with default locator patterns: XPath pattern, CSS pattern, platform: WEB.',
            steps: ['Navigate to Object Repository > Create from Template.', 'Select template: "Standard Web Button."', 'Customize: name = "Submit Button", fill in specific locator values.', 'Save.'],
            expectedResults: ['Template selection loads.', 'Template selected; form pre-populated with template defaults.', 'Name and locator values customized.', 'Object saved with template-based structure; linked to template for reference.'],
            testData: 'Template: Standard Web Button, Object: Submit Button.'
          },
          {
            id: 'TC-5.3.5-2',
            title: 'Create and manage object templates',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'User has template management privileges.',
            steps: ['Navigate to Object Repository > Templates > Create.', 'Define template name: "Standard Input Field."', 'Define default locator patterns and platform type.', 'Save template.'],
            expectedResults: ['Template creation form loads.', 'Name accepted.', 'Patterns and platform defined.', 'Template saved; available for use in object creation.'],
            testData: 'Template: Standard Input Field.'
          }
          ]
        },
        {
          id: 'US-5.3.6',
          story: 'As a user, I want to bulk import/export objects so that mass operations are supported',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Excel import/export with validation',
          testCases: [
          {
            id: 'TC-5.3.6-1',
            title: 'Import objects from Excel',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Valid Excel file with 20 objects (columns: Name, Platform, Locator Type, Locator Value).',
            steps: ['Navigate to Object Repository > Import.', 'Upload the Excel file.', 'Review preview.', 'Click "Import."'],
            expectedResults: ['Import page loads.', 'File parsed.', 'Preview shows 20 objects; all valid.', '20 objects created in the repository; success message.'],
            testData: 'Excel with 20 objects.'
          },
          {
            id: 'TC-5.3.6-2',
            title: 'Export objects to Excel',
            type: 'Positive',
            priority: 'P1',
            preconditions: '50 objects exist in the repository.',
            steps: ['Navigate to Object Repository.', 'Click "Export to Excel."', 'Open the downloaded file.'],
            expectedResults: ['Repository loads.', 'Excel file downloads.', 'File contains 50 rows with columns: Name, Platform, Locator Type, Locator Value, Created By, Created Date.'],
            testData: '50 objects.'
          }
          ]
        }
        ]
      },
      {
        id: '5.4',
        title: 'Test Parameters',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-5.4.1',
          story: 'As a user, I want to create global parameters so that values are shared across test cases',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Parameter CRUD with type, default value, encryption option',
          testCases: [
          {
            id: 'TC-5.4.1-1',
            title: 'Create global parameter with encryption',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User has parameter management privileges.',
            steps: ['Navigate to Parameters > Create Parameter.', 'Enter name: "API_KEY."', 'Set type: "Text."', 'Set default value: "sk-test-12345."', 'Enable encryption.', 'Save.'],
            expectedResults: ['Parameter form loads.', 'Name accepted.', 'Type set.', 'Default value entered.', 'Encryption toggle ON; value will be stored encrypted.', 'Parameter saved; in the parameter list, the value is masked (e.g., "******"); parameter is available for reference in test cases.'],
            testData: 'Parameter: API_KEY, Value: sk-test-12345, Encrypted: yes.'
          },
          {
            id: 'TC-5.4.1-2',
            title: 'Create parameter with duplicate name',
            type: 'Negative',
            priority: 'P0',
            preconditions: 'Parameter "API_KEY" already exists.',
            steps: ['Create another parameter named "API_KEY."'],
            expectedResults: ['Error: "A parameter with this name already exists." Parameter is not created.'],
            testData: 'Duplicate name: API_KEY.'
          }
          ]
        },
        {
          id: 'US-5.4.2',
          story: 'As a user, I want runtime parameters so that values are injected at execution time',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Runtime parameter definition, execution-time binding',
          testCases: [
          {
            id: 'TC-5.4.2-1',
            title: 'Define and use runtime parameter',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Test case TC-005 uses a parameter `{{ENV_URL}}` marked as "runtime."',
            steps: ['Create a runtime parameter: name "ENV_URL", no default value.', 'Reference `{{ENV_URL}}` in TC-005 step: Navigate to `{{ENV_URL}}`.', 'Execute TC-005.', 'Verify the runtime prompt asks for the value.', 'Enter "https://staging.simplifyqa.com" and proceed.'],
            expectedResults: ['Runtime parameter created with no default.', 'Parameter referenced in test step.', 'Execution starts.', 'Execution pauses or prompts: "Please provide a value for runtime parameter \'ENV_URL\'."', 'Value injected; test navigates to "https://staging.simplifyqa.com."'],
            testData: 'Runtime parameter: ENV_URL, Value at runtime: https://staging.simplifyqa.com.'
          },
          {
            id: 'TC-5.4.2-2',
            title: 'Runtime parameter with default value can be overridden',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Runtime parameter "ENV_URL" has default "https://dev.simplifyqa.com."',
            steps: ['Execute a test that uses `{{ENV_URL}}`.', 'At the runtime prompt, override with "https://staging.simplifyqa.com."'],
            expectedResults: ['Execution starts; prompt shows default value.', 'Override value used; test navigates to staging URL.'],
            testData: 'Default: https://dev.simplifyqa.com, Override: https://staging.simplifyqa.com.'
          }
          ]
        },
        {
          id: 'US-5.4.3',
          story: 'As a user, I want to reference parameters in test steps so that tests are data-driven',
          priority: 'P0',
          sp: 2,
          status: 'EXISTING',
          acceptanceCriteria: 'Parameter substitution syntax in step fields',
          testCases: [
          {
            id: 'TC-5.4.3-1',
            title: 'Parameter substitution in test step',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Global parameter "BASE_URL" exists with value "https://app.simplifyqa.com." Test case is being created.',
            steps: ['Add a step: Action "Navigate to URL", Target: `{{BASE_URL}}/login`.', 'Save the test case.', 'Preview step resolution.'],
            expectedResults: ['Step created with parameter reference syntax.', 'Test case saved.', 'Step preview shows resolved value: "https://app.simplifyqa.com/login."'],
            testData: 'Parameter: BASE_URL = https://app.simplifyqa.com.'
          },
          {
            id: 'TC-5.4.3-2',
            title: 'Reference non-existent parameter',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'No parameter named "NONEXISTENT" exists.',
            steps: ['Add a step with `{{NONEXISTENT}}` in the target field.', 'Save the test case.'],
            expectedResults: ['Reference entered.', 'Warning: "Parameter \'NONEXISTENT\' is not defined. Test execution may fail." Test case can still be saved but the warning is visible.'],
            testData: 'Reference: `{{NONEXISTENT}}`.'
          }
          ]
        }
        ]
      },
      {
        id: '5.5',
        title: 'Test Data Management',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-5.5.1',
          story: 'As a user, I want to create test data sets with multiple rows/iterations so that data-driven testing is supported',
          priority: 'P0',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Data table CRUD, row/column management, iteration support',
          testCases: [
          {
            id: 'TC-5.5.1-1',
            title: 'Create test data set with rows and columns',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'User has test data management privileges.',
            steps: ['Navigate to Test Data > Create Data Set.', 'Enter name: "Login Credentials."', 'Add columns: "Email", "Password", "Expected Result."', 'Add Row 1: "valid@corp.com", "Test@1234", "Success."', 'Add Row 2: "invalid@corp.com", "wrong", "Error message."', 'Add Row 3: "", "Test@1234", "Email required error."', 'Save.'],
            expectedResults: ['Data set creation form loads.', 'Name accepted.', 'Three columns created.', 'Three rows added with data.', 'Data set saved with 3 columns and 3 rows (3 iterations); appears in the data set list.'],
            testData: '3 rows x 3 columns of login test data.'
          },
          {
            id: 'TC-5.5.1-2',
            title: 'Add and remove rows dynamically',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Data set "Login Credentials" exists with 3 rows.',
            steps: ['Open "Login Credentials."', 'Add a 4th row.', 'Delete row 2.', 'Save.'],
            expectedResults: ['Data set opens with 3 rows.', '4th row added.', 'Row 2 deleted.', 'Data set now has 3 rows (original rows 1, 3, 4); saved successfully.'],
            testData: 'Row operations on Login Credentials data set.'
          }
          ]
        },
        {
          id: 'US-5.5.2',
          story: 'As a user, I want 15+ custom formulas for synthetic data generation so that realistic test data is auto-created',
          priority: 'P1',
          sp: 5,
          status: 'EXISTING',
          acceptanceCriteria: 'Credit card, name, address, phone, date, currency, country generators',
          testCases: [
          {
            id: 'TC-5.5.2-1',
            title: 'Generate synthetic data using built-in formulas',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Test data set exists with a column "Credit Card Number."',
            steps: ['Open the data set.', 'Click on a cell in "Credit Card Number" column.', 'Select formula: "Generate Credit Card."', 'Generate for 5 rows.', 'Verify generated values.'],
            expectedResults: ['Data set opens.', 'Cell selected.', 'Formula selected from the formula library.', '5 credit card numbers generated.', 'Each number follows a valid credit card format (Luhn algorithm valid); all are unique.'],
            testData: 'Formula: Generate Credit Card, Count: 5.'
          },
          {
            id: 'TC-5.5.2-2',
            title: 'Verify 15+ formula types are available',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'Data set exists.',
            steps: ['Open formula library/selector.', 'Count the available formula types.'],
            expectedResults: ['Formula library opens.', 'At least 15 formula types are available including: Credit Card, First Name, Last Name, Full Name, Address, Phone Number, Date, Email, Currency, Country, City, ZIP Code, SSN, Company Name, URL, and more.'],
            testData: 'N/A.'
          }
          ]
        },
        {
          id: 'US-5.5.3',
          story: 'As a user, I want to import test data from Excel/CSV so that existing data can be reused',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'File import with column mapping, validation',
          testCases: [
          {
            id: 'TC-5.5.3-1',
            title: 'Import test data from CSV',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'CSV file with 50 rows and 4 columns (Name, Email, Phone, Address) is prepared.',
            steps: ['Navigate to Test Data > Import.', 'Upload the CSV file.', 'Map columns to data set columns.', 'Preview the data.', 'Click "Import."'],
            expectedResults: ['Import page loads.', 'CSV file parsed; columns detected.', 'Column mapping interface shows source and target columns; mapping completed.', 'Preview shows 50 rows with correct mapping.', 'Test data set created with 50 rows; success message.'],
            testData: 'CSV with 50 rows x 4 columns.'
          },
          {
            id: 'TC-5.5.3-2',
            title: 'Import fails with mismatched column mapping',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'CSV has columns A, B, C. Target data set expects columns X, Y, Z.',
            steps: ['Upload CSV and attempt auto-mapping.', 'No columns match.'],
            expectedResults: ['CSV parsed.', 'Auto-mapping fails; user is prompted to manually map columns. If mapping is not completed, import is blocked with message: "Please map all required columns before importing."'],
            testData: 'CSV with non-matching column names.'
          }
          ]
        },
        {
          id: 'US-5.5.4',
          story: 'As a user, I want to bind test data to test cases and execution plans so that tests use the right data',
          priority: 'P0',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Data set association, data iteration configuration',
          testCases: [
          {
            id: 'TC-5.5.4-1',
            title: 'Bind data set to test case',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Test case TC-010 exists. Data set "Login Credentials" exists with 3 rows.',
            steps: ['Open TC-010.', 'In the "Test Data" section, click "Bind Data Set."', 'Select "Login Credentials."', 'Map data columns to test step parameters (e.g., Email column -> `{{email}}` parameter).', 'Save.'],
            expectedResults: ['TC-010 opens.', 'Binding dialog opens.', 'Data set selected.', 'Column-to-parameter mapping completed.', 'Binding saved; TC-010 will iterate 3 times during execution (once per row).'],
            testData: 'TC-010, Data Set: Login Credentials (3 rows).'
          },
          {
            id: 'TC-5.5.4-2',
            title: 'Bind data set to execution plan',
            type: 'Positive',
            priority: 'P0',
            preconditions: 'Execution plan "Smoke Test" includes TC-010. Data set "Login Credentials" exists.',
            steps: ['Open execution plan "Smoke Test."', 'For TC-010, bind data set "Login Credentials."', 'Configure iterations: "All rows."', 'Save.'],
            expectedResults: ['Execution plan opens.', 'Data set bound to TC-010 within the plan.', 'Iteration configured for all 3 rows.', 'When executed, TC-010 will run 3 times with different data per iteration.'],
            testData: 'Execution plan: Smoke Test, Data set: Login Credentials.'
          }
          ]
        }
        ]
      },
      {
        id: '5.6',
        title: 'Custom Formulas',
        status: 'EXISTING',
        userStories: [
        {
          id: 'US-5.6.1',
          story: 'As a user, I want to create custom formulas for data generation so that domain-specific data is produced',
          priority: 'P1',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Formula definition, validation, library management',
          testCases: [
          {
            id: 'TC-5.6.1-1',
            title: 'Create a custom formula',
            type: 'Positive',
            priority: 'P1',
            preconditions: 'User has formula management privileges.',
            steps: ['Navigate to Test Data > Custom Formulas > Create.', 'Enter name: "Generate Order ID."', 'Define formula logic: `"ORD-" + randomNumeric(8)` (generates ORD-12345678 format).', 'Test the formula (generate sample output).', 'Save the formula.'],
            expectedResults: ['Formula creation form loads.', 'Name accepted.', 'Formula logic defined.', 'Sample output: "ORD-48291037" (valid format).', 'Formula saved; appears in the formula library for use in data sets.'],
            testData: 'Formula: Generate Order ID, Pattern: ORD-XXXXXXXX.'
          },
          {
            id: 'TC-5.6.1-2',
            title: 'Custom formula with invalid logic fails validation',
            type: 'Negative',
            priority: 'P1',
            preconditions: 'User is creating a custom formula.',
            steps: ['Define formula with invalid syntax: `"ORD-" + undefinedFunction()`.', 'Click "Test."'],
            expectedResults: ['Invalid formula defined.', 'Error: "Formula validation failed: undefinedFunction is not defined." Formula cannot be saved until fixed.'],
            testData: 'Invalid formula syntax.'
          }
          ]
        },
        {
          id: 'US-5.6.2',
          story: 'As a user, I want to sync formulas across projects so that formulas are shared',
          priority: 'P2',
          sp: 3,
          status: 'EXISTING',
          acceptanceCriteria: 'Cross-project formula synchronization',
          testCases: [
          {
            id: 'TC-5.6.2-1',
            title: 'Sync formula to another project',
            type: 'Positive',
            priority: 'P2',
            preconditions: 'Custom formula "Generate Order ID" exists in Project Alpha. Project Beta exists.',
            steps: ['Navigate to Custom Formulas in Project Alpha.', 'Select "Generate Order ID."', 'Click "Sync to Project."', 'Select Project Beta.', 'Confirm sync.', 'Switch to Project Beta and verify.'],
            expectedResults: ['Formula library loads.', 'Formula selected.', 'Sync dialog opens.', 'Project Beta selected.', 'Sync confirmed.', '"Generate Order ID" appears in Project Beta\'s formula library with identical logic.'],
            testData: 'Formula: Generate Order ID, Source: Alpha, Target: Beta.'
          },
          {
            id: 'TC-5.6.2-2',
            title: 'Sync updates existing formula in target project',
            type: 'Positive',
            priority: 'P2',
            preconditions: '"Generate Order ID" exists in both projects. Source version has updated logic.',
            steps: ['Update "Generate Order ID" formula in Project Alpha.', 'Sync to Project Beta.', 'Verify Project Beta has the updated formula.'],
            expectedResults: ['Formula updated in Alpha.', 'Sync initiated.', 'Project Beta\'s "Generate Order ID" is updated to match the new logic; previous version is retained in history.'],
            testData: 'Updated formula logic.'
          }
          ]
        }
        ]
      }
    ]
  }
];
