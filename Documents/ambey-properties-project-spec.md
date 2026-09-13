# Ambey Properties

## 1. Project Overview

Build a modern, responsive property dealer website for **Ambey Properties**.

The business deals in:

- Residential plots
- Houses and kothis
- Commercial properties
- Shops
- Agricultural land
- New colonies and development projects
- Buying and selling properties

The first version must be a simple, professional property catalogue and business website. It must not be over-engineered.

The public website will be available at:

`https://ambey-properties.com`

The private admin panel will be available at:

`https://ambey-properties.com/admin`

There must be no public login or registration button. Only the administrator should access the admin panel.

---

## 2. Main Objective

The MVP should allow:

1. Normal visitors to browse properties.
2. Visitors to open a property details page.
3. Visitors to contact the dealer through phone or WhatsApp.
4. Visitors to view the dealer's business information and contact details.
5. The administrator to log in at `/admin`.
6. The administrator to add, edit, publish, hide, feature, reserve, and mark properties as sold.
7. The administrator to create and manage property projects/colonies.
8. The public website to automatically display the latest published data from the backend.

Do not build a full CRM, lead management system, site-visit system, payment system, or notification system in the MVP.

---

## 3. Product Vision

The website should feel like a premium digital property showroom, not a large marketplace clone.

Brand positioning:

> Ambey Properties — Your trusted partner for plots, homes, commercial properties, and real estate investments.

The design should be:

- Clean
- Premium
- Trustworthy
- Mobile-first
- Easy to navigate
- Image-focused
- Fast
- Local-business friendly
- Easy for a non-technical dealer to manage

Avoid unnecessary animations, complex dashboards, excessive gradients, and crowded layouts.

---

## 4. Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Ant Design
- Tailwind CSS
- React Router
- TanStack Query for API state and caching
- Axios or a small typed fetch wrapper
- ESLint
- Prettier

Use:

- Tailwind CSS for the public website layout and visual design.
- Ant Design for admin tables, forms, modals, upload controls, filters, and dashboard components.
- Reusable components instead of duplicated page code.

### Backend

- Python
- FastAPI
- Pydantic v2
- SQLAlchemy 2
- Alembic
- PostgreSQL
- Password hashing using a secure password-hashing library
- JWT or secure cookie-based authentication
- Pytest
- Ruff

Start with a modular monolith. Do not use microservices.

### Storage

For the first development version, image URLs may be used as temporary mock data.

For production, use a proper image storage provider such as Cloudinary or S3-compatible object storage. Store image URLs and metadata in PostgreSQL, not image binary files.

### Deployment

Possible deployment architecture:

- Frontend: Vercel, Netlify, or Cloudflare Pages
- Backend: Render, Railway, Fly.io, or a VPS
- Database: Managed PostgreSQL
- Domain: `ambey-properties.com`
- API subdomain: `api.ambey-properties.com`

The domain and hosting provider are separate decisions. Do not assume that purchasing the domain automatically includes backend hosting.

---

## 5. Repository Structure

Use a monorepo:

```text
ambey-properties/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── hooks/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/
│   ├── package.json
│   ├── vite.config.ts
│   └── README.md
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── routes/
│   │   │   └── dependencies.py
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── main.py
│   │   └── config.py
│   ├── tests/
│   ├── alembic/
│   ├── pyproject.toml
│   └── README.md
├── docs/
│   ├── architecture.md
│   ├── api-contract.md
│   └── database-schema.md
├── .env.example
├── docker-compose.yml
├── README.md
└── .gitignore
```

Keep frontend and backend independently runnable.

---

## 6. Public Website Pages

### 6.1 Home Page

Route:

`/`

Sections:

1. Header/navbar
2. Brand logo/name
3. Hero section
4. Search/filter area
5. Featured properties
6. Property categories
7. Featured projects
8. Why choose Ambey Properties
9. Recently added properties
10. Call-to-action section
11. Footer

Header navigation:

