# Employee Management Application

A responsive Employee Management Application built with **Angular**, **NgRx**, **Angular Material**, and **Bootstrap**.

The application demonstrates practical frontend development concepts including API integration, reactive forms, validation, state management, component architecture, CRUD operations, loading/error handling, responsive UI, and unit testing.

---

## Table of Contents

* [Overview](#overview)
* [Features](#features)
* [Technology Stack](#technology-stack)
* [Project Structure](#project-structure)
* [State Management](#state-management)
* [API Integration](#api-integration)
* [Employee Management](#employee-management)
* [Search](#search)
* [Employee Form](#employee-form)
* [Country Integration](#country-integration)
* [Loading and Error Handling](#loading-and-error-handling)
* [Responsive UI](#responsive-ui)
* [Smart and Dumb Components](#smart-and-dumb-components)
* [Routing](#routing)
* [Unit Testing](#unit-testing)
* [Installation](#installation)
* [Running the Application](#running-the-application)
* [Running Tests](#running-tests)
* [Build](#build)
* [API Details](#api-details)
* [Data Models](#data-models)
* [Design Decisions and Assumptions](#design-decisions-and-assumptions)
* [Performance Considerations](#performance-considerations)
* [Accessibility](#accessibility)
* [Future Improvements](#future-improvements)

---

# Overview

The Employee Management Application allows users to manage employee records through a responsive web interface.

Users can:

* View all employees.
* Search for an employee by ID.
* Add a new employee.
* Edit an existing employee.
* Delete an employee after confirmation.
* Select a country from a country list retrieved through an API.
* View loading, error, and empty states.
* Submit and validate employee information through a reactive form.

The application uses **NgRx Store, Effects, and Entity** to maintain predictable application state and synchronize API operations with the user interface.

---

# Features

## Employee Listing

The employee listing displays:

* Name
* Email
* Mobile
* Country
* Available actions

The employee data is retrieved from the employee API and stored in the NgRx Entity store.

The UI automatically updates when employees are created, updated, or deleted.

---

## Search Employee

Users can search for an employee using the employee ID.

The search process is:

```
Search Input
     ↓
NgRx Search Action
     ↓
Employee Effect
     ↓
GET /employee/:id
     ↓
Success / Failure Action
     ↓
NgRx Store
     ↓
Employee Table
```

When an employee is found, the table displays the searched employee.

When no employee is found, an appropriate message is displayed.

The search can also be cleared to restore the complete employee list.

---

## Add Employee

Users can add a new employee through the employee form.

The form contains:

* Name
* Email
* Mobile
* Country
* State
* District

After successful submission:

```
Form
 ↓
addEmployee Action
 ↓
NgRx Effect
 ↓
POST /employee
 ↓
addEmployeeSuccess
 ↓
NgRx Entity
 ↓
Employee List Updated
```

The employee list is updated through the NgRx store without manually modifying the table data.

---

## Edit Employee

Users can edit an existing employee.

When the edit route is opened, the employee ID is obtained from the route.

The application retrieves the employee from the API and populates the form automatically.

```
/:id/edit
    ↓
GET /employee/:id
    ↓
Employee Store
    ↓
Employee Signal
    ↓
Form patchValue()
```

The existing employee data is pre-populated in the form.

On submission, the application performs a `PUT` request.

```
Form
 ↓
updateEmployee Action
 ↓
NgRx Effect
 ↓
PUT /employee/:id
 ↓
updateEmployeeSuccess
 ↓
Entity Update
 ↓
Employee List Updated
```

---

## Delete Employee

Deleting an employee requires confirmation.

```
Delete
  ↓
Confirmation Dialog
  ↓
Cancel ─────────→ No action
  ↓
Confirm
  ↓
deleteEmployee Action
  ↓
DELETE /employee/:id
  ↓
deleteEmployeeSuccess
  ↓
Entity.removeOne()
  ↓
Employee removed from UI
```

The employee is removed from the NgRx Entity state after the API request succeeds.

---

# Technology Stack

| Technology       | Purpose                                          |
| ---------------- | ------------------------------------------------ |
| Angular          | Frontend framework                               |
| TypeScript       | Application programming language                 |
| NgRx Store       | Global application state                         |
| NgRx Effects     | Side effects and API integration                 |
| NgRx Entity      | Normalized employee/country collections          |
| Angular Material | Form controls, buttons, dialogs, icons, table UI |
| Bootstrap        | Responsive layout and spacing                    |
| RxJS             | Reactive programming and API streams             |
| Vitest           | Unit testing                                     |
| HttpClient       | HTTP communication                               |

---

# Project Structure

A simplified project structure is:

```
src/
└── app/
    │
    ├── core/
    │   ├── constants/
    │   ├── models/
    │   └── services/
    │
    ├── store/
    │   │
    │   ├── employee/
    │   │   ├── employee.actions.ts
    │   │   ├── employee.effects.ts
    │   │   ├── employee.reducer.ts
    │   │   ├── employee.selectors.ts
    │   │   ├── employee.state.ts
    │   │   └── *.spec.ts
    │   │
    │   └── country/
    │       ├── country.actions.ts
    │       ├── country.effects.ts
    │       ├── country.reducer.ts
    │       ├── country.selectors.ts
    │       ├── country.state.ts
    │       └── *.spec.ts
    │
    ├── features/
    │   └── employees/
    │       │
    │       ├── employee-list/
    │       ├── employee-form/
    │       └── delete-confirm-dialog/
    │
    ├── app.config.ts
    └── app.routes.ts
```

The exact folder names may vary slightly depending on the final project organization.

---

# State Management

The application uses **NgRx Store, Effects, and Entity** as required by the assignment.

## Employee State

Employee records are managed using NgRx Entity.

The Entity Adapter provides operations such as:

```ts
setAll()
addOne()
upsertOne()
updateOne()
removeOne()
```

This avoids manually manipulating employee arrays throughout the application.

For example, after deleting an employee:

```ts
employeeAdapter.removeOne(id, state)
```

updates the centralized state.

The UI consumes selectors from the store rather than maintaining a separate employee list.

---

## Employee State Flow

```
Component
    ↓
dispatch(Action)
    ↓
Effect
    ↓
API
    ↓
Success / Failure Action
    ↓
Reducer
    ↓
NgRx Entity State
    ↓
Selector
    ↓
Component
```

This keeps state changes predictable and centralized.

---

# API Integration

The application uses the provided MockAPI endpoints.

## Country API

```
GET https://669b3f09276e45187d34eb4e.mockapi.io/api/v1/country
```

This endpoint provides the country list used by the Country dropdown.

---

## Employee API

### Get All Employees

```
GET /api/v1/employee
```

### Get Employee By ID

```
GET /api/v1/employee/:id
```

### Create Employee

```
POST /api/v1/employee
```

### Update Employee

```
PUT /api/v1/employee/:id
```

### Delete Employee

```
DELETE /api/v1/employee/:id
```

The API URLs are centralized in application constants rather than being duplicated throughout components.

---

# API Service Layer

API communication is encapsulated inside dedicated services.

For example:

```ts
getEmployees()
getEmployeeById(id)
createEmployee(employee)
updateEmployee(id, employee)
deleteEmployee(id)
```

Components do not directly call `HttpClient`.

Instead:

```
Component
   ↓
NgRx Action
   ↓
Effect
   ↓
API Service
   ↓
HttpClient
```

This keeps API communication separate from presentation and state management.

---

# Employee Form

The employee form uses Angular Reactive Forms.

Fields:

| Field    | Validation                                           |
| -------- | ---------------------------------------------------- |
| Name     | Required, maximum 100 characters                     |
| Email    | Required, valid email format, maximum 150 characters |
| Mobile   | Required, exactly 10 digits                          |
| Country  | Required                                             |
| State    | Required, maximum 100 characters                     |
| District | Required, maximum 100 characters                     |

Invalid forms cannot be submitted.

The form uses Angular Material form controls and Bootstrap responsive layout classes.

---

# Form Validation

Validation errors are displayed next to the corresponding field.

Examples:

```
Name is required.
Name cannot exceed 100 characters.
Please enter a valid email address.
Email cannot exceed 150 characters.
Mobile number must contain exactly 10 digits.
Country is required.
State is required.
District is required.
```

When a user attempts to submit an invalid form, all controls are marked as touched so that validation messages become visible.

---

# Country Integration

Country data is retrieved from the Country API.

The API response contains:

```json
{
  "id": "1",
  "country": "Aruba",
  "flag": "...",
  "createdAt": "..."
}
```

The country name is displayed in the dropdown.

For the employee payload, the current implementation sends:

```json
{
  "country": "India"
}
```

rather than the country ID.

This is an intentional implementation decision because the assignment specifies a `Country` field but does not explicitly require a `countryId` field in the employee API payload.

---

# Loading and Error Handling

Different operations maintain their own loading/error states.

Examples include:

```
Employee list loading
Employee search loading
Employee form/API loading
Country loading
Add employee loading
Update employee loading
Delete employee loading
```

This prevents unrelated operations from blocking the entire interface.

For example, a delete operation should not make the employee list appear as though the entire list is loading.

---

## API Errors

API failures are handled inside NgRx Effects using `catchError()`.

A failed request dispatches an appropriate failure action:

```
API Failure
    ↓
catchError()
    ↓
Failure Action
    ↓
Reducer
    ↓
Error State
    ↓
UI Error Message
```

The application does not allow an API error to silently fail.

---

# Empty States

The application handles empty data states explicitly.

## Employee List

If no employees exist:

```
No employees found.
```

## Search

If a searched employee does not exist:

```
No employee found with the requested ID.
```

These states are handled separately so users can understand whether the entire employee list is empty or only the search returned no result.

---

# Responsive UI

The application uses **Bootstrap** for responsive layout and spacing.

The form uses Bootstrap's grid system:

```
Desktop
┌──────────────┬──────────────┐
│ Name         │ Email        │
├──────────────┼──────────────┤
│ Mobile       │ Country      │
├──────────────┼──────────────┤
│ State        │ District     │
└──────────────┴──────────────┘
```

On smaller screens, fields automatically stack:

```
Name
Email
Mobile
Country
State
District
```

Angular Material is used for interactive form controls and UI elements, while Bootstrap handles the responsive layout.

---

# Smart and Dumb Components

The application follows the Smart/Dumb component architecture requested by the assignment.

## Smart Components

Smart components are responsible for:

* Accessing NgRx Store
* Dispatching actions
* Routing
* Business logic
* Connecting state to presentation components

Examples:

```
EmployeeListPage
EmployeeFormPage
```

---

## Dumb Components

Dumb components are responsible primarily for:

* Rendering UI
* Receiving data through inputs
* Emitting user interactions through outputs

Examples:

```
EmployeeTableComponent
EmployeeSearchComponent
EmployeeFormComponent
DeleteConfirmDialogComponent
```

This separation reduces coupling and makes UI components easier to reuse and test.

---

# Routing

The application uses Angular Router.

Typical routes include:

```
/employees
/employees/add
/employees/edit/:id
```

The edit route contains the employee ID.

Example:

```
/employees/edit/123
```

The form page uses this ID to load the corresponding employee.

---

# Unit Testing

Unit tests are included to verify the application's important functionality.

The tests cover:

### API Services

* GET employees
* GET employee by ID
* POST employee
* PUT employee
* DELETE employee
* API error handling

### Reducers

* Initial state
* Loading state
* Successful API operations
* Failure states
* Entity insertion
* Entity update
* Entity deletion
* Search state

### Selectors

* All employees
* Employee count
* Searched employee
* Displayed employees
* Loading states
* Error states

### Effects

* Successful API requests
* Failed API requests
* Search
* Create
* Update
* Delete

### Forms

* Required validation
* Email validation
* Maximum length validation
* Mobile number validation
* Valid form submission

### Components

* Component creation
* Search interaction
* Clear search
* Add interaction
* Edit interaction
* Delete interaction
* Delete confirmation/cancellation
* Form population during edit

API requests are mocked during tests so that tests do not depend on the external MockAPI service.

---

# Installation

## Prerequisites

Make sure the following are installed:

* Node.js
* npm
* Angular CLI

Check the installed versions:

```bash
node --version
npm --version
ng version
```

---

## Clone the Repository

```bash
git clone <repository-url>
```

Navigate to the project:

```bash
cd <project-directory>
```

Install dependencies:

```bash
npm install
```

---

# Running the Application

Start the Angular development server:

```bash
ng serve
```

Or:

```bash
npm start
```

Open the application in a browser using the URL displayed by the Angular CLI, typically:

```
http://localhost:4200
```

---

# Running Tests

Run the complete unit test suite:

```bash
npm test
```

or use the Angular test command configured by the project:

```bash
ng test
```

The test suite uses mocked API requests and does not require the external APIs to be available.

---

# Build

Create a production build:

```bash
ng build
```

The production files are generated in the configured Angular distribution directory.

---

# API Details

The application currently uses MockAPI for demonstration purposes.

## Employee

Base URL:

```
https://669b3f09276e45187d34eb4e.mockapi.io/api/v1/employee
```

Supported operations:

```
GET     /employee
GET     /employee/:id
POST    /employee
PUT     /employee/:id
DELETE   /employee/:id
```

## Country

Base URL:

```
https://669b3f09276e45187d34eb4e.mockapi.io/api/v1/country
```

Supported operation:

```
GET /country
```

---

# Data Models

## Employee

The application uses the following employee model:

```ts
export interface Employee {
  id: string;
  name: string;
  emailId: string;
  email: string;
  mobile: string;
  country: string;
  countryId: string;
  state: string;
  district: string;
  avatar: string;
  createdAt: string;
}
```

Not every property is directly editable through the form.

System/API-managed properties such as:

```
id
avatar
createdAt
```

are preserved when updating an existing employee.

---

## Country

```ts
export interface Country {
  id: string;
  country: string;
  flag: string;
  createdAt: string;
}
```

---

# Design Decisions and Assumptions

## 1. NgRx Entity

NgRx Entity is used to maintain employee and country collections.

This provides normalized state and simplifies operations such as:

```
Add
Update
Delete
Lookup
```

---

## 2. Employee ID Is Not a Form Field

The employee ID is not editable and therefore is not included as a form control.

During edit operations, the ID is obtained from the route:

```
/edit/:id
```

This keeps identity data separate from editable employee information.

---

## 3. Country Payload

The employee form currently submits:

```ts
country: string
```

instead of:

```ts
countryId: string
```

because the assignment does not explicitly specify which property must be sent to the employee API.

If the backend contract later requires `countryId`, the mapping can be changed inside the API/effect layer without changing the UI.

---

## 4. State and District

The assignment requires State and District fields but does not provide State/District APIs.

Therefore they are implemented as validated text inputs.

---

## 5. Delete Confirmation

A confirmation dialog is displayed before deletion to prevent accidental data loss.

---

## 6. Store as the Source of Truth

The UI does not manually maintain a separate employee array after CRUD operations.

Instead:

```
API
 ↓
NgRx
 ↓
Selectors
 ↓
UI
```

This prevents multiple sources of truth and keeps the displayed employee list synchronized with application state.

---

# Performance Considerations

The application avoids unnecessary manual data manipulation and uses NgRx Entity for efficient collection updates.

Instead of replacing the complete employee collection after every mutation:

```
Delete
→ removeOne()

Update
→ updateOne()

Add
→ addOne()
```

This minimizes unnecessary state changes.

Selectors are also used to derive UI-specific data such as:

```
displayedEmployees
searchedEmployee
loading
errors
```

rather than duplicating derived state.

---

# Accessibility

The application uses semantic form controls and Angular Material components.

Accessibility considerations include:

* Labels associated with form fields.
* Visible validation messages.
* Disabled states for unavailable actions.
* Keyboard-accessible Material controls.
* Confirmation before destructive actions.
* Appropriate button types.
* Error messages associated with invalid form fields.

---

# Future Improvements

The current implementation satisfies the assignment requirements, but the following improvements could be added in a production application:

* Pagination for large employee datasets.
* Server-side search.
* Sorting and filtering.
* Debounced search input.
* More sophisticated notification/toast handling.
* Authentication and authorization.
* Role-based access control.
* Optimistic UI updates where appropriate.
* Retry mechanisms for transient API failures.
* Centralized API error handling/interceptors.
* Environment-specific API configuration.
* Caching of relatively static country data.
* More comprehensive accessibility testing.
* End-to-end testing using Playwright or Cypress.
* CI/CD pipeline with automated testing and linting.

---

# Summary

This project demonstrates a maintainable Angular architecture with:

* Angular
* TypeScript
* NgRx Store
* NgRx Effects
* NgRx Entity
* Angular Reactive Forms
* Angular Material
* Bootstrap
* REST API integration
* CRUD operations
* Search
* Form validation
* Loading and error states
* Responsive design
* Smart/Dumb component architecture
* Unit testing

The implementation is designed around a single source of truth using NgRx while keeping API communication, state management, business logic, and UI presentation separated.

---

## Author

**Frontend Developer Assignment — Employee Management Application**

Built as part of a frontend developer technical assignment.
"# dotnet-hrms-ui" 
