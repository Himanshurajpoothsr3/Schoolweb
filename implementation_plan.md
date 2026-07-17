# Implementation Plan - Modern School CMS Template Upgrade

This plan details the upgrade and transition of the existing project from a static "SNS College" website into a fully generic, modern, and production-ready **School CMS Template**. 

---

## User Review Required

> [!IMPORTANT]
> - **MongoDB Collections Dropped/Migrated**: The database will be seeded with a generic school ("Pinecrest Academy" or "Oakridge World School") instead of the hardcoded "SNS College". All existing SNS-related database entries will be cleaned up.
> - **Settings Collection in Database**: We will introduce a `Settings` MongoDB collection that stores the school name, phone number, email, address, logos, map, and social media handles. The React frontend will fetch this on start, allowing the entire website to adapt instantly to any school.
> - **No Tailwind CSS**: Following the styling instructions, we will build a rich, premium, custom Vanilla CSS design system (embedded in `index.css` and CSS variables) supporting dark/light mode, custom glassmorphic cards, smooth page transition animations, skeleton loaders, and modern responsive grids.

---

## Open Questions

> [!NOTE]
> - **Nodemailer SMTP Credentials**: For the Enquiry system to send real emails to the admin and parent, the administrator will need to configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `EMAIL_TO` in the backend environment variables. In the code, we will fall back to secure logging and success simulation if these are missing, so the demo works out of the box.

---

## Proposed Changes

### Database Schemas (Models)

#### [NEW] [Settings.js](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/server/models/Settings.js)
Stores all configurable CMS values. Changing these via the admin panel updates the entire site:
- `schoolName`, `shortName`, `logoUrl`, `logoCloudinaryId`, `faviconUrl`
- `address`, `phone`, `email`, `emergencyNumber`, `mapsUrl`, `workingHours`
- `principalName`, `principalMessage`, `principalPhotoUrl`, `principalPhotoCloudinaryId`
- `aboutUs`, `history`, `vision`, `mission`
- `facebookUrl`, `twitterUrl`, `instagramUrl`, `youtubeUrl`
- `themePrimaryColor`, `themeSecondaryColor` (for custom color styling)
- `admissionsOpen` (Boolean)

#### [NEW] [Teacher.js](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/server/models/Teacher.js)
Stores teacher profiles:
- `name`, `designation`, `subject`, `experience`, `qualification`, `description`
- `photoUrl`, `photoCloudinaryId`, `displayOrder`

#### [NEW] [Enquiry.js](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/server/models/Enquiry.js)
Stores student/parent enquiries:
- `studentName`, `parentName`, `phone`, `email`, `targetClass`, `message`
- `status` (enum: `['New', 'Contacted', 'Closed']`, default `New`)
- `notes` (Admin-only follow-up notes)

#### [MODIFY] [Announcement.js](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/server/models/Announcement.js)
Extend schema to add:
- `published` (Boolean, default `true`)
- `scheduledAt` (Date)
- `hide` (Boolean, default `false`)

#### [NEW] [Scalability Schemas](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/server/models/FutureSchemas.js)
Add stub/placeholder files for future extensions (`Student.js`, `Attendance.js`, `Fee.js`, `Result.js`, `LibraryBook.js`, `TransportRoute.js`) to guarantee architecture scalability.

---

### Backend Components

#### [NEW] [settingsController.js](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/server/controllers/settingsController.js) & [settingsRoutes.js](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/server/routes/settingsRoutes.js)
- `GET /api/settings` (Public): Retrieve current school settings.
- `PUT /api/settings` (Private/Admin): Edit details and upload logos.

#### [NEW] [teacherController.js](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/server/controllers/teacherController.js) & [teacherRoutes.js](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/server/routes/teacherRoutes.js)
- CRUD operations for teachers, including Cloudinary upload for the profile image.

