# PROJECT REPORT
# ROOM MATCH: A SMART ROOMMATE AND PG FINDER SYSTEM

## ABSTRACT
Finding suitable accommodation and compatible roommates is a significant challenge for students and working professionals migrating to new cities. Traditional methods, such as utilizing local brokers or unverified social media groups, often lead to mismatched expectations, hidden costs, and safety concerns. "RoomMatch" is a comprehensive web-based application designed to bridge this gap. Developed utilizing the MERN stack (MongoDB, Express.js, React.js, Node.js), RoomMatch provides a secure, intuitive, and highly functional platform for two primary user groups: Room Seekers and Property Owners. 

The system introduces a unique Compatibility Match Algorithm that calculates a percentage score between potential roommates based on lifestyle preferences, budget constraints, dietary habits, and sleep schedules. Furthermore, property owners can seamlessly list their PGs or vacant rooms, providing verified details, high-quality images, and specific tenant preferences. With integrated real-time communication via WebSockets, responsive glassmorphism UI design, and robust JWT-based authentication, RoomMatch streamlines the entire accommodation hunting process, making it safer, faster, and highly personalized.

---

## CHAPTER 1: INTRODUCTION

### 1.1 Overview
The rapid urbanization and concentration of educational and corporate hubs in major Indian cities have led to a massive influx of migrants. A critical necessity for this demographic is finding safe, affordable, and comfortable accommodation. The "RoomMatch" system is an innovative web application aimed at organizing the fragmented student accommodation and co-living sector. By acting as a direct bridge between property owners and accommodation seekers, it eliminates the need for middlemen, thereby reducing brokerage fees and ensuring transparency.

