import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AboutFundPage } from './pages/AboutFundPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { FaqPage } from './pages/FaqPage';
import { GlidePathPage } from './pages/GlidePathPage';
import { HomePage } from './pages/HomePage';
import { InvestPage } from './pages/InvestPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SchemeDetailsPage } from './pages/SchemeDetailsPage';
import { TermsPage } from './pages/TermsPage';
import { WhyLifeCyclePage } from './pages/WhyLifeCyclePage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="why-life-cycle" element={<WhyLifeCyclePage />} />
          <Route path="glide-path" element={<GlidePathPage />} />
          <Route path="about-fund" element={<AboutFundPage />} />
          <Route path="scheme-details" element={<SchemeDetailsPage />} />
          <Route path="faqs" element={<FaqPage />} />
          <Route path="invest" element={<InvestPage />} />
          <Route path="documents" element={<DocumentsPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
