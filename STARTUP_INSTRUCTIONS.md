# BugTracker Startup Guide

## To Start the Frontend (React):

Option 1 - Using the batch file:
```
cd BugTracker-main\client
.\start.bat
```

Option 2 - Using PowerShell:
```
cd BugTracker-main\client
$env:NODE_OPTIONS='--openssl-legacy-provider'
npm start
```

The app will be available at: **http://localhost:3000**

## To Start the Backend (Spring Boot):

In a new terminal:
```
cd BugTracker-main\server
mvn spring-boot:run
```

The backend will be available at: **http://localhost:9090**

## Notes:
- The Node.js version v22 requires the `--openssl-legacy-provider` flag due to OpenSSL 3.0 compatibility
- Make sure both frontend and backend are running for full functionality
- The app uses Auth0 for authentication with **Role-Based Access Control (RBAC)**

## Role-Based Access Control Setup

**See the detailed guide: [AUTH0_STEP_BY_STEP.md](./BugTracker-main/AUTH0_STEP_BY_STEP.md)** (with screenshots & detailed steps)

Or the complete reference: [AUTH0_SETUP.md](./BugTracker-main/AUTH0_SETUP.md)

### Quick Steps (15 minutes):

1. **Create roles in Auth0** (User Management → Roles)
   - Create: `admin`, `reporter`, `developer`, `manager`, `viewer`

2. **Assign roles to users** (User Management → Users → Roles)
   - Click a user and assign their role(s)

3. **Add roles to ID token** (Auth Pipeline → Rules)
   - Create rule: `Add roles to ID token`
   - See [AUTH0_SETUP.md](./BugTracker-main/AUTH0_SETUP.md) for code

4. **Test** - Clear cookies, login, verify role badge appears

### After Setup:
- Users see their role badge in top right
- Dashboard shows role-specific content
- "All Issues" only for admin users
- Different access based on role

For complete instructions, see [AUTH0_SETUP.md](./BugTracker-main/AUTH0_SETUP.md)
