import { QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToastProvider } from '@/components/ui/toast';
import { RootLayout } from '@/layouts/RootLayout';
import { ROUTES } from '@/lib/constants';
import { queryClient } from '@/lib/queryClient';
import { HomePage } from '@/pages/HomePage';
import { ModulePlaceholderPage } from '@/pages/ModulePlaceholderPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<RootLayout />}>
              <Route path={ROUTES.DASHBOARD} element={<HomePage />} />
              <Route
                path={ROUTES.TASKS}
                element={
                  <ModulePlaceholderPage
                    title="Tasks"
                    description="Create, organize, filter, and complete your learning tasks."
                  />
                }
              />
              <Route
                path={ROUTES.GOALS}
                element={
                  <ModulePlaceholderPage
                    title="Goals"
                    description="Set learning goals with skill levels, weekly hours, and target dates."
                  />
                }
              />
              <Route
                path={ROUTES.ROADMAPS}
                element={
                  <ModulePlaceholderPage
                    title="Roadmaps"
                    description="Generate, edit, and save AI-powered learning roadmaps."
                  />
                }
              />
              <Route
                path={ROUTES.MENTOR}
                element={
                  <ModulePlaceholderPage
                    title="AI Mentor"
                    description="Chat with your local AI mentor using your learning goals as context."
                  />
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </QueryClientProvider>
  );
}

export default App;
