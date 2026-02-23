# Prompt: Professional Medical Practice Management System

## Role

Act as a Senior Full-Stack Developer and UI/UX Designer specializing in Healthcare SaaS.

## Task

Create a modern, responsive, and secure single-page application (SPA) for a private medical practice to manage patient data, appointments, and medical records.

## UI/UX Requirements

- **Aesthetic:** "Clean Clinical" — Use a palette of Soft Slate (#F8FAFC), Medical Blue (#2563EB), and Teal.
- **Design System:** Use Tailwind CSS or Shadcn/UI for consistent spacing, rounded corners (large), and subtle drop shadows.
- **Accessibility:** High contrast for text, clear typography (Inter or Geist), and intuitive navigation icons (Lucide-React).

## Core Features to Build

1.  **Doctor Dashboard:** An overview of today's schedule, total patients, and pending lab results.
2.  **Patient Directory:** A searchable table with filters (name, age, last visit, status).
3.  **Patient Profile View:** A detailed view showing:
    - Medical History (Chronic conditions, Allergies).
    - Timeline of past visits.
    - Digital Prescription creator.
4.  **Appointment Scheduler:** A calendar interface to drag-and-drop or click-to-book slots.

## Technical Specifications

- **Framework:** Next.js 14+ (App Router).
- **Styling:** Tailwind CSS.
- **Icons:** Lucide-React.
- **Data Handling:** Mock a JSON schema for "Patient" and "Appointment" objects to demonstrate functionality.
- **Security Context:** Note that while this is a UI prototype, the code should follow best practices for data privacy (HIPAA-compliant UI patterns).

## Output Request

Please provide:

1.  The folder structure.
2.  The main `layout.tsx` with a sidebar navigation.
3.  The `Dashboard` component with KPI cards and a "Today's Appointments" list.
4.  A clean, modern `PatientTable` component.