- Home
- Properties
- Projects
- About Us
- Contact

Do not show Login or Register in the public header.

Hero copy example:

> Find the Right Property for Your Future

Supporting text:

> Explore residential plots, homes, commercial properties, and new development projects with Ambey Properties.

Hero actions:

- Explore Properties
- Contact Dealer

The homepage must be editable later without rewriting the entire application.

---

### 6.2 Properties Page

Route:

`/properties`

Features:

- Property cards
- Search by title or location
- Filter by property type
- Filter by status
- Filter by minimum and maximum price
- Sort by newest, price low to high, and price high to low
- Pagination or load-more
- Empty state
- Loading state
- Error state

Public users should only see published properties.

Default public listing behavior:

- Show `available` properties.
- Optionally show `reserved` properties with a clear badge.
- Hide sold properties from the default listing.
- Provide a future-ready option to show sold properties separately.

Property card fields:

- Cover image
- Property title
- Location
- Property type
- Area
- Price
- Status badge
- Featured badge where applicable
- View Details button

---

### 6.3 Property Details Page

Route:

`/properties/:slug`

The page must include:

- Image gallery
- Property title
- Location
- Price
- Property type
- Area and unit
- Facing
- Road width
- Status
- Description
- Key features
- Nearby landmarks if available
- Map/location section
- Dealer contact section
- Call button
- WhatsApp button
- Related properties

Use a readable slug, but use the database ID internally.

Example:

`/properties/120-gaj-residential-plot-jagadhri`

If the property does not exist or is not published, show a proper 404/not-found state.

Do not expose private documents or internal notes on the public property page.

---

### 6.4 Projects Page

Route:

`/projects`

Show projects/colonies created by the administrator.

Each project card can include:

- Project cover image
- Project name
- Location
- Short description
- Price range if available
- Available plot count if available
- View Project button

---

### 6.5 Project Details Page

Route:

`/projects/:slug`

Include:

- Project name
- Location
- Description
- Gallery
- Project highlights
- Available plot sizes
- Road width
- Facilities
- Map
- Contact dealer button
- Related properties

Do not build an interactive colony layout in the MVP. Keep the data model extensible so an interactive layout can be added later.

---

### 6.6 About Page

Route:

`/about`

Include:

- Business introduction
- Dealer profile
- Service categories
- Local area expertise
- Trust-focused content
- Call-to-action

Use editable content where practical.

---

### 6.7 Contact Page

Route:

`/contact`

Include:

- Business name
- Office address
- Phone number
- WhatsApp number
- Email if available
- Office hours if available
- Map embed or map link
- Call and WhatsApp buttons

Do not build a public enquiry form in the first MVP unless explicitly requested.

---

## 7. Admin Panel

Route:

`/admin`

Behavior:

- If unauthenticated, redirect to `/admin/login`.
- If authenticated, show the admin dashboard.
- Do not expose admin navigation on the public website.
- Protect admin routes in the frontend and, more importantly, protect all admin APIs in the backend.

Admin pages:

```text
/admin/login
/admin
/admin/properties
/admin/properties/new
/admin/properties/:id/edit
/admin/projects
/admin/projects/new
/admin/projects/:id/edit
/admin/settings
```

### 7.1 Admin Login

Fields:

- Email or username
- Password

Requirements:

- Never store plain-text passwords.
- Use secure password hashing.
- Use secure authentication.
- Do not put secrets in frontend code.
- Do not return password hashes in API responses.
- Implement logout.
- Handle invalid credentials safely.
- Add basic rate limiting or a clear future extension point.
- Use environment variables for secrets.

For a first MVP, one administrator account is enough. Design the user model so multiple admin users can be added later.

---

### 7.2 Admin Dashboard

Show simple summary cards:

- Total properties
- Available properties
- Reserved properties
- Sold properties
- Published properties
- Total projects

Add quick actions:

- Add Property
- Manage Properties
- Add Project
- Manage Projects

Do not add charts unless they provide real value.

