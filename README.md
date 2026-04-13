# Smart Flood Alarm Technology - Bacoor City

## 📁 Project Structure

```
SFAD/
├── src/                    # Web Admin Dashboard (Next.js)
├── prisma/                 # Database Schema
├── mobile-app/             # User Mobile App (Expo)
└── package.json            # Web dependencies
```

---

## 🔐 Login Credentials

### Admin Dashboard (Web)
- **Email:** admin@bacoor.gov.ph
- **Password:** admin123

### User Mobile App
- **Email:** user@bacoor.gov.ph
- **Password:** user123

---

## 🖥️ ADMIN DASHBOARD (Web-Based)

### How to Run:

```bash
# 1. Navigate to project folder
cd C:\Users\Admin\Desktop\SFAD

# 2. Install dependencies (first time only)
npm install

# 3. Setup database (first time only)
npm run db:push

# 4. Start the admin dashboard
npm run dev
```

### Access:
- Open browser: **http://localhost:3000**
- Login with admin credentials

### Features:
- ✅ Real-time Flood Monitoring
- ✅ Interactive Map (drag/zoom)
- ✅ Predictive Analysis
- ✅ Analytics & Reports
- ✅ Alert Management
- ✅ User Management (Admin Panel)
- ✅ Sensor Management
- ✅ System Settings

---

## 📱 USER MOBILE APP

### How to Run:

```bash
# 1. Navigate to mobile app folder
cd C:\Users\Admin\Desktop\SFAD\mobile-app

# 2. Delete old dependencies (if having issues)
rmdir /s /q node_modules
del package-lock.json

# 3. Install dependencies
npm install

# 4. Start the Expo server
npm start
```

### Access on Phone:
1. Download **Expo Go** app:
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent) (Android)
   - [App Store](https://apps.apple.com/app/expo-go/id982107779) (iOS)
2. Scan the QR code that appears in terminal
3. Login with user credentials

### Features:
- ✅ Real-time Flood Alerts
- ✅ Nearby Areas Status
- ✅ Emergency Contacts
- ✅ Push Notifications
- ✅ Safety Tips

---

## 📦 Build APK for Android (Downloadable App)

```bash
cd C:\Users\Admin\Desktop\SFAD\mobile-app

# Install EAS CLI (first time only)
npm install -g eas-cli

# Login to Expo (create account at expo.dev if needed)
eas login

# Build APK
eas build --platform android --profile preview
```

After build completes, you'll receive a download link for the APK.

---

## 🛠️ Troubleshooting

### "next is not recognized"
```bash
npm install
```

### "Cannot find module expo-router"
```bash
cd mobile-app
rmdir /s /q node_modules
del package-lock.json
npm install
```

### Port 3000 already in use
```bash
# Kill the process using port 3000
npx kill-port 3000
# Or use a different port
npm run dev -- -p 3001
```

---

## 🌐 Technology Stack

| Component | Technology |
|-----------|------------|
| Web Admin | Next.js 16, React, TypeScript |
| Mobile App | React Native, Expo |
| Database | SQLite, Prisma ORM |
| UI Components | shadcn/ui, Tailwind CSS |
| Maps | Leaflet, OpenStreetMap |
| Charts | Recharts |
| State | Zustand |

---

## 📞 Support

For issues or questions, contact:
- **Bacoor City DRRMO**
- **Email:** drrmo@bacoor.gov.ph

---

© 2024 Smart Flood Alarm Technology - Bacoor City
