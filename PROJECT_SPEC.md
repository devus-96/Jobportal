# JobPortal Project Specification

## 1. Purpose and scope

JobPortal is a web application for discovering job vacancies, managing employer listings, submitting CVs, and moderating company and job submissions. The product is implemented as two applications:

- **JFrontEnd** is a React single-page application (SPA) that provides the candidate, employer, and administrator interfaces.
- **job-portal-api** is a Laravel JSON API that provides authentication, persistence, search, applications, and moderation operations.

This document describes the behavior evidenced by the current source code. It is a current-state specification, not a commitment that every visible frontend control is currently backed by a working API.

## 2. Intended users and roles

| Role | Main capabilities represented in the product |
|---|---|
| Visitor | Browse approved jobs, companies, and categories; search jobs; view job and company details; register or sign in. |
| Candidate (`user`) | Maintain a basic profile, apply to a job with a CV, and review submitted applications. |
| Employer (`employer`) | Register a company, manage the company profile, create/edit/delete its job listings, review applications, and accept or reject applicants. |
| Administrator (`admin`) | View platform summaries, manage categories, inspect pending company/job submissions, approve or reject them, and view job applications. |

Roles are stored on the `users` table. The user registration endpoint creates a candidate role by default; employer registration creates an employer account and associated company. The schema includes an admin role, but this repository does not show an admin account-creation flow.

## 3. Product capabilities and user journeys

### 3.1 Public job discovery

1. The home page loads job categories, a paginated list of recent approved jobs, and a list of top companies.
2. Visitors can open the full company directory, view a company's profile and listings, browse categories, or open a category's jobs.
3. Job search accepts a title and/or location and presents paginated results.
4. A job detail page presents the job description, requirements, salary, deadline, and company information.
5. A visitor who is not signed in sees an authentication prompt instead of an application form.

The public job list is limited to accepted jobs. Company directory results are also limited to accepted companies. Job details are fetched by ID; the API does not apply the accepted-status filter in its individual job detail handler.

### 3.2 Candidate registration, authentication, and applications

1. A candidate registers with name, email, password, and password confirmation, or signs in with email and password.
2. Successful authentication returns a Sanctum personal access token. The frontend persists the token in browser `localStorage`.
3. An authenticated candidate can view their name/email profile and their own applications.
4. On a job detail page, the frontend checks whether the candidate has already applied.
5. An eligible candidate submits a CV and job ID. The API accepts PDF, DOC, or DOCX files up to 2 MB, records a pending application, and prevents duplicate applications for the same user/job pair.

The application table has `pending`, `accepted`, and `rejected` statuses. A candidate-facing application withdrawal or profile-edit feature is not implemented in the inspected routes and pages.

### 3.3 Employer onboarding and hiring

1. An employer registers using company details, account credentials, and optional company logo and cover image.
2. Registration creates an employer user, a company with pending status, and a Sanctum token.
3. The employer dashboard displays the company status and its job postings. Employers can update company text fields and images.
4. The employer creates a job with title, description, requirements, salary, deadline, category, and optional location. New jobs default to pending review.
5. The employer can inspect, edit, or delete their own job and see its applications.
6. Employers can set an application status to accepted or rejected.

Job creation and editing require an authenticated request and check that the caller has the employer role and owns the job's company. The source does not enforce that a company is approved before an employer can submit jobs.

### 3.4 Administration and moderation

The frontend includes an administrator dashboard with aggregate company, user, and recent-job lists, pending company/job views, job application inspection, and category management. Approval changes a pending company or job to accepted. Rejection deletes the company or job record rather than setting its status to `rejected`.

The current frontend also offers an upload control for website background slides, but no matching endpoint was found in the API routes. Admin screens are presentational routes in the SPA; route definitions do not themselves enforce an administrator role.

## 4. Frontend specification

### 4.1 Technology and structure

- React 19, TypeScript, Vite, and React Router 7.
- Tailwind CSS 4 for styling; Lucide and React Icons for icons.
- Axios for API calls.
- Browser routes and page loaders/actions are configured in `JFrontEnd/src/App.tsx`.
- Shared authentication/search state is provided by a React context. The token is initially read from `localStorage`.

### 4.2 Screen and route inventory