---

### 7.3 Property Management

Admin table columns:

- Cover image
- Title
- Type
- Location
- Price
- Status
- Published
- Featured
- Created date
- Actions

Actions:

- Add
- Edit
- Delete
- Publish
- Unpublish
- Mark as featured
- Remove from featured
- Mark as available
- Mark as reserved
- Mark as sold

Deletion should require confirmation.

Prefer soft deletion or an `is_deleted` flag if practical. Do not permanently delete records without confirmation.

---

### 7.4 Add/Edit Property Form

Fields:

- Title
- Slug
- Property type
- Location
- Locality/area
- City
- State
- Price
- Price display text
- Area value
- Area unit
- Facing
- Road width
- Description
- Features
- Nearby landmarks
- Latitude
- Longitude
- Cover image
- Additional images
- Status
- Published
- Featured
- Project relation, optional

Property types:

- Plot
- House
- Commercial
- Shop
- Agricultural Land
- Other

Statuses:

- Available
- Reserved
- Sold

Validation:

- Title is required.
- Property type is required.
- Location is required.
- Price must be valid when provided.
- Area must be valid when provided.
- Slugs must be unique.
- Images must have supported formats.
- Do not trust frontend validation alone. Validate again in FastAPI.

---

### 7.5 Project Management

Admin can:

- Add project
- Edit project
- Delete project
- Publish/unpublish project
- Add images
- Add project highlights
- Add available plot sizes
- Add location
- Link properties to a project

Project fields:

- Name
- Slug
- Location
- Description
- Cover image
- Gallery
- Price range
- Road width
- Facilities
- Published
- Featured

---

## 8. Database Design

Use PostgreSQL.

### 8.1 users

Fields:

- id
- name
- email
- password_hash
- role
- is_active
- created_at
- updated_at

Roles:

- admin

Use UUIDs or integer IDs consistently. Prefer UUIDs for public-facing systems if there is no strong reason to use integers.

---

### 8.2 properties

Fields:

- id
- title
- slug
- property_type
- location
- locality
- city
- state
- price
- price_display
- area_value
- area_unit
- facing
- road_width
- description
- features_json or a normalized feature table
- nearby_landmarks
- latitude
- longitude
- status
- is_published
- is_featured
- project_id, nullable
- created_by
- created_at
- updated_at
- deleted_at, nullable

Recommended indexes:

- slug
- property_type
- status
- is_published
- is_featured
- city
- created_at

---

### 8.3 property_images

Fields:

- id
- property_id
- image_url
- public_id or storage_key
- alt_text
- sort_order
- is_cover
- created_at

Rules:

- A property can have multiple images.
- One image should be designated as the cover image.
- Store URLs and metadata, not image binary data in PostgreSQL.
- Do not expose private storage credentials.

---

### 8.4 projects

Fields:

- id
- name
- slug
- location
- description
- price_range
- road_width
- facilities
- latitude
- longitude
- is_published
- is_featured
- created_by
- created_at
- updated_at
- deleted_at

---

### 8.5 project_images

Fields:

- id
- project_id
- image_url
- public_id or storage_key
- alt_text
- sort_order
- is_cover
- created_at

---

### 8.6 Future tables

Do not implement these in the MVP, but keep the architecture extensible for:

- leads
- customers
- site_visits
- follow_ups
- property_documents
- plot_units
- transactions
- audit_logs
- notifications

---

## 9. API Design

Base URL:

`/api`

### Public endpoints

```text
GET    /api/properties
GET    /api/properties/{slug}
GET    /api/projects
GET    /api/projects/{slug}
GET    /api/categories
```

Public listing query parameters:

```text
search
property_type
status
city
min_price
max_price
featured
page
page_size
sort
```

Only published and non-deleted records should be returned publicly.

### Authentication endpoints

```text
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me
```

### Admin property endpoints

