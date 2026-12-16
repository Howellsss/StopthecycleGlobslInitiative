import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { ProgramsPage } from '@/pages/ProgramsPage';
import { SummitPage } from '@/pages/SummitPage';
import { EventsPage } from '@/pages/EventsPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { JoinPage } from '@/pages/JoinPage';
import { GetInvolvedPage } from '@/pages/GetInvolvedPage';
import { RegistrationPage } from '@/pages/RegistrationPage';
import { FounderSnippetsPage } from '@/pages/FounderSnippetsPage';
import { Summit2026Page } from '@/pages/Summit2026Page';
import { TravelsPage } from '@/pages/TravelsPage';
import { MasterclassPage } from '@/pages/MasterclassPage';
import { NotFound } from '@/components/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="programs" element={<ProgramsPage />} />
          <Route path="summits" element={<SummitPage />} />
          <Route path="stcgs2026" element={<Summit2026Page />} />
          <Route path="travels-and-tours" element={<TravelsPage />} />
          <Route path="masterclass" element={<MasterclassPage />} />
          <Route path="events" element={<EventsPage />} />
          <Route path="events/register" element={<RegistrationPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="founder-snippets" element={<FounderSnippetsPage />} />
          <Route path="join" element={<JoinPage />} />
          <Route path="get-involved" element={<GetInvolvedPage />} />
          <Route path="intake" element={<GetInvolvedPage />} />
          <Route path="partnerships" element={<GetInvolvedPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
