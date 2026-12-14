import { ELIGIBLE } from '../functions/leave-policy.mjs'
// Firebase configuration
// Replace these values with your Firebase project config
// from: Firebase Console > Project Settings > General > Your apps
export const firebaseConfig = {
  apiKey: 'AIzaSyCz4ckSpkIiEBghgDMozhCwzw_EvYnBRC0',
  authDomain: 'workdotpk-a06dc.firebaseapp.com',
  projectId: 'workdotpk-a06dc',
  storageBucket: 'workdotpk-a06dc.firebasestorage.app',
  messagingSenderId: '764388053600',
  appId: '1:764388053600:web:2e761bac21bacc8d3de905',
  // Realtime Database URL — powers the live Cursor Garden on My Week. Enable
  // Realtime Database in the Firebase console (US region) and paste its URL
  // here, e.g. 'https://workdotpk-a06dc-default-rtdb.firebaseio.com'. Leave
  // empty and the garden runs local-only (your own cursor + a demo gardener).
  databaseURL: 'https://workdotpk-a06dc-default-rtdb.asia-southeast1.firebasedatabase.app',
}

// OAuth 2.0 Web client ID, used by Google Identity Services to silently refresh
// the calendar access token (no popup) on the My Week view.
// Find it in Google Cloud Console → APIs & Services → Credentials →
// "Web client (auto created by Google Service)" → Client ID (ends in
// .apps.googleusercontent.com). The client's "Authorized JavaScript origins"
// must include https://work.publicknowledge.co, https://workdotpk-a06dc.web.app,
// and http://localhost:3000. Leave empty to fall back to the Firebase sign-in
// popup for calendar connect (no silent refresh).
export const googleOAuthClientId = ''

// Team members. Engagement dates live in the Firestore `contracts`
// collection — see src/contracts.js and src/utils/contracts.js.
export const TEAM = [
  { email: 'gyan@publicknowledge.co', name: 'Gyan', color: '#4f46e5', role: 'admin', engagementRole: 'not_full_time' },
  { email: 'charu@publicknowledge.co', name: 'Charu', color: '#0891b2', role: 'admin', engagementRole: 'not_full_time' },
  { email: 'sharang@publicknowledge.co', name: 'Sharang', color: '#c026d3', role: 'member', engagementRole: 'full_time' },
  // Removed from the tool — restore if he rejoins
  // { email: 'anandu@publicknowledge.co', name: 'Anandu', color: '#ea580c', role: 'member' },
  { email: 'mohit@publicknowledge.co', name: 'Mohit', color: '#059669', role: 'member', engagementRole: 'full_time' },
  { email: 'rakesh@publicknowledge.co', name: 'Rakesh', color: '#d97706', role: 'member', engagementRole: 'full_time' },
  { email: 'devika@publicknowledge.co', name: 'Devika', color: '#e11d48', role: 'member', engagementRole: 'not_full_time' },
  // on a one-month trial from December 2026, so not in the leave-eligible list
  { email: 'rishabh@publicknowledge.co', name: 'Rishabh', color: '#7c3aed', role: 'member', engagementRole: 'full_time' },
  // full-time but not in the leave-eligible list
  { email: 'guru@publicknowledge.co', name: 'Guru', color: '#0d9488', role: 'member', engagementRole: 'full_time' },
  // Only on one project and doesn't use this tool — restore if that changes
  // { email: 'saurabh@publicknowledge.co', name: 'Saurabh', color: '#db2777', role: 'member' },
  // Removed from the tool — restore if she rejoins
  // { email: 'ananya@publicknowledge.co', name: 'Ananya', color: '#65a30d', role: 'member' },
]

// Task statuses and their display config
export const STATUSES = [
  { id: 'backlog', label: 'Backlog', color: '#6b7280' },
  { id: 'todo', label: 'To Do', color: '#3b82f6' },
  { id: 'in_progress', label: 'In Progress', color: '#f59e0b' },
  { id: 'review', label: 'Review', color: '#8b5cf6' },
  { id: 'done', label: 'Done', color: '#22c55e' },
]

export const PRIORITIES = [
  { id: 'low', label: 'Low', color: '#6b7280' },
  { id: 'medium', label: 'Medium', color: '#3b82f6' },
  { id: 'high', label: 'High', color: '#f59e0b' },
  { id: 'urgent', label: 'Urgent', color: '#ef4444' },
]

export const ATTENDANCE_STATUSES = [
  { id: 'wfo', label: 'Working from Office', color: '#22c55e' },
  { id: 'wfh', label: 'Working from Home', color: '#22c55e' },
  { id: 'half_day', label: 'Half Day', color: '#eab308' },
  { id: 'medical_leave', label: 'Medical Leave', color: '#ef4444' },
  { id: 'personal_leave', label: 'Personal Leave', color: '#ef4444' },
  { id: 'unpaid_leave', label: 'Unpaid Leave', color: '#ef4444' },
]

export function isAdmin(email) {
  return TEAM.find(m => m.email === email)?.role === 'admin'
}

export function getAttendanceTeam() {
  return TEAM.filter(m => ELIGIBLE.includes(m.email) && m.engagementRole === 'full_time')
}
