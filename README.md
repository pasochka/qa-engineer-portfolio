# QA Engineer Portfolio

QA Engineer with **4 years of commercial experience** in software testing. My main focus is manual testing, supported by practical experience with API testing and test automation.

## What you can find here

| Area | Materials |
|---|---|
| Manual testing | [Manual testing examples](manual-testing/README.md) |
| API testing | Postman collection covering authentication, user profile, lessons, meditation courses, diary statistics and payment workflows |
| Test automation | Playwright example for uploading audio files through an admin interface |
| Additional practice | Basic SQL, Python and Selenium; introductory JMeter practice |

## Experience

- Web applications, backend services and REST APIs.
- Android and iOS mobile applications.
- Mobile, browser and PC games.
- User profiles, subscriptions, orders and payment-related workflows.
- Functional, regression, integration, smoke and exploratory testing.
- Test documentation, bug reporting and collaboration with developers and product teams.

## Repository structure

```text
.
├── manual-testing/
│   └── README.md
├── api-testing/
│   ├── myproject-app-api.postman_collection.json
│   └── myproject-app-test-environment.example.json
├── automation/
│   ├── package.json
│   ├── upload-meditations.js
│   └── .env.example
└── README.md
```

## API testing — Postman

The collection contains 18 requests grouped by functional areas:

- Registration and authentication
- User profile and notification settings
- Lessons and progress
- Meditation courses
- Diary statistics
- Orders and payment integrations

The collection is a sanitized example. Configure a private Postman environment with a test API URL and synthetic test-account credentials before running requests. The sign-in request stores the returned access token in a collection variable.

## Test automation — Playwright

The JavaScript example automates an admin-panel workflow:

1. Sign in to an admin panel.
2. Open a course editor.
3. Read meditation metadata from a JSON file.
4. Download audio files.
5. Upload files and fill in form fields.
6. Save each record and verify that the form closes.
7. Remove temporary files and close the browser.

The example uses environment variables for configuration and credentials. It is a practical UI automation example, not a production-ready test framework. The create-button locator and post-save condition may need to be adapted to the target test application's current UI.

## Notes on confidentiality

All materials in this repository must be anonymized before publication. Internal URLs, credentials, personal data, project identifiers, private task links and proprietary source code are not included. The manual-testing examples are edited, anonymized samples; they preserve recorded results and identify expected results drafted from issue descriptions where source details were incomplete. Demonstration test cases are illustrative examples, not test cases executed on a commercial project.

Use only systems and accounts for which you have explicit authorization. Never commit `.env` files, real tokens, passwords or production data.
