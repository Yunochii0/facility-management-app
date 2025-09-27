# Firebase Security Rules Documentation

This document explains the Firebase Firestore security rules implemented for the Facility Management Web Application.

## Overview

The application uses two sets of Firebase rules:
- **Production Rules** (`firestore.rules`) - Comprehensive security with strict validation
- **Development Rules** (`firestore-dev.rules`) - Relaxed rules for testing and development

## Production Rules Features

### Security Features

1. **Authentication Required**: All operations require user authentication
2. **Role-Based Access Control**: Different permissions for students and admins
3. **Data Validation**: Strict validation of all data fields
4. **Field-Level Security**: Users can only modify specific fields
5. **Timestamp Validation**: Ensures proper timestamp handling
6. **Input Sanitization**: Prevents malicious data injection

### Collections and Rules

#### Users Collection (`/users/{userId}`)

**Permissions:**
- **Read**: Users can read their own data, admins can read all user data
- **Create**: Users can create their own profile during signup with validation
- **Update**: Users can update displayName and department, admins can also update role
- **Delete**: Only admins can delete user accounts

**Validation:**
- Required fields: uid, email, displayName, role
- Email format validation
- Role must be 'student' or 'admin'
- Display name length: 1-100 characters

#### Requests Collection (`/requests/{requestId}`)

**Permissions:**
- **Create**: Authenticated users can create requests with their own userId
- **Read**: Users can read their own requests, admins can read all requests
- **Update**: Users can only update description, admins can update status, priority, assignedTo, adminNotes
- **Delete**: Only admins can delete requests

**Validation:**
- Required fields: userId, fullName, department, room, issueCategory, description, status, priority, createdAt, updatedAt
- Issue categories: plumbing, electrical, hvac, furniture, cleaning, security, other
- Status values: pending, in_progress, completed, cancelled
- Priority levels: low, normal, high, urgent
- Field length limits enforced
- New requests must have status 'pending'
- Timestamps must match request time

#### Notifications Collection (`/notifications/{notificationId}`)

**Permissions:**
- **Read**: Users can read their own notifications, admins can read all
- **Create**: Only admins can create notifications
- **Update**: Users can mark as read, admins can update any field
- **Delete**: Users can delete their own notifications, admins can delete any

**Validation:**
- Required fields: title, body, type, userId
- Notification types: status_change, new_request, assignment
- Title length: 1-100 characters
- Body length: 1-500 characters

#### Admin Settings Collection (`/adminSettings/{settingId}`)

**Permissions:**
- **All Operations**: Only admins can read/write admin settings

#### Reports Collection (`/reports/{reportId}`)

**Permissions:**
- **Read/Create/Delete**: Only admins
- **Update**: Not allowed (reports are immutable)

### Helper Functions

The rules include several helper functions for code reusability and maintainability:

- `isAuthenticated()`: Checks if user is logged in
- `isOwner(userId)`: Checks if user owns the resource
- `isAdmin()`: Checks if user has admin role
- `isValidUserData()`: Validates user document structure
- `isValidRequestData()`: Validates request document structure
- `isValidNotificationData()`: Validates notification document structure

## Development Rules

The development rules (`firestore-dev.rules`) provide a more permissive environment for testing:

- All authenticated users can read/write to all collections
- No field-level validation (for testing edge cases)
- Same helper functions for consistency
- Still requires authentication for security

## Deployment Instructions

### Deploy Production Rules

```bash
# Deploy to production
firebase deploy --only firestore:rules
```

### Deploy Development Rules

```bash
# Deploy development rules (temporarily)
cp firestore-dev.rules firestore.rules
firebase deploy --only firestore:rules

# Restore production rules
git checkout firestore.rules
firebase deploy --only firestore:rules
```

### Testing Rules

You can test the rules using the Firebase Emulator:

```bash
# Start the emulator
firebase emulators:start --only firestore

# Run tests
firebase emulators:exec --only firestore "npm test"
```

## Security Considerations

### What These Rules Protect Against

1. **Unauthorized Access**: Users cannot access other users' data
2. **Data Tampering**: Users cannot modify critical fields they shouldn't
3. **Role Escalation**: Users cannot change their own roles
4. **Data Injection**: Malicious data is rejected through validation
5. **Timestamp Manipulation**: Timestamps are validated against server time
6. **Field Length Attacks**: Prevents excessively long input that could cause issues

### Best Practices Implemented

1. **Principle of Least Privilege**: Users only get minimum required permissions
2. **Defense in Depth**: Multiple layers of validation
3. **Input Validation**: All data is validated before storage
4. **Audit Trail**: Timestamps track when data was created/modified
5. **Role Separation**: Clear distinction between user and admin capabilities

## Monitoring and Maintenance

### Regular Tasks

1. **Review Access Logs**: Monitor for unauthorized access attempts
2. **Update Rules**: Keep rules updated with application changes
3. **Test Security**: Regularly test rules for vulnerabilities
4. **Backup Rules**: Keep versioned copies of rule files

### Warning Signs

Watch for these patterns in your Firebase console:
- Repeated authentication failures
- Unusual data access patterns
- Failed rule evaluations
- Unexpected data modifications

## Troubleshooting

### Common Issues

1. **Permission Denied**: Check if user is authenticated and has proper role
2. **Validation Errors**: Verify data matches expected format
3. **Timestamp Issues**: Ensure client and server times are synchronized
4. **Role Access**: Confirm user has correct role in users collection

### Debug Mode

Enable debug logging in Firebase console to see rule evaluation details.

## Future Enhancements

Consider these improvements for future versions:

1. **Rate Limiting**: Add rules to prevent spam requests
2. **Geolocation Validation**: Validate user location for certain operations
3. **Time-based Access**: Restrict certain operations to business hours
4. **Audit Logging**: Enhanced logging for security events
5. **Multi-tenant Support**: Rules for multiple organizations

## Support

For questions about these rules or security concerns, contact the development team or refer to the [Firebase Security Rules documentation](https://firebase.google.com/docs/firestore/security/get-started).
