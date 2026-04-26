# Test Case Plan: Aksara Karir LMS (MVP)

[Home](../README.md) > [Testing](./README.md) > Test Case Plan

## Overview

This comprehensive test plan outlines the quality assurance strategy for the **Aksara Karir LMS**. The scope covers the end-to-end user journey: from public discovery and registration to course consumption and certification. 

### Automation Strategy
- **Framework:** Playwright (TypeScript)
- **Architecture:** Page Object Model (POM) for UI isolation.
- **Data Strategy:** Use of reusable fixtures for persistent state (e.g., `adminStorageState.json`, `studentStorageState.json`).
- **Reporting:** HTML reports with trace and video logging on failure.

---

## Test Case Matrix

| Feature Name | Test Scenario Description | Type | Suggested POM Class | Priority |
|:---|:---|:---|:---|:---|
| **Auth & Registration** | Successfully register a new student account | Positive | `RegisterPage` | High |
| **Auth & Registration** | Fail to register with an existing email address | Negative | `RegisterPage` | High |
| **Auth & Registration** | Student login with valid credentials | Positive | `LoginPage` | High |
| **Auth & Registration** | Admin login with valid credentials | Positive | `AdminLoginPage` | High |
| **Auth & Registration** | Redirect to login when accessing dashboard while unauthenticated | Negative | `LoginPage` | High |
| **Course Discovery** | Filter course catalog by category or keyword | Positive | `CatalogPage` | Medium |
| **Enrollment** | Enroll in a course and upload payment proof | Positive | `CheckoutPage` | High |
| **Enrollment** | Fail to submit checkout with missing required payment fields | Negative | `CheckoutPage` | Medium |
| **Admin Controls** | Approve a pending student enrollment/payment | Positive | `AdminEnrollmentPage` | High |
| **Classroom Logic** | Join button becomes active exactly 15 minutes before session | Positive | `ClassroomPage` | High |
| **Classroom Logic** | Join button remains disabled before the 15-minute window | Negative | `ClassroomPage` | Medium |
| **File Repository** | Play a video recording via R2 presigned URL | Positive | `VideoComponent` | High |
| **File Repository** | Accessing a file resource without valid enrollment (direct URL) | Negative | `FileService` | High |
| **Certification** | Generate and download PDF certificate after completion | Positive | `AchievementPage` | Medium |
| **Certification** | Verify a certificate's authenticity via verification link | Positive | `VerifyPage` | Medium |

---

## Next Steps: Automation Roadmap

Based on MVP priorities and the "Revenue Flow," automation should be implemented in the following order. **Note:** Auth scenarios (Phase 1) are currently implemented in `e2e/tests/auth.spec.ts`.

1.  **Phase 1: Critical Auth & Admin Setup (Completed/In Progress)**
    *   `RegisterPage`, `LoginPage`, and `AdminLoginPage` UI testing (Refer to `e2e/tests/auth.spec.ts`).
    *   `AdminEnrollmentPage`: Setup fixture for approving "test students" automatically to enable downstream testing.

2.  **Phase 2: The Revenue Path**
    *   `CatalogPage` search/discovery.
    *   `CheckoutPage`: End-to-end enrollment flow from selection to payment submission.

3.  **Phase 3: The Learning Experience**
    *   `ClassroomPage`: Verification of Join button timing and timezone correctness.
    *   `FileRepository`: Validating R2 presigned URL generation and video playback.

4.  **Phase 4: Post-Course Completion**
    *   `AchievementPage`: Certificate generation logic.
    *   `VerifyPage`: Public-facing verification security.

---

**Document Owner:** Senior QA Lead  
**Last Updated:** 2026-02-22  
**Version:** 1.0.0