### 1.2 Problem Statement
The current ecosystem for finding PGs and roommates suffers from several critical flaws:
1. **Lack of Compatibility:** Most platforms focus solely on the property, ignoring the human element. Incompatible roommates often lead to conflicts over food habits, cleanliness, and lifestyle choices.
2. **Broker Monopoly:** Middlemen often charge exorbitant fees (often equivalent to a month's rent) for providing substandard housing options.
3. **Unverified Listings:** Social media platforms are rife with scam listings, fake photographs, and misleading amenity details.
4. **Communication Barriers:** Users have to resort to sharing personal phone numbers early in the search phase, leading to privacy concerns and spam.

### 1.3 Objectives
The primary objectives of the RoomMatch project are to:
1. Develop a robust, scalable, and user-friendly MERN stack application.
2. Implement a specialized matching algorithm that pairs users based on personalized lifestyle metrics (Food, Sleep Schedule, Smoking habits, Budget).
3. Provide a secure platform for property owners to list, manage, and verify their accommodations.
4. Integrate a real-time messaging system allowing secure, internal communication without compromising user privacy.
5. Create a visually appealing, responsive User Interface using modern design principles like glassmorphism.

### 1.4 Scope of the Project
The scope of RoomMatch includes user registration and authentication, profile management, a dynamic property listing module, an intelligent search and filtering mechanism across major Indian cities, and a real-time chat interface. The system is designed to handle multiple concurrent users and is fully responsive, ensuring accessibility across mobile, tablet, and desktop devices. Future scopes include integrating map APIs for geolocation and secure payment gateways for token advances.

---

## CHAPTER 2: LITERATURE REVIEW

### 2.1 Existing Systems vs Proposed System
Current market leaders primarily function as classified ad platforms (e.g., MagicBricks, NoBroker). While they excel at property sales and entire apartment rentals, they lack specialized features for students looking for single beds, shared PGs, or compatible flatmates. 

The Proposed System (RoomMatch) differentiates itself by introducing the "Human-First" approach. Instead of merely displaying properties, RoomMatch evaluates the user's lifestyle profile against the property owner's or existing tenant's profile, generating a "Compatibility Match Score."

### 2.2 Technologies Evaluated
During the initial phases of the project, several technology stacks were evaluated:
- **LAMP Stack (Linux, Apache, MySQL, PHP):** Traditional but lacks the real-time capabilities and component-based UI approach required for modern web apps.
- **Django/Python:** Excellent for rapid development, but handling massive amounts of concurrent WebSocket connections is computationally heavy compared to Node.js.
- **MERN Stack (Selected):** Chosen for its unified language requirement (JavaScript/TypeScript across client and server), massive open-source ecosystem, the non-blocking I/O model of Node.js (perfect for real-time chat), and the flexibility of MongoDB for storing unstructured user preference data.

---

## CHAPTER 3: SYSTEM ANALYSIS

### 3.1 Feasibility Study
Before commencing development, a feasibility study was conducted to ensure project viability.
- **Technical Feasibility:** The project utilizes open-source technologies (React, Node.js, MongoDB) that are heavily documented and supported. The hardware requirements for hosting are minimal, requiring basic cloud servers (e.g., Render, Vercel). Thus, it is technically highly feasible.
- **Economic Feasibility:** As the tools and frameworks utilized are open-source and free, the initial development cost is zero. Deployment utilizes free-tier cloud resources, making the project highly economically viable.
- **Operational Feasibility:** The intuitive, modern UI ensures a negligible learning curve for end-users. Property owners can easily manage listings via a straightforward dashboard, ensuring high operational success.

### 3.2 Software & Hardware Requirements
**Hardware Requirements:**
- Processor: Intel Core i3 or higher (for development)
- RAM: Minimum 4GB (8GB recommended)
- Storage: Minimum 10GB free space

**Software Requirements:**
- Operating System: Windows 10/11, macOS, or Linux
- Environment: Node.js (v18+)
- Database: MongoDB (Local or Atlas Cloud)
- Code Editor: Visual Studio Code
- Web Browser: Google Chrome, Mozilla Firefox

### 3.3 Functional Requirements
1. **Authentication:** Users must be able to securely register and log in as either a 'Seeker' or an 'Owner'.
2. **Profile Management:** Users must be able to input lifestyle data (budget, food habits, sleep habits).
3. **Listing Management:** Owners must be able to create, view, and delete property listings with detailed attributes.
4. **Search & Filter:** Seekers must be able to filter listings by City, Max Rent, Property Type, and Gender Preference.
5. **Real-time Chat:** Users must be able to securely message property owners within the application.

---

## CHAPTER 4: SYSTEM DESIGN

System design is the process of defining the architecture, components, modules, interfaces, and data for a system to satisfy specified requirements.

### 4.1 System Architecture
RoomMatch follows a modern Client-Server Architecture utilizing RESTful APIs.

```mermaid
graph TD
    Client[Client Browser / React.js]
    API[REST API / Express.js Server]
    DB[(MongoDB Database)]
    Socket[Socket.io Server]

    Client <-->|HTTP GET/POST/PUT/DELETE| API
    Client <-->|WebSocket Connection| Socket
    API <-->|Mongoose Queries| DB
    Socket <-->|Save Messages| DB
```

*(Instruction: You can copy the code above into a Mermaid visualizer online to get an image, or simply draw a diagram showing a Client sending HTTP requests to an Express Server, which connects to a MongoDB database, and a parallel two-way arrow for WebSockets.)*

### 4.2 Data Flow Diagram (DFD)

**Level 0 DFD (Context Diagram):**
```mermaid
graph LR
    Seeker((Room Seeker)) -->|Search Queries, Lifestyle Data| System[RoomMatch System]
    System -->|Matched Listings, Compatibility Scores| Seeker
    Owner((Property Owner)) -->|Property Details, Preferences| System
    System -->|Enquiries, Chat Messages| Owner
```

**Level 1 DFD:**
```mermaid
graph TD
    User((User)) -->|Credentials| Auth[Authentication Module]
    Auth -->|Valid Token| DB[(User Database)]
    User -->|Filters| Search[Search & Filter Module]
    Search -->|Query| DB2[(Listing Database)]
    DB2 -->|Results| Search
    User -->|Messages| Chat[Real-time Chat Module]
```

### 4.3 Database Design (Entity-Relationship)

The system relies on a NoSQL database (MongoDB). The logical schema revolves around two core entities: Users and Listings.

**User Collection Schema:**
- `_id`: ObjectId (Primary Key)
- `name`: String
- `email`: String (Unique)
- `password`: String (Hashed via bcrypt)
- `role`: String (Enum: 'user', 'owner', 'admin')
- `budget`: Number
- `location`: String
- `lifestyle`: Object (food, sleep, smoke)

**Listing Collection Schema:**
- `_id`: ObjectId (Primary Key)
- `owner`: ObjectId (Foreign Key -> User Collection)
- `title`: String
- `description`: String
- `rent`: Number
- `location`: String
- `type`: String (Enum: 'Room', 'PG')
- `genderPreference`: String
- `amenities`: Array of Strings
- `images`: Array of Strings

```mermaid
erDiagram
    USER ||--o{ LISTING : "Creates / Owns"
    USER {
        string _id PK
        string name
        string email
        string role
        object lifestyle
    }
    LISTING {
        string _id PK
        string owner FK
        string title
        number rent
        string location
    }
```

### 4.4 The Compatibility Algorithm Logic
The matching algorithm operates on the frontend to calculate dynamic scores without overloading the server.
1. **Initialization:** Start with a base score of `0`.
2. **Budget Check:** If the Seeker's budget is within ₹5,000 of the Owner's budget/rent, add `30%`.
3. **Food Habits:** If food preferences match exactly, OR if either party has selected 'Any', add `30%`.
4. **Sleep Schedule:** If sleep schedules align, OR if 'Any', add `20%`.
5. **Smoking Preference:** If smoking habits align, OR if 'Any', add `20%`.
6. **Output:** A total percentage out of 100% is dynamically rendered as a progress bar on the Listing Details page.

---

## CHAPTER 5: IMPLEMENTATION

### 5.1 Frontend Implementation
The frontend is built as a Single Page Application (SPA) using **React.js** powered by the **Vite** bundler for blazing-fast Hot Module Replacement during development. 

- **Styling:** CSS Framework **Tailwind CSS** was heavily utilized. A custom premium aesthetic featuring "Glassmorphism" was implemented, using utility classes like `backdrop-blur` and semi-transparent RGBA backgrounds to simulate frosted glass.
- **Animations:** The `framer-motion` library was integrated to provide smooth page transitions, stagger animations for listing cards, and subtle hover lift effects, resulting in a highly professional User Experience.
- **State Management:** React Context API was implemented (`AuthContext`) to manage global user state, authentication tokens, and protected routing.

### 5.2 Backend Implementation
The backend acts as a robust RESTful API built on **Node.js** using the **Express.js** framework.
- **Architecture:** The codebase strictly follows the MVC (Model-View-Controller) architectural pattern. Routes define the endpoints, Controllers handle the business logic, and Models define the Mongoose schemas.
- **Security:** JSON Web Tokens (JWT) are generated upon successful login. A custom `protect` middleware intercepts incoming API requests, extracts the Bearer token from headers, verifies it using the `JWT_SECRET`, and attaches the decoded user object to the request. Password hashing is handled by `bcrypt.js` using pre-save hooks in Mongoose.
- **Role-Based Access Control (RBAC):** Specific API endpoints (like `POST /api/listings`) are shielded by logic that checks if the incoming user's role is specifically set to 'owner' or 'admin'.

### 5.3 Real-Time WebSockets
To facilitate instant communication between Seekers and Owners, **Socket.io** was implemented.
- When a user enters the Chat page, the client establishes a persistent WebSocket connection with the Node server.
- The server dynamically generates unique "Chat Rooms" by concatenating and sorting the User IDs of the two chatting parties, ensuring that messages emitted in that room are entirely private and isolated from the rest of the application.

---

## CHAPTER 6: SYSTEM TESTING

Software testing is crucial to ensure the system is free of bugs and operates exactly as specified in the requirements document.

### 6.1 Unit Testing
Individual modules were tested in isolation.
- **Authentication Validation:** Verified that entering an email that already exists in the database triggers a `400 Bad Request` with the correct error message.
- **Algorithm Verification:** Manually passed mock user objects into the `calculateMatch` function to ensure it returned exactly 100% when all parameters matched, and calculated partial scores correctly when only some matched.

### 6.2 Integration Testing
Ensured that various modules interact seamlessly.
- **API to DB Integration:** Verified that submitting the "Create Listing" form on the React frontend successfully triggered the Axios POST request, bypassed the JWT middleware, executed the Mongoose `create` method, and saved the document in MongoDB Atlas.

### 6.3 Validation Testing
User Interface validation to ensure robust data entry.
- Ensured that HTML5 `required` attributes were present on critical form fields.
- Verified that the system gracefully handles scenarios where a listing image URL is broken or missing by providing a standardized "No Image Available" fallback component.

---

## CHAPTER 7: RESULTS & SCREENSHOTS

*(Instruction: In your MS Word document, insert your actual screenshots below the respective headings)*

### 7.1 Landing Page
*(Insert Screenshot of the premium Animated Landing Page with Glassmorphism cards here)*
**Description:** The homepage features a dynamic, animated gradient mesh background with a clean navigation bar. It clearly presents the core features: Compatibility Matching, Verified PGs, and Smart Search.

### 7.2 Registration & Role Selection
*(Insert Screenshot of the Registration form showing the Dropdown)*
**Description:** Users can register their accounts and must explicitly select their role as either a 'Student / Room Seeker' or a 'Property Owner / PG Manager'.

### 7.3 Smart Explore Dashboard
*(Insert Screenshot of the Explore page with filters on the left and listing cards on the right)*
**Description:** The Explore page allows users to view all available listings. A frosted-glass sticky sidebar on the left provides instantaneous filtering by City, Property Type, Gender Preference, and Maximum Rent.

### 7.4 Listing Details & Compatibility Score
*(Insert Screenshot of a specific Listing Detail page showing the circular percentage match)*
**Description:** This page displays high-resolution, edge-to-edge property images, detailed descriptions, and amenities. Most notably, it calculates and displays the algorithmic Compatibility Score based on the current user's profile versus the owner's profile.

### 7.5 Real-Time Chat Interface
*(Insert Screenshot of the Chat window)*
**Description:** The internal messaging system built with WebSockets allowing instantaneous, secure communication without sharing personal phone numbers.

---

## CHAPTER 8: CONCLUSION & FUTURE SCOPE

### 8.1 Conclusion
The "RoomMatch" system successfully fulfills its primary objective of simplifying and organizing the student accommodation search process. By utilizing the modern MERN stack, the application achieved high performance, scalability, and an exceptionally smooth User Experience. The implementation of the Compatibility Algorithm directly addresses the human element of co-living, drastically reducing the chances of roommate conflicts. Furthermore, the role-based architecture securely separates seekers from owners, ensuring a clean ecosystem free of broker monopolies.

### 8.2 Future Enhancements
While the current system is highly functional, several enhancements can be integrated in future iterations:
1. **Google Maps Integration:** Embedding interactive maps to show the exact geographical location of the property relative to nearby colleges or transit hubs.
2. **Secure Payment Gateway:** Integrating Razorpay or Stripe to allow users to securely pay a token advance to lock in a room directly through the platform.
3. **AI-Based Recommendations:** Utilizing Machine Learning models to analyze a user's search patterns and automatically recommend highly compatible listings on their dashboard.
4. **KYC Verification:** Implementing an identity verification system (e.g., Aadhaar API) for owners to ensure 100% fraud-proof listings.

---

## BIBLIOGRAPHY

1. **MongoDB Documentation:** Official NoSQL architecture and Mongoose ODM references. (https://docs.mongodb.com/)
2. **Express.js Framework:** Web application framework routing and middleware documentation. (https://expressjs.com/)
3. **React.js Documentation:** Component lifecycle, Hooks, and Context API. (https://react.dev/)
4. **Tailwind CSS:** Utility-first CSS framework for rapid UI development. (https://tailwindcss.com/)
5. **Socket.io:** Real-time bi-directional communication documentation. (https://socket.io/docs/)
6. **Framer Motion:** React animation library references. (https://www.framer.com/motion/)
