
<div align="center">

# 📝 Manual Testing Examples

![Checklist](https://img.shields.io/badge/Feature%20Checklist-17%20checks-ff69b4?style=for-the-badge)
![Bug Reports](https://img.shields.io/badge/Bug%20Reports-10-ffb6c1?style=for-the-badge)
![Test Cases](https://img.shields.io/badge/Demo%20Test%20Cases-12-ffc0cb?style=for-the-badge)

</div>

---

## Feature checklist

*Feature checklist — anonymized portfolio sample*

Note: this is an anonymized excerpt of a working checklist. Task titles and recorded results are preserved; internal links and project identifiers are removed.

| № | Feature / check | Recorded result |
| ---: | --- | --- |
| 1 | Mass actions are available only to administrators | Passed |
| 2 | Negative values are handled correctly | Passed |
| 3 | Refund status changes are reflected in the relevant purchase and order histories | Not recorded |
| 4 | Bulk subscription extension: filtering subscriptions and previewing the calculation | Passed |
| 5 | Bulk subscription extension: activity checks and protection against duplicate processing | Passed |
| 6 | Bulk subscription extension: active subscriptions are extended; end date and auto-charge date shift | Passed |
| 7 | Bulk subscription extension: report generation | Failed |
| 8 | Bulk subscription extension: events and updated subscription dates are sent to integrations | Passed |
| 9 | Web: subscription type filter in operation history | Passed |
| 10 | Web: start bulk extension by ID or filters | Passed |
| 11 | Web: enter the number of days for bulk extension | Passed |
| 12 | Web: display the bulk extension report | Passed |
| 13 | Verify the chart | Not recorded |
| 14 | Verify statuses in the report | Passed |
| 15 | Calendar grid block: receive totalDays from API and update existing statistics models | Passed |
| 16 | Calendar data source and statistics display | Partially verified |
| 17 | Send eventId, playbackId and startedAt in course/progress events | Not recorded |

## Bug reports

*Bug reports — anonymized portfolio sample*

Note: descriptions are edited for readability and anonymization. Steps and actual results are based on the source. Expected results are drafted from the issue descriptions where the source was incomplete and should be reviewed before publication.

### 1. Title: Deleted meditation remains available offline

**Environment:** iOS 16.5; device model omitted

**Preconditions:** Download a meditation before it is deleted.

**Steps / scenario:**

1. Download a meditation.
2. Close the app.
3. Delete the meditation in the admin panel.
4. Open the app offline.

**Expected result (drafted from issue description):** Deleted meditation is not available offline.

**Actual result / notes:** The deleted meditation remains in the downloaded list if the app did not refresh the available-program list after deletion. The source also records a reverse check: refreshing the list online before going offline removes it.

### 2. Title: Daily reminder push notification uses an unclear icon

**Environment:** Android; device model and OS version omitted

**Preconditions:** Receive a daily meditation reminder push notification.

**Steps / scenario:**

Compare the reminder notification icon with the icon used for a support-message notification.

**Expected result (drafted from issue description):** The reminder icon is sufficiently large and readable.

**Actual result / notes:** The reminder notification icon appears smaller than the comparison icon. Exact dimensions were not specified.

### 3. Title: Diary statistics keep loading in offline mode

**Environment:** iOS 26.2; device model omitted

**Preconditions:** Open the diary while offline.

**Steps / scenario:**

1. Disable network access.
2. Open the diary screen.

**Expected result (drafted from issue description):** Statistics should not display an endless loading indicator; the source suggests using a skeleton state consistent with the Android behavior.

**Actual result / notes:** An endless loading indicator is displayed. The source does not specify a final expected-result screenshot.

### 4. Title: Operation statistics are shown in support chat despite the updated design

**Environment:** Admin panel; support-role account

**Preconditions:** Sign in with the Support employee role and open a user conversation.

**Steps / scenario:**

Open the operation section in the conversation.

**Expected result (drafted from issue description):** Only a link/button to the operation history should remain; operation statistics should not be displayed.

**Actual result / notes:** The source reports that the statistics section is still displayed. Internal design link removed.

### 5. Title: Subscription screen becomes grey after reconnecting to the network

**Environment:** Android 16; device model omitted

**Preconditions:** Be on the subscription purchase screen.

**Steps / scenario:**

1. Open the subscription purchase screen.
2. Disable the network.
3. Refresh the screen several times.
4. Restore the network.
5. Return to the app.

**Expected result (drafted from issue description):** The subscription screen remains usable after the connection is restored.

**Actual result / notes:** The screen becomes grey. Video evidence was referenced in the original report but is not included in this portfolio copy.

### 6. Title: Meditation progress is assigned to the previous calendar day in some time zones

**Environment:** iOS 16.5; device model omitted

**Preconditions:** Use an account with diary progress tracking enabled.

**Steps / scenario:**

1. Set a timezone with a negative UTC offset (example from source: UTC−6).
2. At 08:00 local time on 17 June, complete a meditation.
3. Check the calendar and progress date.
4. Compare with timezones UTC+3, UTC+9 and UTC+12.

**Expected result (drafted from issue description):** Progress is assigned to the user's current local calendar day.

**Actual result / notes:** The calendar marks 17 June, while the progress record is assigned to 16 June in the UTC−6 example. The source also notes inconsistent behavior in other tested time zones.

### 7. Title: Empty surname is displayed as null in the admin panel

**Environment:** Admin panel

**Preconditions:** User profile has an empty surname field.

**Steps / scenario:**

1. Leave the surname field empty in the user profile.
2. Open the user's record in the admin panel.

**Expected result (drafted from issue description):** The empty surname is displayed as an empty value or an appropriate placeholder.

**Actual result / notes:** The admin panel displays the literal value null.

### 8. Title: Phone number is returned as a string for some accounts

**Environment:** API response; specific accounts omitted

**Preconditions:** Have access to test accounts with different phone-number data.

**Steps / scenario:**

Compare the phone-number field in API responses for several test accounts.

**Expected result (drafted from issue description):** The phone-number field uses a consistent data type across accounts.

**Actual result / notes:** The source reports that the phone number is returned as a string for some accounts. Exact response samples were not included.

### 9. Title: Expired push token is not removed

**Environment:** Android 15; device model omitted

**Preconditions:** Use an account with an expired FCM token.

**Steps / scenario:**

1. Allow the push token to expire.
2. Trigger the token-removal flow.
3. Inspect the request payload and push behavior.

**Expected result (drafted from issue description):** The expired token is removed and duplicate notifications are not sent.

**Actual result / notes:** The token field in the removal request is empty. The source notes that this may cause duplicate push notifications; causality was not confirmed.

### 10. Title: Google sign-in returns an authorization error

**Environment:** Android 15; device model omitted

**Preconditions:** Attempt to sign in using Google authentication.

**Steps / scenario:**

1. Start Google sign-in.
2. Complete the authentication flow.
3. Observe the result.

**Expected result (drafted from issue description):** The user is authenticated successfully when valid credentials are provided.

**Actual result / notes:** A Google authorization error is returned. Original logs and video are not included.

## Demo test cases

*Illustrative test cases — drafted for portfolio*

These scenarios are examples created from the functional areas represented in the API collection. They are not presented as original test cases executed on the commercial project. Adjust exact request data and expected HTTP codes to the API contract and test environment.

### TC-API-001 — Register a new user with valid data

**Feature:** Registration

**Scenario:** Register a new user with valid data

**Preconditions:** A unique test email address is available.

**Steps:**

1. Request a registration code.
2. Obtain the code using the approved test flow.
3. Submit the code, email and valid password.
4. Check the response and user state.

**Expected result:** Registration completes successfully; the user can proceed to authentication. Exact response fields are checked against the API contract.

**Test type:** Positive / API

**Priority:** High

### TC-API-002 — Attempt registration with an invalid or expired code

**Feature:** Registration

**Scenario:** Attempt registration with an invalid or expired code

**Preconditions:** A test email address is available; an invalid or expired code can be supplied.

**Steps:**

1. Request a registration code.
2. Submit an invalid or expired code with the email.
3. Inspect the response.

**Expected result:** Registration is rejected; the response indicates that the code is invalid or expired without creating an account.

**Test type:** Negative / API

**Priority:** High

### TC-API-003 — Sign in with valid test credentials

**Feature:** Authentication

**Scenario:** Sign in with valid test credentials

**Preconditions:** A registered test account exists.

**Steps:**

1. Send the sign-in request with valid test credentials.
2. Inspect the response.
3. Use the returned token for an authorized profile request.

**Expected result:** Authentication succeeds and a non-empty access token is returned; the token can authorize a protected request.

**Test type:** Positive / API

**Priority:** High

### TC-API-004 — Sign in with an incorrect password

**Feature:** Authentication

**Scenario:** Sign in with an incorrect password

**Preconditions:** A registered test account exists.

**Steps:**

1. Send the sign-in request with the correct email and an incorrect password.
2. Inspect the response.

**Expected result:** Authentication is rejected; no valid access token is issued; the response does not expose sensitive account information.

**Test type:** Negative / API

**Priority:** High

### TC-API-005 — Request password reset for a registered test account

**Feature:** Password recovery

**Scenario:** Request password reset for a registered test account

**Preconditions:** A registered test account is available; test email access is configured.

**Steps:**

1. Request a password-reset email.
2. Complete the reset flow with a valid test code and a new password.
3. Sign in using the new password.

**Expected result:** The password is updated; the new password works for authentication. The old password is no longer accepted, subject to the product's policy.

**Test type:** Positive / API

**Priority:** High

### TC-API-006 — Get and update the current user's profile

**Feature:** User profile

**Scenario:** Get and update the current user's profile

**Preconditions:** A valid access token is available.

**Steps:**

1. Get the current profile.
2. Update editable profile fields with valid test values.
3. Get the profile again.

**Expected result:** The response contains the updated profile values; fields not included in the update remain unchanged.

**Test type:** Positive / API

**Priority:** Medium

### TC-API-007 — Update profile with an empty optional surname

**Feature:** User profile

**Scenario:** Update profile with an empty optional surname

**Preconditions:** A valid access token is available.

**Steps:**

1. Submit a profile update with the optional surname empty.
2. Retrieve the profile.
3. Check how the value is represented in the API and admin UI, where accessible.

**Expected result:** The optional field is handled consistently; the literal string null is not displayed as user data.

**Test type:** Boundary / API + UI

**Priority:** Medium

### TC-API-008 — Add and remove an FCM token

**Feature:** Notifications

**Scenario:** Add and remove an FCM token

**Preconditions:** A valid access token and a synthetic test token are available.

**Steps:**

1. Add the test FCM token.
2. Verify the token is registered using the supported observable behavior.
3. Remove the same token.
4. Repeat removal if the contract allows it.

**Expected result:** The token is added and removed according to the API contract; removal uses the same token value and does not create duplicate notifications.

**Test type:** Positive / API

**Priority:** High

### TC-API-009 — Update notification preferences

**Feature:** Notifications

**Scenario:** Update notification preferences

**Preconditions:** A valid access token is available.

**Steps:**

1. Submit notification preferences with both flags enabled.
2. Retrieve the current settings if an endpoint is available.
3. Repeat with one flag disabled.

**Expected result:** The saved preferences match the submitted values and are applied consistently.

**Test type:** Positive / API

**Priority:** Medium

### TC-API-010 — Submit lesson playback progress

**Feature:** Lessons

**Scenario:** Submit lesson playback progress

**Preconditions:** A valid access token and an available lesson identifier are available.

**Steps:**

1. Retrieve the lesson.
2. Submit a valid progress value.
3. Retrieve the lesson or progress data again.

**Expected result:** Progress is accepted and reflected in the relevant lesson/progress data; invalid values are rejected according to the contract.

**Test type:** Positive + boundary / API

**Priority:** Medium

### TC-API-011 — Complete a meditation and verify diary data

**Feature:** Meditation courses

**Scenario:** Complete a meditation and verify diary data

**Preconditions:** A valid access token and an available course/meditation are available.

**Steps:**

1. Retrieve course data.
2. Complete one meditation.
3. Retrieve course or diary data again.
4. Check the completion state and date.

**Expected result:** The meditation is marked as completed once; related course and diary data are updated consistently.

**Test type:** Integration / API

**Priority:** High

### TC-API-012 — Create an order using the test payment flow

**Feature:** Orders

**Scenario:** Create an order using the test payment flow

**Preconditions:** A payment sandbox and synthetic test customer data are available.

**Steps:**

1. Submit an order with valid test customer data and a supported item.
2. Inspect the response and created order state.
3. Repeat with invalid or missing required data.

**Expected result:** A valid order is created according to the API contract; invalid data is rejected without creating an unintended order. No real payment is made.

**Test type:** Positive + negative / API

**Priority:** High
