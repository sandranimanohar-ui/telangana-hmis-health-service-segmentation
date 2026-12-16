/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { RouteId } from './case-study/data/verifiedStudy';
import { useMotionPreference } from './case-study/hooks/useMotionPreference';
import { generateVerifiedBriefMarkdown } from './case-study/utils/metrics';
import { Layout } from './case-study/components/Layout';
import { HomePage } from './case-study/pages/HomePage';
import { CaseStudyPage } from './case-study/pages/CaseStudyPage';
import { MethodsPage } from './case-study/pages/MethodsPage';
import { ResultsPage } from './case-study/pages/ResultsPage';
import { ResourcesPage } from './case-study/pages/ResourcesPage';
import { SourcesPage } from './case-study/pages/SourcesPage';

const VALID_ROUTES: RouteId[] = [
  'home',
  'case-study',
  'methods',
  'results',
  'resources',
  'sources',
];

function getInitialRoute(): RouteId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace(/^#\/?/, '') as RouteId;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<RouteId>(getInitialRoute);
  const { motionEnabled, systemReducedMotion, toggleMotion } = useMotionPreference();

  const navigate = useCallback((route: RouteId) => {
    setActiveRoute(route);
    if (typeof window !== 'undefined') {
      const nextHash = route === 'home' ? '' : `#/${route}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash || window.location.pathname);
      }
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveRoute(getInitialRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  const handleDownloadBrief = useCallback(() => {
    const md = generateVerifiedBriefMarkdown();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'telangana-hmis-verified-brief.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, []);

  return (
    <Layout
      activeRoute={activeRoute}
      onNavigate={navigate}
      motionEnabled={motionEnabled}
      systemReducedMotion={systemReducedMotion}
      onToggleMotion={toggleMotion}
      onDownloadBrief={handleDownloadBrief}
    >
      {activeRoute === 'home' && (
        <HomePage motionEnabled={motionEnabled} onNavigate={navigate} />
      )}
      {activeRoute === 'case-study' && <CaseStudyPage motionEnabled={motionEnabled} />}
      {activeRoute === 'methods' && <MethodsPage motionEnabled={motionEnabled} />}
      {activeRoute === 'results' && <ResultsPage motionEnabled={motionEnabled} />}
      {activeRoute === 'resources' && <ResourcesPage motionEnabled={motionEnabled} />}
      {activeRoute === 'sources' && <SourcesPage motionEnabled={motionEnabled} />}
    </Layout>
  );
}
