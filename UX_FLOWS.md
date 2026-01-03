# UX Flow Diagrams - AI Hospital Management System

## Overview
This document contains detailed user flow diagrams for all major user journeys in the AI Hospital Management System.

---

## 1. Patient User Flows

### 1.1 Patient Registration & Onboarding

```
┌─────────────────┐
│  Landing Page   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Click "Get     │
│   Started"      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Auth Page      │
│  (Register Tab) │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Select Role:    │
│ ○ Patient       │◄── User Selection
│ ○ Doctor        │
│ ○ Nurse         │
│ ○ Admin         │
│ ○ Lab Tech      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Fill Form:      │
│ • Full Name     │
│ • Email         │
│ • Phone         │
│ • DOB           │
│ • Password      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  OTP Sent to    │
│  Email/Phone    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Enter 6-digit  │
│     OTP Code    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Verification   │
│   Successful    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Patient         │
│ Dashboard       │
└─────────────────┘
```

### 1.2 Booking an Appointment

```
┌─────────────────┐
│ Patient         │
│ Dashboard       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Click "Book     │
│ Appointment"    │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│ Search/Select Doctor    │
│ ┌─────────────────────┐ │
│ │ Filter by:          │ │
│ │ • Specialization    │ │
│ │ • Rating            │ │
│ │ • Availability      │ │
│ └─────────────────────┘ │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Doctor Profile View     │
│ • Experience            │
│ • Qualifications        │
│ • Reviews               │
│ • Consultation Fee      │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Select Appointment Type │
│ ○ Regular Checkup       │
│ ○ Follow-up             │
│ ○ Emergency             │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ AI Time Slot Selection  │
│ ┌─────────────────────┐ │
│ │ 🤖 Recommended      │ │
│ │ 10:00 AM (Best)     │ │
│ │ 2:30 PM             │ │
│ │ 4:00 PM             │ │
│ └─────────────────────┘ │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Consultation Type       │
│ ○ In-Person             │
│ ○ Video Call            │
│ ○ Phone                 │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Add Symptoms/Notes      │
│ (Optional)              │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Review & Confirm        │
│ • Doctor: Dr. Smith     │
│ • Date: Dec 18, 2024    │
│ • Time: 10:00 AM        │
│ • Type: Video Call      │
│ • Fee: $50              │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Payment                 │
│ (If applicable)         │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ ✅ Booking Confirmed    │
│ • Confirmation Email    │
│ • Calendar Invite       │
│ • SMS Reminder Set      │
└─────────────────────────┘
```

### 1.3 Viewing Medical Records

```
┌─────────────────┐
│ Dashboard       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Click "View     │
│ Medical Records"│
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│ Medical History View    │
│ ┌─────────────────────┐ │
│ │ Timeline View       │ │
│ │                     │ │
│ │ ▼ Dec 10 - Consult  │ │
│ │ ▼ Nov 28 - Lab Test │ │
│ │ ▼ Nov 15 - Checkup  │ │
│ └─────────────────────┘ │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Select Record           │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Detailed Record View    │
│ • Date & Doctor         │
│ • Diagnosis             │
│ • Prescriptions         │
│ • Lab Results           │
│ • 🤖 AI Summary         │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Actions:                │
│ [Download PDF]          │
│ [Share Securely]        │
│ [Print]                 │
└─────────────────────────┘
```

### 1.4 AI Chatbot Interaction

```
┌─────────────────┐
│ Any Page        │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Click Floating  │
│ Chat Button     │
│ 💬              │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│ Chatbot Opens           │
│ ┌─────────────────────┐ │
│ │ 🤖 AI: How can I    │ │
│ │    help you?        │ │
│ │                     │ │
│ │ Suggestions:        │ │
│ │ • Book appointment  │ │
│ │ • Check symptoms    │ │
│ │ • View reports      │ │
│ └─────────────────────┘ │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ User Types/Speaks Query │
│ "I have a headache"     │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ AI Processing...        │
│ (Typing indicator)      │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ AI Response             │
│ • Symptom questions     │
│ • Severity assessment   │
│ • Recommendations       │
│ • 85% Confidence        │
└────────┬────────────────┘
         │
         ├─── Emergency? ──┐
         │                 ▼
         │         ┌──────────────┐
         │         │ 🚨 Emergency │
         │         │   Protocol   │
         │         │ • Call 911   │
         │         │ • Alert staff│
         │         └──────────────┘
         │
         ▼
┌─────────────────────────┐
│ Suggested Actions:      │
│ • Book urgent appt      │
│ • Track symptoms        │
│ • View similar cases    │
└─────────────────────────┘
```

---

## 2. Doctor User Flows

### 2.1 Doctor Daily Workflow

```
┌─────────────────┐
│ Doctor Login    │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│ Doctor Dashboard        │
│ ┌─────────────────────┐ │
│ │ Today's Stats:      │ │
│ │ • 12 Appointments   │ │
│ │ • 3 Pending Reviews │ │
│ │ • 2 Emergencies     │ │
│ └─────────────────────┘ │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ 🤖 AI-Prioritized Queue │
│ ┌─────────────────────┐ │
│ │ 🔴 URGENT           │ │
│ │ Patient A (Chest)   │ │
│ │                     │ │
│ │ 🟡 HIGH PRIORITY    │ │
│ │ Patient B (Fever)   │ │
│ │                     │ │
│ │ 🟢 ROUTINE          │ │
│ │ Patient C (Checkup) │ │
│ └─────────────────────┘ │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Select Patient          │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Patient Overview        │
│ • Vital Signs           │
│ • Medical History       │
│ • Current Medications   │
│ • Allergies             │
│ • 🤖 AI Health Summary  │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Consultation            │
│ • Enter symptoms        │
│ • Physical examination  │
│ • Order tests           │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ 🤖 AI Diagnosis Support │
│ ┌─────────────────────┐ │
│ │ Suggested:          │ │
│ │ 1. Hypertension     │ │
│ │    (87% confidence) │ │
│ │ 2. Anxiety          │ │
│ │    (65% confidence) │ │
│ └─────────────────────┘ │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Doctor Review           │
│ • Confirm/Modify AI     │
│ • Add clinical notes    │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Write Prescription      │
│ • Select medications    │
│ • Set dosage/duration   │
│ • ⚠️ Interaction warnings│
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Schedule Follow-up      │
│ (Optional)              │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ ✅ Save & Mark Complete │
│ • E-prescription sent   │
│ • Patient notified      │
│ • Records updated       │
└─────────────────────────┘
```

