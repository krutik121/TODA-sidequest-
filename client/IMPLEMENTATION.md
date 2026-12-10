# Client Implementation Notes

## App Shell & Theme
- **Single-user local client**: Removed `credentials: 'include'` / JWT assumptions from `apiClient.ts` per `change.md` and `FRONTEND.md`. All requests go through `/api/v1` via Vite's dev proxy.
- **Tailwind v4 `@theme` tokens**: Defined semantic color variables (`background`, `foreground`, `card`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `ring`) in `src/index.css` so `shadcn/ui`-style components (`Button`, `Card`, `Badge`) stay consistent and easy to theme.
- **Lightweight Toast system**: Implemented `ToastProvider` and `useToast` in `src/components/ui/toast.tsx` instead of adding an extra toast dependency, keeping bundle size minimal.
- **Module placeholders**: Added `ModulePlaceholderPage` for Tasks, Goals, Roadmaps, and AI Mentor routes so navigation is testable while waiting for backend endpoints in `status/backend-status.md`.
