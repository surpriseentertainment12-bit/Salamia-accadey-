# College Management App — Backend (Node + TypeScript + Prisma)

এই ব্রাঞ্চে একটি প্রাথমিক ব্যাকএন্ড scaffold আছে যার উদ্দেশ্য:
- দ্রুত একটি JWT-ভিত্তিক auth এবং user model দিয়ে শুরু করা
- Prisma ORM দিয়ে PostgreSQL কনফিগার করা
- Express সার্ভার ও মৌলিক রুট (auth, health) তৈরি করা

Quick start
1. কপি করে .env ফাইল তৈরি করুন (.env.example ব্যবহার করে) এবং DATABASE_URL সেট করুন।
2. npm install
3. npx prisma migrate dev --name init
4. npm run dev

Main files
- package.json, tsconfig.json
- prisma/schema.prisma
- src/index.ts (server)
- src/routes/auth.ts (register/login)
- src/prisma.ts (Prisma client)

Next actions (will do after your approval)
- Complete CRUD endpoints (students, teachers, classes...)
- Attendance, Exams, Marks endpoints
- Add tests, Dockerfile, CI
