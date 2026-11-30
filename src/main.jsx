import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import './index.css'

// The case study page (with its gallery and screenshot viewer) is loaded only when someone
// opens a project. React.lazy splits it into its own JavaScript file, so the homepage
// downloads less. <Suspense> shows nothing for the split second while that file loads.
const CaseStudy = lazy(() => import('./pages/CaseStudy'))

// The site's pages. Every page sits inside <Layout> (header + footer).
// <BrowserRouter> is React Router's simplest setup; this site doesn't need its data features
// (loaders, actions), and leaving them out keeps the JavaScript smaller.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route
            path="/projects/:slug"
            element={
              <Suspense fallback={null}>
                <CaseStudy />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
