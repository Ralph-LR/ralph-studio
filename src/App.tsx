import { useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  CaseStudyModal,
  PrivacyPolicyModal,
  QuickConceptModal,
} from './components/Modals';
import type { DraftBrief, PageId, ProjectItem } from './data/studioData';
import { AboutContactPage } from './pages/AboutContactPage';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';

const VALID_PAGES: PageId[] = ['home', 'services', 'projects', 'about'];

function readHashPage(): PageId {
  const raw = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => readHashPage());
  const [activeCase, setActiveCase] = useState<ProjectItem | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [conceptModalOpen, setConceptModalOpen] = useState(false);
  const [conceptContext, setConceptContext] = useState<string | undefined>(undefined);
  const [draftBrief, setDraftBrief] = useState<DraftBrief | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const resetScrollTopInstant = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(readHashPage());
      resetScrollTopInstant();
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [resetScrollTopInstant]);

  const navigateTo = useCallback(
    (page: PageId) => {
      setActivePage(page);
      if (window.location.hash !== `#${page}`) {
        window.history.replaceState(null, '', `#${page}`);
      }
      resetScrollTopInstant();
    },
    [resetScrollTopInstant],
  );

  const openConceptModal = useCallback((context?: string) => {
    setConceptContext(context);
    setConceptModalOpen(true);
  }, []);

  const handleSendBriefToContact = useCallback(
    (brief: DraftBrief) => {
      setDraftBrief(brief);
      setActivePage('about');
      window.history.replaceState(null, '', '#about');
      window.setTimeout(() => {
        const formEl = document.getElementById('contact-form');
        if (formEl) {
          formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          resetScrollTopInstant();
        }
      }, 60);
    },
    [resetScrollTopInstant],
  );

  return (
    <div
      id="app-scroll-container"
      ref={scrollContainerRef}
      className="h-[100dvh] w-full overflow-x-hidden overflow-y-auto overscroll-y-none bg-[#080A0F] text-[#F8FAFC] md:h-auto md:min-h-screen md:overflow-visible"
    >
      <Header
        activePage={activePage}
        onNavigate={navigateTo}
        onOpenConceptModal={() => openConceptModal('Концепт первого экрана за 24 часа')}
      />

      <main className="w-full overflow-x-hidden">
        <div key={activePage} className="page-fade-in">
          {activePage === 'home' && (
            <HomePage
              onNavigate={navigateTo}
              onOpenCase={setActiveCase}
              onRequestConcept={openConceptModal}
            />
          )}

          {activePage === 'services' && (
            <ServicesPage onSendBriefToContact={handleSendBriefToContact} />
          )}

          {activePage === 'projects' && (
            <ProjectsPage
              onOpenCase={setActiveCase}
              onRequestConcept={openConceptModal}
            />
          )}

          {activePage === 'about' && (
            <AboutContactPage
              draftBrief={draftBrief}
              onOpenPrivacy={() => setPrivacyOpen(true)}
            />
          )}
        </div>
      </main>

      <Footer
        activePage={activePage}
        onNavigate={navigateTo}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <CaseStudyModal
        project={activeCase}
        onClose={() => setActiveCase(null)}
        onRequestSimilar={(title) => openConceptModal(`Похожий проект на «${title}»`)}
      />

      <QuickConceptModal
        open={conceptModalOpen}
        onClose={() => setConceptModalOpen(false)}
        context={conceptContext}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <PrivacyPolicyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