```text
GET    /api/admin/properties
POST   /api/admin/properties
GET    /api/admin/properties/{id}
PATCH  /api/admin/properties/{id}
DELETE /api/admin/properties/{id}
POST   /api/admin/properties/{id}/publish
POST   /api/admin/properties/{id}/unpublish
POST   /api/admin/properties/{id}/feature
POST   /api/admin/properties/{id}/unfeature
POST   /api/admin/properties/{id}/status
```

### Admin project endpoints

```text
GET    /api/admin/projects
POST   /api/admin/projects
GET    /api/admin/projects/{id}
PATCH  /api/admin/projects/{id}
DELETE /api/admin/projects/{id}
```

### API rules

- Use Pydantic request and response schemas.
- Never return ORM objects directly without response schemas.
- Return consistent error responses.
- Use correct HTTP status codes.
- Add pagination to listing endpoints.
- Keep route handlers thin.
- Put business logic in services.
- Use dependency injection for database sessions and authentication.
- Add OpenAPI documentation.
- Add tests for successful and failed cases.
- Never allow a public request to create, edit, delete, publish, or mark a property as sold.

---

## 10. Frontend Architecture Rules

Use reusable components:

```text
Header
Footer
HeroSection
PropertyCard
PropertyGrid
PropertyFilters
PropertyGallery
PropertyDetails
StatusBadge
PriceDisplay
ContactButtons
ProjectCard
EmptyState
LoadingState
ErrorState
ProtectedRoute
AdminLayout
```

Use typed API models.

Keep API calls outside page components where practical.

Use TanStack Query for:

- Fetching properties
- Fetching property details
- Fetching projects
- Admin property mutations
- Cache invalidation after mutations

Handle:

- Loading
- Error
- Empty
- Success
- Unauthorized
- Not found

The public website must be responsive at 320px width and above.

---

## 11. Design System

Suggested visual direction:

- White or soft neutral background
- Dark charcoal text
- One restrained brand accent
- Large property photography
- Rounded cards
- Clear spacing
- Strong typography hierarchy
- Accessible contrast
- Subtle hover states
- No excessive shadows or decorative effects

Do not hard-code the entire design into one page. Create reusable layout and design tokens.

Use real-looking mock property data for development, but clearly label placeholder content where necessary.

---

## 12. Environment Variables

Create `.env.example`.

Frontend examples:

```text
VITE_API_BASE_URL=http://localhost:8000/api
VITE_PUBLIC_SITE_URL=http://localhost:5173
```

Backend examples:

