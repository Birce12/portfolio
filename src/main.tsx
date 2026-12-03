import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import { startTransition, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import Layout from './components/Layout';
import './i18n';
import './index.css';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import ProjectPage from './pages/Project';

const root = createRoot(document.getElementById('root')!);
// A transition lets React yield while rendering, which keeps slow phones responsive.
startTransition(() =>
  root.render(
    <StrictMode>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="projects/:slug" element={<ProjectPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </StrictMode>,
  ),
);