| Browser path | Purpose |
|---|---|
| `/` | Home: categories, recent jobs, top companies |
| `/login`, `/register` | Candidate sign-in and registration |
| `/allcompanies` | Approved company directory |
| `/allcompanies/:id` | Company profile and associated jobs |
| `/jobbycategory` | Category directory |
| `/category/:categoryId` | Jobs for a selected category |
| `/userJobs/:id` | Job detail and candidate application form |
| `/search-results` | Search results; query state is read from URL parameters |
| `/companies` | Employer landing page |
| `/companies/companylogin`, `/companies/companyregister` | Employer sign-in and registration |
| `/companies/dashboard` | Employer company profile and job list |
| `/companies/uploadJob` | Create a job listing |
| `/companies/companyJobs/:id` | Employer job detail, editing, and applicant management |
| `/profile` | Candidate profile summary |
| `/profile/jobApplications` | Candidate application list |
| `/admin` | Administrator dashboard |
| `/admin/manage` | Category and website asset management UI |
| `/admin/adminspecificCompany/:id`, `/admin/adminspecificJob/:id` | Admin detail views |
| `/admin/pendingcompanies`, `/admin/pendingjobs` | Moderation queues |
| `/admin/job-applications` | Application overview |

The API base URL currently appears as `http://127.0.0.1:8000/api` in the Axios configuration and authentication helper. A production deployment needs an environment-specific API URL and matching CORS configuration.

## 5. Backend and data specification

### 5.1 Technology

- PHP 8.2+, Laravel 12, Laravel Sanctum.
- Database configured by Laravel environment settings; a SQLite database file is present in the repository.
- Uploaded company/category images and candidate CVs use Laravel's public storage disk.
- API routes are defined in `job-portal-api/routes/api.php`; auth routes are loaded from `routes/auth.php`.

### 5.2 Database overview

The relational schema is managed by Laravel migrations in `job-portal-api/database/migrations`. A SQLite database file is included in the repository, but the active database driver and connection are selected by Laravel environment configuration; deployments may use another supported database. The schema contains five product tables and nine Laravel/framework-support tables.

The screenshot's table diagram corresponds to these migrations. `jobs` is the product's job-posting table; queue batch metadata is stored separately in `job_batches` and `failed_jobs`. No queue `jobs` table is defined by the migrations inspected here.

### 5.3 Product tables and columns

| Table | Columns and constraints |
|---|---|
| **users** | `id` BIGINT primary key; `name` VARCHAR(255); `email` VARCHAR(255), unique; nullable `email_verified_at` TIMESTAMP; `password` VARCHAR(255); `role` ENUM(`user`, `employer`, `admin`), default `user`; nullable `remember_token` VARCHAR(100); `created_at`, `updated_at` TIMESTAMP. |
| **companies** | `id` BIGINT primary key; `employer_id` BIGINT foreign key to `users.id`, cascade on user deletion; `name` VARCHAR(255); `description` TEXT; nullable `logo`, `background_photo`, `location`, `website` VARCHAR(255); `status` ENUM(`pending`, `accepted`, `rejected`), default `pending`; timestamps. |
| **categories** | `id` BIGINT primary key; `name` VARCHAR(255); `slug` VARCHAR(255); nullable `icon` VARCHAR(255); timestamps. |
| **jobs** | `id` BIGINT primary key; `company_id` BIGINT foreign key to `companies.id`, cascade on company deletion; `category_id` BIGINT foreign key to `categories.id`, cascade on category deletion; `title` VARCHAR(255); `description`, `requirements` TEXT; `salary` FLOAT/DOUBLE; nullable `location` VARCHAR(255); `deadline` DATE; `status` ENUM(`pending`, `accepted`, `rejected`), default `pending`; timestamps. |
| **job_applications** | `id` BIGINT primary key; `job_id` BIGINT foreign key to `jobs.id`, cascade on job deletion; `user_id` BIGINT foreign key to `users.id`, cascade on user deletion; `cv_path` VARCHAR(255); `status` ENUM(`pending`, `accepted`, `rejected`), default `pending`; timestamps; unique composite constraint (`job_id`, `user_id`). |

### 5.4 Laravel and infrastructure tables

These tables support authentication, caching, migrations, and Laravel's queue infrastructure. They are not job-portal business records.

| Table | Purpose and key columns |
|---|---|
| **personal_access_tokens** | Sanctum API credentials: `id`; polymorphic `tokenable_type` and `tokenable_id`; `name`; unique `token`; nullable `abilities`, `last_used_at`, and indexed `expires_at`; timestamps. |
| **password_reset_tokens** | Password-reset state keyed by `email`, with `token` and nullable `created_at`. |
| **sessions** | Session payloads: string primary key `id`; nullable indexed `user_id`; nullable IP address and user agent; `payload`; indexed `last_activity`. The migration indexes `user_id` but does not declare it as a foreign key. |
| **cache** | Cache values keyed by primary-key `key`, with `value` and indexed integer `expiration`. |
| **cache_locks** | Cache-lock ownership keyed by primary-key `key`, with `owner` and indexed integer `expiration`. |
| **migrations** | Laravel migration history, including migration name and batch number. |
| **job_batches** | Queue batch metadata keyed by string `id`: `name`, job counts, `failed_job_ids`, optional `options`, and cancellation/creation/finish timestamps stored as integers. |
| **failed_jobs** | Queue failure records: `id`, unique `uuid`, connection, queue, payload, exception, and `failed_at`. |