---

## 3. Admin User Flows

### 3.1 Resource Management Flow

```
┌─────────────────┐
│ Admin Dashboard │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│ Hospital Overview       │
│ ┌─────────────────────┐ │
│ │ Real-time Metrics:  │ │
│ │ • Bed Occupancy 75% │ │
│ │ • ICU Status 8/10   │ │
│ │ • ER Queue: 4       │ │
│ │ • Staff On-duty: 45 │ │
│ └─────────────────────┘ │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Click "Bed Management"  │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Bed Allocation View     │
│ ┌─────────────────────┐ │
│ │ Floor Plan View:    │ │
│ │ Floor 1: [⬛⬛⬜⬜]  │ │
│ │ Floor 2: [⬛⬛⬛⬜]  │ │
│ │ ICU:     [⬛⬛⬜⬜]  │ │
│ │                     │ │
│ │ ⬛ Occupied          │ │
│ │ ⬜ Available         │ │
│ └─────────────────────┘ │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ 🤖 AI Predictions       │
│ ┌─────────────────────┐ │
│ │ Expected Admissions:│ │
│ │ • Next 6 hrs: +3    │ │
│ │ • Today: +8         │ │
│ │ • This week: +45    │ │
│ │                     │ │
│ │ Recommendation:     │ │
│ │ Prepare 5 ICU beds  │ │
│ └─────────────────────┘ │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Allocate Resources      │
│ • Select patient        │
│ • Assign bed/room       │
│ • Assign staff          │
│ • Set priority          │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ ✅ Allocation Complete  │
│ • Staff notified        │
│ • Dashboard updated     │
│ • Patient informed      │
└─────────────────────────┘
```

---

## 4. Cross-Role Flows

### 4.1 Emergency Escalation Flow

```
┌─────────────────┐
│ Patient reports │
│   Emergency     │
│  via Chatbot    │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│ 🚨 AI Detects Emergency │
│ Keywords & Context      │
└────────┬────────────────┘
         │
         ├─────────────────┬─────────────────┬──────────────────┐
         │                 │                 │                  │
         ▼                 ▼                 ▼                  ▼
┌───────────────┐ ┌───────────────┐ ┌───────────────┐ ┌────────────────┐
│ Notify ER     │ │ Alert Doctor  │ │ Notify Nurse  │ │ Send SMS to    │
│ Department    │ │ On-Call       │ │ Station       │ │ Patient Family │
└───────────────┘ └───────────────┘ └───────────────┘ └────────────────┘
         │                 │                 │                  │
         └─────────────────┴─────────────────┴──────────────────┘
                                     │
                                     ▼
                           ┌─────────────────┐
                           │ Emergency       │
                           │ Dashboard       │
                           │ Updated         │
                           └────────┬────────┘
                                     │
                                     ▼
                           ┌─────────────────┐
                           │ Track Response  │
                           │ Time & Actions  │
                           └─────────────────┘
```

---

## 5. Key UX Principles

### Navigation Hierarchy
```
Level 1: Landing/Auth
   │
   ├─ Level 2: Role-specific Dashboard
   │     │
   │     ├─ Level 3: Feature Modules
   │     │     │
   │     │     └─ Level 4: Detailed Views/Actions
   │     │
   │     └─ Quick Actions (Always accessible)
   │
   └─ Global: AI Chatbot (Floating)
```

### Decision Points
- **Clear Visual Hierarchy**: Important actions highlighted
- **Minimal Clicks**: Maximum 3 clicks to critical features
- **AI Transparency**: AI suggestions clearly marked with confidence scores
- **Error Prevention**: Validation before destructive actions
- **Contextual Help**: Tooltips and inline help text

### Feedback Mechanisms
- **Immediate**: Button states, hover effects
- **Short-term**: Toast notifications, inline messages
- **Long-term**: Email confirmations, SMS reminders

---

## 6. Responsive Breakpoints

```
Mobile         Tablet         Desktop        Wide Desktop
< 640px        640-1024px     1024-1280px    > 1280px

[📱]           [📱 📱]        [💻]           [🖥️  🖥️]

1 Column       2 Columns      3 Columns      3-4 Columns
Stack          Side-by-side   Dashboard      Full layout
Bottom Nav     Top Nav        Top Nav        Top Nav
```

---

## 7. Loading States

```
Empty State → Loading State → Content State → Error State
                                      ↓
                              ┌───────────────┐
                              │ Success State │
                              │ with feedback │
                              └───────────────┘
```

**Loading Patterns:**
- **Skeleton Screens**: For content-heavy pages
- **Spinners**: For quick operations
- **Progress Bars**: For file uploads/processing
- **Optimistic UI**: Immediate feedback, sync in background

---

This UX flow documentation ensures that every user journey is thoughtfully designed with clear paths, minimal friction, and AI-enhanced intelligence throughout the experience.
