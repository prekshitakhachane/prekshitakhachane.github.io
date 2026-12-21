import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { usePortfolioData } from './hooks/usePortfolioData';
import { useTheme } from './hooks/useTheme';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useToast } from './hooks/useToast';
import { resolveAssetPath } from './utils/urlHelpers';
import { generateResumeFromData } from './utils/resumeGenerator';

import Preloader from './components/Preloader';
import ScrollProgress from './components/ScrollProgress';
import Header from './components/Header';
import MobileDrawer from './components/MobileDrawer';
import BottomNav from './components/BottomNav';
import FloatingActions from './components/FloatingActions';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Services from './components/Services';
import Opportunities from './components/Opportunities';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Toast from './components/Toast';

export default function App() {
  const { data, loading, error } = usePortfolioData();
  const { theme, toggleTheme } = useTheme(
    data?.settings?.defaultTheme || 'dark',
    data?.settings?.theme || null
  );
  const { toast, showToast } = useToast();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const hamburgerRef = useRef(null);

  const sectionIds = useMemo(
    () => [
      'home',
      'about',
      'skills',
      'experience',
      'projects',
      'education',
      'certifications',
      'achievements',
      'services',
      'opportunities',
      'contact',
    ],
    []
  );

  const { activeSection, scrollProgress, isScrolled, showBackToTop } = useScrollSpy(sectionIds);

  useEffect(() => {
    if (!data?.settings) return;
    document.title = data.settings.siteTitle;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && data.settings.siteDescription) {
      descMeta.setAttribute('content', data.settings.siteDescription);
    }
    const kwMeta = document.querySelector('meta[name="keywords"]');
    if (kwMeta && data.settings.keywords) {
      kwMeta.setAttribute('content', data.settings.keywords);
    }
  }, [data]);

  const handleNavClick = useCallback((e, id) => {
    if (e) e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    const headerEl = document.getElementById('siteHeader');
    const headerH = headerEl ? headerEl.offsetHeight : 0;
    const top = target.getBoundingClientRect().top + window.pageYOffset - headerH - 12;
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });
    if (window.history.replaceState) {
      window.history.replaceState(null, '', `#${id}`);
    }
  }, []);

  const handleDownloadResume = useCallback(async () => {
    const resumeFile = data?.profile?.resumeFile;
    const fileName = data?.profile?.resumeFileName || 'Prekshita_Khachane_Resume.pdf';

    if (resumeFile) {
      const resolved = resolveAssetPath(resumeFile);
      try {
        let isAvailable = resolved.startsWith('data:');
        if (!isAvailable) {
          const res = await fetch(resolved, { method: 'HEAD' });
          const contentType = res.headers.get('content-type') || '';
          isAvailable = res.ok && !contentType.includes('text/html');
        }

        if (isAvailable) {
          const a = document.createElement('a');
          a.href = resolved;
          a.download = fileName;
          a.rel = 'noopener noreferrer';
          a.target = '_blank';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          showToast(
            resolved.startsWith('data:') ? 'Downloading resume…' : `Downloading ${fileName}…`,
            'bi-download'
          );
          return;
        }
      } catch {
        // Fall through to generated resume if static file is unavailable
      }
    }

    if (data) {
      const mode = generateResumeFromData(data);
      showToast(
        mode === 'print'
          ? 'Resume PDF not found — generated printable resume from portfolio data.'
          : 'Resume PDF not found — downloaded generated resume.',
        'bi-file-earmark-text'
      );
    }
  }, [data, showToast]);

  const handleCopyEmail = useCallback(() => {
    const email = data?.profile?.email;
    if (!email) return;

    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(`Email copied to clipboard: ${email}`, 'bi-clipboard-check');
      } catch {
        showToast(`Copy failed. Email: ${email}`, 'bi-exclamation-triangle');
      }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => showToast(`Email copied to clipboard: ${email}`, 'bi-clipboard-check'))
        .catch(fallback);
    } else {
      fallback();
    }
  }, [data, showToast]);

  if (error) {
    return (
      <main className="container py-5">
        <div className="card-soft p-4 text-center" style={{ maxWidth: 560, margin: '80px auto' }}>
          <i className="bi bi-exclamation-triangle text-warning" style={{ fontSize: '2.5rem' }} />
          <h1 className="h4 mt-3">Unable to Load Portfolio Data</h1>
          <p className="mb-3">{error}</p>
          <p className="form-note mb-0">
            Please ensure <code>public/data/portfolio.json</code> exists and contains valid JSON.
          </p>
        </div>
      </main>
    );
  }

  if (loading || !data) {
    return <Preloader brandName="PREKSHITA" done={false} />;
  }

  const { settings, navigation, profile, socialLinks, about, skills, experience, projects, education, certifications, achievements, services, opportunities, contact } = data;
  const vis = settings.sections;

  const filterNav = (items) =>
    items.filter((item) => {
      if (item.id === 'home') return vis.hero !== false;
      return vis[item.id] !== false;
    });

  return (
    <>
      <div className="gradient-orb orb-1" aria-hidden="true" />
      <div className="gradient-orb orb-2" aria-hidden="true" />
      <div className="gradient-orb orb-3" aria-hidden="true" />

      <Preloader brandName={profile.fullName} done={!loading} />
      <ScrollProgress progress={scrollProgress} />

      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <Header
        profile={profile}
        navItems={filterNav(navigation.desktop)}
        activeSection={activeSection}
        isScrolled={isScrolled}
        theme={theme}
        onToggleTheme={toggleTheme}
        onDownloadResume={handleDownloadResume}
        showResumeButton={settings.showResumeButton}
        drawerOpen={drawerOpen}
        onOpenDrawer={() => setDrawerOpen(true)}
        onNavClick={handleNavClick}
        hamburgerRef={hamburgerRef}
      />

      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        profile={profile}
        navItems={filterNav(navigation.drawer)}
        activeSection={activeSection}
        onNavClick={handleNavClick}
        onDownloadResume={handleDownloadResume}
        showResumeButton={settings.showResumeButton}
        hamburgerRef={hamburgerRef}
      />

      <main id="main">
        {vis.hero && (
          <Hero
            profile={profile}
            socialLinks={socialLinks}
            showResumeButton={settings.showResumeButton}
            enableAnimations={settings.enableAnimations}
            onDownloadResume={handleDownloadResume}
            onNavClick={handleNavClick}
            onShowToast={showToast}
          />
        )}

        {vis.about && <About about={about} showAiPipeline={vis.aiPipeline} />}
        {vis.skills && <Skills skills={skills} />}
        {vis.experience && <Experience experience={experience} />}
        {vis.projects && <Projects projects={projects} onSelectProject={setSelectedProject} />}
        {vis.education && <Education education={education} />}
        {vis.certifications && <Certifications certifications={certifications} />}
        {vis.achievements && <Achievements achievements={achievements} />}
        {vis.services && <Services services={services} whatsapp={profile.whatsapp} />}
        {vis.opportunities && (
          <Opportunities opportunities={opportunities} whatsapp={profile.whatsapp} />
        )}
        {vis.contact && (
          <Contact
            contact={contact}
            profile={profile}
            socialLinks={socialLinks}
            showResumeButton={settings.showResumeButton}
            onDownloadResume={handleDownloadResume}
            onCopyEmail={handleCopyEmail}
            onShowToast={showToast}
          />
        )}
      </main>

      <Footer
        profile={profile}
        settings={settings}
        socialLinks={socialLinks}
        onNavClick={handleNavClick}
        onDownloadResume={handleDownloadResume}
      />

      <FloatingActions
        profile={profile}
        showBackToTop={showBackToTop}
        onShowToast={showToast}
      />

      <BottomNav
        items={filterNav(navigation.bottomNav)}
        activeSection={activeSection}
        onNavClick={handleNavClick}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <Toast toast={toast} />
    </>
  );
}
