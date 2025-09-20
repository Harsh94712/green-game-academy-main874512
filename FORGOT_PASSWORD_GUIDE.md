# 🔐 Forgot Password Authentication Guide

## Overview

The Greenverse platform includes a comprehensive, production-ready forgot password authentication system that works in both **online** (with backend) and **offline** (local storage) modes.

## ✅ Features

### Security Features
- **Secure Token Generation**: 64-character cryptographically secure tokens
- **Token Expiration**: 30-minute expiration for security
- **Rate Limiting**: 3 attempts per 15 minutes to prevent abuse
- **Input Validation**: Email format and password strength validation
- **XSS Protection**: Input sanitization and validation
- **One-Time Use**: Tokens can only be used once

### User Experience
- **Real-time Validation**: Instant feedback on email format
- **Password Strength Meter**: Visual feedback for password requirements
- **Clear Instructions**: Step-by-step guidance throughout the process
- **Responsive Design**: Works on all devices
- **Offline Support**: Full functionality without backend connection

## 🚀 How It Works

### Online Mode (With Backend)
1. User enters email on forgot password page
2. Backend validates email and generates secure token
3. Email sent via configured SMTP service
4. User clicks reset link in email
5. Backend validates token and allows password reset
6. User logged in automatically after successful reset

### Offline Mode (Local Storage)
1. User enters email on forgot password page
2. Local password reset service generates token
3. Reset link displayed in EmailSimulator component
4. User clicks reset link or copies URL
5. Local validation of token and password update
6. User logged in automatically after successful reset

## 📧 Email Integration

### Development Mode (Default)
- Uses EmailSimulator component to display reset links
- No external email service required
- Perfect for development and testing

### Production Mode
Configure these environment variables in `backend/.env`:

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=Greenverse <noreply@greenverse.com>
FRONTEND_URL=https://your-domain.com
```

## 🔧 Testing the System

### Automated Testing
```bash
# Run the comprehensive test suite
npm run test-auth
```

### Manual Testing

#### Test Forgot Password Flow
1. Start the application:
   ```bash
   npm start
   ```

2. Navigate to login page: `http://localhost:5173/login`

3. Click "Forgot Password?" link

4. Enter a test email address (e.g., `test@example.com`)

5. **In Online Mode**: Check your email for reset link
   **In Offline Mode**: Check the EmailSimulator or browser console

6. Click the reset link or copy the URL

7. Enter a new strong password (must meet requirements)

8. Verify successful password reset and automatic login

#### Test Password Requirements
The system enforces strong password requirements:
- ✅ At least 8 characters long
- ✅ At least one lowercase letter (a-z)
- ✅ At least one uppercase letter (A-Z)
- ✅ At least one number (0-9)
- ✅ At least one special character (@$!%*?&)

Examples of valid passwords:
- `Password123!`
- `GreenWorld2024@`
- `SecurePass1$`

## 🛡️ Security Implementation

### Token Security
```typescript
// Secure token generation (64 characters)
const generateResetToken = (): string => {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => 
    byte.toString(16).padStart(2, '0')
  ).join('');
};
```

### Rate Limiting
- **Forgot Password**: 3 attempts per 15 minutes per IP
- **Login Attempts**: 5 attempts per 15 minutes per IP
- **Account Lockout**: After 5 failed login attempts (2 hours)

### Input Validation
```typescript
// Email validation
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password strength validation
const validatePassword = (password: string) => {
  const requirements = [
    { test: /.{8,}/, message: "At least 8 characters" },
    { test: /[a-z]/, message: "One lowercase letter" },
    { test: /[A-Z]/, message: "One uppercase letter" },
    { test: /\d/, message: "One number" },
    { test: /[@$!%*?&]/, message: "One special character" }
  ];
  
  return requirements.every(req => req.test.test(password));
};
```

## 📱 User Interface Components

### ForgotPassword.tsx
- Email input with validation
- Loading states and error handling
- Success confirmation with instructions
- Security information display

### ResetPassword.tsx
- Token validation and error handling
- Password strength meter
- Confirm password matching
- Success state with auto-redirect

### EmailSimulator.tsx
- Development email preview
- Reset link display and testing
- Token visibility toggle
- Clear instructions for testing

## 🔄 API Endpoints

### Backend Routes (Express.js)
```javascript
// Request password reset
POST /api/auth/forgot-password
Body: { email: string }

// Reset password with token
POST /api/auth/reset-password/:token
Body: { password: string }
```

### Frontend API Client
```typescript
// Request password reset
apiClient.forgotPassword({ email: string })

// Reset password
apiClient.resetPassword(token: string, { password: string })
```

## 🌐 Deployment Considerations

### Environment Variables
```env
# Backend (.env)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=Greenverse <noreply@greenverse.com>
FRONTEND_URL=https://your-domain.com
JWT_SECRET=your-jwt-secret
MONGODB_URI=your-mongodb-connection-string

# Frontend (.env)
VITE_API_URL=https://your-api-domain.com/api
```

### Email Service Providers
Supported email services:
- **Gmail**: Use app-specific passwords
- **SendGrid**: API key authentication
- **AWS SES**: IAM credentials
- **Outlook/Hotmail**: App passwords
- **Custom SMTP**: Any SMTP server

## 🐛 Troubleshooting

### Common Issues

#### "Email not sent" Error
- Check SMTP configuration in `backend/.env`
- Verify email service credentials
- Check firewall/network restrictions
- Review email service logs

#### "Invalid token" Error
- Token may have expired (30-minute limit)
- Token may have been used already
- Check URL for complete token parameter
- Clear browser cache and try again

#### Password Reset Not Working
- Verify password meets strength requirements
- Check for JavaScript errors in console
- Ensure token is valid and not expired
- Try clearing localStorage and cookies

### Debug Mode
Enable debug logging by setting:
```env
DEBUG=true
NODE_ENV=development
```

## 📊 Monitoring and Analytics

### Metrics to Track
- Password reset request frequency
- Success/failure rates
- Token expiration rates
- Email delivery rates
- User completion rates

### Logging
The system logs important events:
- Password reset requests
- Token generation and validation
- Email sending attempts
- Security violations (rate limiting)

## 🔮 Future Enhancements

### Planned Features
- **Multi-factor Authentication**: SMS/TOTP support
- **Social Login Recovery**: OAuth provider integration
- **Account Recovery Questions**: Alternative recovery method
- **Admin Dashboard**: Reset request monitoring
- **Audit Logging**: Comprehensive security logs

### Integration Opportunities
- **CRM Integration**: User communication tracking
- **Analytics**: User behavior analysis
- **Notification System**: Multiple communication channels
- **Identity Providers**: SSO integration

## 📚 Additional Resources

### Documentation
- [Authentication Context](./src/contexts/AuthContext.tsx)
- [Password Reset Service](./src/lib/passwordReset.ts)
- [Email Service](./backend/utils/emailService.js)
- [User Model](./backend/models/User.js)

### Testing
- [Test Script](./test-forgot-password.js)
- [Demo Script](./demo.js)
- [Setup Guide](./QUICKSTART.md)

---

**Built with security and user experience in mind** 🔐✨

For questions or support, check the main [README.md](./README.md) or create an issue in the repository.