### 5.5 Relationships and deletion behavior

```text
users 1 ─── 0..1 companies
users 1 ─── 0..* job_applications
companies 1 ─── 0..* jobs
categories 1 ─── 0..* jobs
jobs 1 ─── 0..* job_applications

users 1 ─── 0..* personal_access_tokens (polymorphic Sanctum tokenable)
users 0..1 ─── 0..* sessions (user_id is nullable and indexed, not FK-constrained)
```

- A company belongs to its employer through `companies.employer_id`; the user model exposes a `hasOne` relation. The migration does **not** make `employer_id` unique, so the one-company-per-employer rule is expressed by application behavior rather than a database uniqueness constraint.
- A job belongs to exactly one company and one category. A company and category may each have many jobs.
- A job application belongs to one user and one job. The composite unique constraint prevents the same user from applying to the same job more than once.
- Deleting a user cascades to their company and applications. Deleting a company cascades to its jobs; deleting a category cascades to its jobs; deleting a job cascades to its applications. These cascades make admin rejection-by-deletion potentially remove dependent records.
- `personal_access_tokens.tokenable_*` is a polymorphic association and therefore is not represented by a conventional single-table foreign key.

### 5.6 Validation rules visible in the API

- **Job create/update:** title, description, and requirements are required strings with minimum length 4; salary is required and numeric; deadline is required and a date; category must exist; location is optional text.
- **Employer registration:** email must be valid and unique; password is confirmed and at least 8 characters; company name and description are required; logo and background image are optional image files with accepted JPEG/PNG/JPG/GIF formats and a 2 MB limit; location and website are optional.
- **Job application:** `job_id` must exist; `cv_path` must be a PDF, DOC, or DOCX file no larger than 2 MB.
- **Company profile update:** optional name, description, location, website, logo, and background image. The API allows a 4 MB maximum for a profile background image.
- **Category creation:** unique name; optional image logo, up to 2 MB, with JPEG/PNG/JPG/SVG formats.

## 6. API contract inventory

All paths below are under `/api`. Laravel API resources expose their conventional resource methods unless noted. Authenticated means the route is inside the `auth:sanctum` middleware group.

### 6.1 Authentication

| Method | Path | Access | Behavior |
|---|---|---|---|
| POST | `/register` | Guest | Create candidate account; return user and token. |
| POST | `/login` | Guest | Authenticate and return user and token. |
| POST | `/logout` | Authenticated | Revoke the current access token. |
| POST | `/forgot-password` | Guest | Request password reset link. |
| POST | `/reset-password` | Guest | Reset password. |
| GET | `/verify-email/{id}/{hash}` | Authenticated/signed | Verify email. |
| POST | `/email/verification-notification` | Authenticated | Resend verification notification. |
| GET | `/user` | Authenticated | Return the authenticated user. |
| POST | `/register-company` | Public route | Create employer account, pending company, and token. |

### 6.2 Public discovery and category endpoints

| Method | Path | Behavior |
|---|---|---|
| GET | `/userJobs` | Paginated accepted jobs (5 per page). |
| GET | `/userJobs/{id}` | Return one job with company data. |
| GET | `/jobs/search?title=&location=` | Search accepted jobs; 3 per page. |
| GET | `/topCompanies` | Return up to five companies ordered by a count of jobs with applications. |
| GET | `/allCompaines` | Return accepted companies. The spelling is part of the current route contract. |
| GET | `/allCompaines/{id}` | Return company and loaded jobs. |
| GET | `/categories` | List categories. |
| GET | `/categories/{id}` | Return a category and its jobs. |
| POST | `/categories` | Create a category (resource endpoint). |
| DELETE | `/categories/{id}` | Delete a category. |

The API resource route for `userJobs` also registers store/update/delete handlers, but those handlers are empty. The company public resource route also registers resource methods whose store/destroy handlers are empty; its update handler is implemented.

### 6.3 Authenticated employer and application endpoints

| Method | Path | Behavior |
|---|---|---|
| GET/POST | `/companyJobs` | Retrieve the caller's company/jobs or create a job for that company. |
| GET/PUT/PATCH/DELETE | `/companyJobs/{id}` | Read, update, or delete a job after employer-role and company ownership checks. |
| GET/POST | `/jobApplication` | List applications or submit an application. |
| GET | `/jobApplication/{id}` | Return an application resource. |
| PUT/PATCH | `/jobApplication/{id}` | Update application status (`accepted` or `rejected`). |
| GET | `/userJobApplications` | Return the authenticated user's applications. |
| GET | `/companyJobApplications/{jobId}` | Return applications for a job belonging to the caller's company. |
| GET | `/existingJobApplication/{id}` | Return whether the authenticated candidate already applied to the job. |
| GET | `/profile` | Return the authenticated user's profile. |
| GET | `/companyId` | Return the authenticated employer's company ID. |

