# SAI UNIVERSITY — SCHOOL OF COMPUTING AND DATA SCIENCE
## B.Tech Computer Science · Academic Year 2026–2027
### Web Technology and Internet Programming — Individual Project

**Project:** Campus Lost and Found Portal (Campus Loop)  
**Student name / ID:** [Enter your details]  
**Faculty / section:** [Enter details]  
**Submission date:** [Enter date]

> This is a content draft, not a claim that implementation, testing, deployment, or screenshots have been completed. Transfer it to the prescribed Sai University template and replace bracketed prompts. The prescribed template was not supplied with the brief.

## Abstract

Campus Loop is a responsive web application concept for reporting lost and found belongings on campus. It uses a JavaScript browser client, a Node.js/Express REST API, and MongoDB persistence. Students can create accounts, browse and filter listings, submit ownership claims, and review their own activity. Listing owners can approve or reject claims. Administrator routes provide basic statistics and management data. The additional feature implemented in the source is sorting listings by report date.

## 1. Objectives

- Provide one searchable board for lost and found reports.
- Support registration, authenticated listing creation, and claim review.
- Persist users, listings, claims, and sessions in MongoDB.
- Demonstrate semantic HTML, responsive CSS, DOM events, async Fetch calls, REST routes, validation, and authorization.
- Add date sorting as the project’s additional feature.

## 2. Requirements and scope

The implementation covers account registration/login/logout, listing CRUD, image upload, keyword/category/location/type filters, date ordering, claim submission and decisions, user dashboard, and admin statistics/routes. A deployment URL, instructor approval of the database/hosting, and actual test evidence must be supplied by the student after completing those steps.

## 3. System design

The browser serves `public/index.html`, `styles.css`, and `app.js`. The client calls JSON endpoints using Fetch and sends same-origin session cookies. Express applies security headers, JSON parsing, session middleware, rate limiting on authentication, upload limits, and route-level authorization. Mongoose stores data in MongoDB. Mongo-backed sessions persist login state across restarts.

**Architecture diagram:** [Insert a diagram showing Browser → Express REST API → MongoDB, plus image storage.]  
**Use-case diagram:** [Insert student and administrator use cases.]

## 4. Database design

- **User:** name, unique email, bcrypt password hash, role, timestamps.
- **Item:** name, category, description, location, date, lost/found type, optional image path, open/claimed/returned status, owner reference, timestamps.
- **Claim:** item reference, claimant reference, message, pending/approved/rejected status, timestamps.
- **Session:** managed by connect-mongo for persistent login sessions.

Passwords are hashed with bcrypt. Authorization checks listing ownership or administrator role before editing/deleting a listing and checks ownership before claim decisions.

## 5. Implementation

The frontend renders listing results dynamically and supports search/filter controls, forms, dashboard views, and responsive layouts. The backend provides REST endpoints under `/api`. Validation rejects incomplete account/listing/claim fields and invalid claim statuses. Image uploads are limited to JPEG, PNG, and WebP, with a 3 MB size cap. The additional feature lets users order results newest-first or oldest-first by reported date.

**Screenshots:** [Insert home/search, report form, dashboard, claim review, admin API/dashboard evidence.]  
**Repository URL:** [Insert your GitHub repository.]  
**Deployed URL:** [Insert your working HTTPS deployment.]

## 6. Testing

The included Postman collection is at `postman/Campus-Lost-Found.postman_collection.json`. It contains cases for account registration, login success/failure, listing retrieval/search/create/update, invalid input, claim submission, dashboard access, unauthorized listing creation, and administrator statistics.

| # | Test | Expected result | Actual result / evidence |
|---|---|---|---|
| 1 | Register valid account | 201, user session | [Run and record] |
| 2 | Register invalid email/password | 400 validation error | [Run and record] |
| 3 | Login valid account | 200, authenticated user | [Run and record] |
| 4 | Login invalid credentials | 401 | [Run and record] |
| 5 | Retrieve/filter listings | 200, matching records | [Run and record] |
| 6 | Create listing while logged out | 401 | [Run and record] |
| 7 | Create/update listing as owner | 201/200 | [Run and record] |
| 8 | Submit claim | 201; pending claim stored | [Run and record] |
| 9 | Review claim as non-owner | 403 | [Run and record] |
| 10 | Review claim as listing owner | 200; status updated | [Run and record] |

**Postman execution date/environment:** [Fill in]  
**Postman screenshots or exported run:** [Attach actual results; do not treat this draft as executed evidence.]

## 7. Security and limitations

The application uses bcrypt password hashing, HTTP-only same-site session cookies, MongoDB session storage, authentication rate limiting, Helmet headers, ownership checks, input constraints, and upload type/size checks. For production, set a strong `SESSION_SECRET`, use HTTPS, review CSRF protections and deployment proxy settings, validate all fields against business rules, and use persistent managed image storage where host disks are ephemeral. The sample admin credentials in `.env.example` are placeholders and must be changed. There is no password reset or notification workflow in this version.

## 8. Deployment and results

**Hosting platform:** [Instructor-approved host]  
**Database host:** [Instructor-approved MongoDB deployment]  
**Environment and deployment date:** [Fill in]  
**Observed result:** [Describe only features verified on the deployed app.]  
**Public application URL:** [Fill in]

## 9. Conclusion and future work

Campus Loop models a practical campus recovery workflow with persistent listings and claim decisions. Future work could include email notifications, verified campus locations, audit history, stronger upload scanning, and a richer administrator interface.

## References

- Node.js documentation: https://nodejs.org/docs/latest/api/
- Express documentation: https://expressjs.com/
- MongoDB documentation: https://www.mongodb.com/docs/
- Mongoose documentation: https://mongoosejs.com/docs/
- MDN Web Docs: https://developer.mozilla.org/

## AI-use disclosure

[Disclose AI assistance accurately according to Sai University policy. Describe which work was AI-assisted, what you changed, and how you verified and understood it. Do not submit this text unchanged if it does not match your actual process.]