#### [NEW] [enquiryController.js](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/server/controllers/enquiryController.js) & [enquiryRoutes.js](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/server/routes/enquiryRoutes.js)
- Create new enquiry from contact page.
- Get all enquiries (filtered by status) for admin panel.
- Update enquiry status (`Contacted`, `Closed`) and admin notes.

#### [NEW] [email.js](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/server/utils/email.js)
- Core helper to handle emailing admins when a new enquiry arrives, using HTML templates.

#### [MODIFY] [server.js](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/server/server.js)
- Register settings, teacher, and enquiry routes.
- Integrate MongoDB query sanitizer, express-rate-limit, mongoSanitize, and helmet extensions.
- Seed default generic settings on DB connection if missing.

---

### Frontend Components (React & Vite Transition)

We will initialize a Vite project directly inside `client/` and rewrite the code into reusable React components:

#### [NEW] [vite.config.js](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/client/vite.config.js)
Vite configuration with local proxy pointing to backend server on port 5000.

#### [NEW] [index.css](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/client/src/index.css)
Unified vanilla design system with global variables, light/dark themes, glassmorphism templates, keyframes, scroll animations, card shaders, and typography configuration (Google Fonts Inter/Playfair).

#### [NEW] [Context System](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/client/src/context/)
- `SettingsContext.jsx`: Dynamically manages current school details, colors, and features.
- `AuthContext.jsx`: Handles admin authentication status, token refresh, and login actions.

#### [NEW] [Common UI Components](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/client/src/components/)
- `Navbar.jsx`: Mega menu responsive navigation with backdrop blur and theme control.
- `Footer.jsx`: Rich bottom links, emergency contacts, opening times, and Google Map.
- `SEO.jsx`: Component setting meta tags, description, open graph tags, and JSON-LD structured data.
- `Loader.jsx` / `Skeleton.jsx`: Sleek loader animation during initial data fetch.

#### [NEW] [Pages](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/client/src/pages/)
- `Home.jsx`: Interactive landing page with statistics, teachers preview, gallery slide, announcements slide, testimonials, and FAQs.
- `AboutPage.jsx`: Details school values, history, Vision, Mission, and key milestones.
- `GalleryPage.jsx`: Full gallery view with category filtering, image optimization, and full-screen lightbox.
- `ContactPage.jsx`: Dynamic inquiry form, office location, Map, and contact numbers.
- `AdminLogin.jsx`: Premium glassmorphism login screen.
- `AdminDashboard.jsx`: Sidebar layout with tabs for:
  - Dashboard Overview (Stats, charts, quick links)
  - Announcements Manager (CRUD with Pin & Priority controls)
  - Gallery Manager (Multiple upload with captions)
  - Teachers Manager (CRUD with profile picture crop/upload)
  - Enquiries Dashboard (Enquiries grid, update status, add resolution notes)
  - Settings (Instant customization of school name, contacts, logos, principal notes, etc.)

---

## Verification Plan

### Automated & Manual Verification
1. **Local Dev Run**: Execute `npm run dev` on both client and server to verify hot-reloads and API integration.
2. **CORS / Security check**: Ensure headers are set correctly by calling requests from external tabs.
3. **Database Seeding**: Delete MongoDB records, start the backend, and verify that default generic settings, announcements, and admin are seeded cleanly.
4. **Cloudinary test**: Upload multiple image assets in the Gallery tab and profile images in the Teachers tab to verify Cloudinary integration and responsiveness.
5. **Form Validation**: Test the Contact/Enquiry form with valid/invalid parameters. Confirm database storage and simulated/real email notifications.
6. **Admin operations**: Perform full CRUD on Announcements, Teachers, and settings updates to ensure correct JWT validation.
7. **Responsiveness audit**: Test styling on Mobile, Tablet, and Desktop using Chrome Device Emulator. Verify smooth animations and correct layout behavior.
8. **SEO & PWA Check**: Verify the presence of sitemap, manifest, robot directives, and meta tags.