### 6.4 Authenticated administrator endpoints

| Method | Path | Behavior |
|---|---|---|
| GET | `/admin/allCompanies` | List companies. |
| GET | `/admin/allUsers` | List candidate-role users. |
| GET | `/admin/allRecentJobs` | List jobs ordered newest first. |
| GET | `/admin/pending-companies` | List pending companies. |
| GET | `/admin/pending-jobs` | List pending jobs with company data. |
| PATCH | `/admin/companies/{id}/approve` | Set company status to accepted. |
| PATCH | `/admin/jobs/{id}/approve` | Set job status to accepted. |
| DELETE | `/admin/companies/{id}/reject` | Delete the company. |
| DELETE | `/admin/jobs/{id}/reject` | Delete the job. |

## 7. Data and response conventions

- Laravel JSON resources serialize companies, jobs, categories, users, and applications.
- Collection responses generally use Laravel resource collection pagination metadata under `data` and `links`/`meta`.
- Company resources expose public storage URLs for logo and background image.
- Application resources expose a public URL for `cv_path`, plus `job`, `applier`, `job_id`, and `user_id`.
- The frontend sends bearer tokens for protected API requests. Candidate and employer tokens are held in browser `localStorage`.

## 8. Non-functional expectations

These are appropriate operating expectations implied by the product architecture; they should be confirmed before treating them as acceptance criteria:

- Responsive browser interface for desktop and mobile layouts.
- Validate all client-submitted fields on the server; display actionable validation and authorization errors.
- Keep candidate CVs and company assets in persistent storage, with correct permissions and public/private access rules.
- Use environment configuration for API base URL, CORS origins, database, app key, and storage.
- Preserve foreign-key integrity and unique candidate/job application constraints.
- Paginate listing endpoints rather than returning unbounded data; current page sizes differ by endpoint.
- Restrict administrative and employer actions by role and resource ownership on the server, not only through hidden frontend controls.
- Avoid exposing personal application data and CVs to users who are not entitled to see them.

## 9. Known implementation gaps and integration risks

The following are directly visible in the checked-in source and should be resolved or deliberately accepted before release:

1. **Authorization is incomplete:** admin endpoints require a Sanctum token but do not visibly check the `admin` role. Category create/delete and company profile update routes are outside the authenticated route group. Application status update checks the status value but does not check that the caller owns the related company/application.
2. **Admin-only frontend routes are not protected:** the router declares admin pages without role guards. The backend must remain authoritative regardless of frontend route visibility.
3. **Frontend/backend route mismatch:** the frontend requests `/companies/{id}` for company profile reads/updates, while the API resource is registered under the misspelled `/allCompaines` path. The admin frontend requests `/admin/website-backgrounds`, for which no API route/controller was found.
4. **Application CV format mismatch:** the job-detail UI copy says “PDF / Image,” but server validation accepts PDF, DOC, and DOCX and rejects images.
5. **Application document privacy:** application resources convert CV paths into public storage URLs. Access policy and whether CV links should be public need an explicit product/security decision.
6. **Status behavior differs from the schema:** rejected companies/jobs are deleted by admin actions, even though both tables define a `rejected` status. This can also cascade-delete related records.
7. **Approval workflow is not fully enforced:** public job listing filters approved jobs, but individual job lookup returns a job by ID without checking status. Employer job posting does not require the company's status to be accepted.
8. **Token and API configuration are local-development-specific:** the frontend hard-codes `127.0.0.1:8000`; CORS defaults to `localhost:3000`. These values need to be aligned for deployment.
9. **Some UI controls have no corresponding implemented endpoint:** website background uploads are visible in Admin Manage, but no matching server route exists. Additional frontend links/features should be checked against the route table before being considered complete.
10. **Resource edge cases need handling:** the company detail handler can construct a resource from a missing company; resource routes also expose some empty handlers, and several frontend data paths use broad `any` types.

## 10. Repository-level verification and delivery notes

- Frontend build: `npm run build` in `JFrontEnd`.
- Frontend lint: `npm run lint` in `JFrontEnd`.
- API tests: `composer test` in `job-portal-api`.
- Local API base URL, frontend origin, and database configuration must be set consistently in environment configuration before end-to-end testing.

This specification was derived from the route/page setup, API route declarations, controllers, form requests, resources, models, and migrations in the two project folders. Where behavior is uncertain or incomplete, it is identified above rather than inferred as an existing capability.