```text
DATABASE_URL=postgresql+psycopg://postgres:postgres@localhost:5432/ambey_properties
SECRET_KEY=replace-in-production
ACCESS_TOKEN_EXPIRE_MINUTES=60
CORS_ORIGINS=http://localhost:5173
IMAGE_STORAGE_PROVIDER=cloudinary
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Never commit real secrets.

---

## 13. Local Development

Provide a `docker-compose.yml` for local PostgreSQL.

Expected local services:

- PostgreSQL
- FastAPI backend
- React frontend

The README must explain:

1. Prerequisites
2. How to install dependencies
3. How to start PostgreSQL
4. How to create the database
5. How to run Alembic migrations
6. How to create the first admin user
7. How to start FastAPI
8. How to start React
9. How to run tests
10. How to build for production

---

## 14. Development Roadmap

### Phase 0 — Planning

- Confirm business name, logo, phone, WhatsApp, office address, and brand colors.
- Finalize property fields.
- Finalize public navigation.
- Finalize database schema.
- Write API contract.

### Phase 1 — Frontend UI with Mock Data

Build:

- Home
- Properties listing
- Property details
- Projects listing
- Project details
- About
- Contact
- Admin login UI
- Admin dashboard UI
- Admin property table
- Add/edit property form

Use mock data initially.

### Phase 2 — Backend Foundation

Build:

- FastAPI setup
- PostgreSQL connection
- SQLAlchemy models
- Alembic migrations
- Pydantic schemas
- Health endpoint
- Public property APIs
- Public project APIs

### Phase 3 — Authentication and Admin APIs

Build:

- Admin user model
- Password hashing
- Login
- Logout
- Current-user endpoint
- Protected admin dependencies
- Property CRUD
- Project CRUD
- Publish/unpublish
- Featured status
- Sold/reserved status

### Phase 4 — Integration

- Replace mock data with APIs.
- Add loading and error states.
- Add cache invalidation.
- Connect admin forms to backend.
- Test all public and admin workflows.

### Phase 5 — Image Storage

- Integrate image storage provider.
- Upload multiple images.
- Set cover image.
- Reorder images.
- Delete images.
- Store image metadata.

### Phase 6 — Testing and Deployment

- Run frontend lint/build.
- Run backend tests.
- Run migration checks.
- Configure production environment variables.
- Configure CORS.
- Configure domain and API subdomain.
- Deploy frontend.
- Deploy backend.
- Deploy PostgreSQL.
- Test production login and property workflows.

---

## 15. Future Features

Only after the MVP is stable, consider:

1. Lead enquiry form
2. Lead dashboard
3. WhatsApp message templates
4. Site visit scheduling
5. Customer CRM
6. Follow-up reminders
7. Property comparison
8. Interactive colony layout
9. Plot unit availability
10. Property document management
11. SEO improvements
12. Blog and local property guides
13. Analytics
14. Email notifications
15. Role-based staff accounts

Do not implement future features prematurely.

---

## 16. Non-Functional Requirements

- Secure admin authentication
- Responsive design
- Good page performance
- Accessible buttons and forms
- SEO-friendly public property pages where possible
- Clean API separation
- Database migrations
- Automated tests for critical backend behavior
- No secrets in frontend
- No direct browser connection to PostgreSQL
- No direct public access to private admin APIs
- No hard-coded production URLs
- No unnecessary microservices
- No unnecessary real-time technology in the MVP

SSE is not required in the first version. Add it only when real-time notifications become necessary.

---

## 17. LLM Development Instructions

You are the senior full-stack engineer responsible for implementing this project.

Follow these rules:

1. Read this entire specification before coding.
2. Do not generate the entire project blindly in one response.
3. Work in small, reviewable phases.
4. Before writing code, explain the proposed architecture briefly.
5. Ask only questions that block implementation. If a value is not yet known, use a clearly marked placeholder.
6. Keep the MVP scope small.
7. Use TypeScript strictly on the frontend.
8. Use typed Pydantic schemas on the backend.
9. Use SQLAlchemy 2 style and Alembic migrations.
10. Do not put database credentials or secrets in frontend code.
11. Do not trust frontend authorization. Enforce permissions in FastAPI.
12. Add validation and error handling.
13. Add tests for important backend routes.
14. Keep code modular and readable.
15. Do not add unnecessary libraries.
16. Do not introduce microservices.
17. Do not add leads, CRM, SSE, payments, or notifications until explicitly requested.
18. When changing a file, show the complete file if practical.
19. Keep a short implementation checklist and update it after each phase.
20. Explain commands needed to run and test the code.
21. If an error occurs, diagnose the root cause instead of applying random changes.
22. Never claim that code was tested unless it was actually tested.
23. Use mock data only until the API integration phase.
24. Preserve existing working functionality when adding features.
25. Prefer simple, production-safe solutions over clever abstractions.

---

## 18. First Task for the LLM

Start with Phase 0.

Do not write the full application yet.

First produce:

1. A concise architecture proposal.
2. The final MVP page list.
3. The final property and project data model.
4. The proposed database schema.
5. The API contract.
6. The frontend folder structure.
7. The backend folder structure.
8. A phased implementation checklist.
9. Any genuinely blocking questions.

After that, wait for approval before generating the project files.

The first implementation should create the frontend project with React, TypeScript, Vite, Ant Design, Tailwind CSS, React Router, and mock property data.

The final goal is a clean, working, deployable MVP for Ambey Properties.
