import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PartnerLogos } from './components/PartnerLogos';
import { SolutionsPillBanners } from './components/SolutionsPillBanners';
import { SegmentCasesSection } from './components/SegmentCasesSection';
import { SolutionsGrid } from './components/SolutionsGrid';
import { BeforeAfterComparison } from './components/BeforeAfterComparison';
import { HumanInTheLoop } from './components/HumanInTheLoop';
import { CustomerStories } from './components/CustomerStories';
import { SecurityAndCompliance } from './components/SecurityAndCompliance';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SolutionPage } from './components/SolutionPage';
import { NotFoundPage } from './components/NotFoundPage';
import { isInstitutionalKind, renderInstitutionalPage } from './pages/institutional';
import { BlogIndexPage, BlogPostPage } from './pages/blog';
import { ToolPage } from './pages/tools';
import { ComparisonPage } from './pages/comparisons';
import { IntegrationPage } from './pages/integrations';
import { BLOG_BY_SLUG, BLOG_POSTS } from './content/blog/posts';
import { ROUTES } from './config/routes';
import { ENTITY_CONFIG } from './config/entity';
import { initAttribution, initGa4, updatePillarInterest } from './lib/attribution';

interface AppProps {
  initialPath?: string;
}

export function App({ initialPath }: AppProps) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return initialPath.replace(/\/+$/, '') || '/';
    if (typeof window !== 'undefined') {
      return window.location.pathname.replace(/\/+$/, '') || '/';
    }
    return '/';
  });

  const [contactNotes, setContactNotes] = useState<string>('');
  const [selectedPillar, setSelectedPillar] = useState<string | undefined>(undefined);

  useEffect(() => {
    // 1. Inicializa atribuição de primeiro toque, UTMs e GA4 no cliente
    const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
    const routeMeta = ROUTES[normalizedPath];
    initAttribution(routeMeta?.pillarKey);
    initGa4(ENTITY_CONFIG.gaMeasurementId);

    // 2. Canonicalização estrita no cliente: remove ?utm_*, ?fbclid=, ?gclid= em rotas válidas e omite em 404
    try {
      const existingCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (normalizedPath !== '/404' && (normalizedPath === '/' || Boolean(routeMeta))) {
        const hostname = window.location.hostname.toLowerCase();
        const canonicalOrigin =
          hostname === 'metrys.com.br' || hostname === 'www.metrys.com.br'
            ? ENTITY_CONFIG.domain
            : window.location.origin;
        const cleanCanonicalHref = `${canonicalOrigin}${normalizedPath}`;
        let canonicalEl = existingCanonical;
        if (!canonicalEl) {
          canonicalEl = document.createElement('link');
          canonicalEl.setAttribute('rel', 'canonical');
          document.head.appendChild(canonicalEl);
        }
        canonicalEl.setAttribute('href', cleanCanonicalHref);
      } else if (existingCanonical) {
        existingCanonical.remove();
      }
    } catch {
      // Ignora erro em ambientes restritos
    }

    // 3. Listener para navegação por histórico do navegador (popstate)
    const handlePopState = () => {
      setCurrentPath(window.location.pathname.replace(/\/+$/, '') || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const scrollToContact = () => {
    const formCard = document.getElementById('formulario');
    const targetEl = formCard || document.getElementById('contato');

    if (targetEl) {
      const navbarOffset = 75;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });

      setTimeout(() => {
        const input = targetEl.querySelector<HTMLInputElement>('input[type="text"], input');
        input?.focus({ preventScroll: true });
      }, 450);
    } else if (typeof window !== 'undefined') {
      window.location.assign('/#formulario');
    }
  };

  const handleSelectSolution = (solutionId: string) => {
    const solutionMap: Record<string, string> = {
      crm: 'METRYS CRM (Gestão comercial)',
      ai: 'METRYS AI (Agentes inteligentes)',
      flow: 'METRYS Automações (Automações e integrações)',
      systems: 'METRYS Sob Medida (Desenvolvimento de sistemas)',
    };

    updatePillarInterest(solutionId);
    setSelectedPillar(solutionId);

    if (solutionId === 'all') {
      setContactNotes('Gostaria de entender a implantação unificada do ecossistema completo.');
    } else if (solutionMap[solutionId]) {
      setContactNotes(`Interesse prioritário no módulo ${solutionMap[solutionId]}.`);
    }

    scrollToContact();
  };

  const currentRoute = ROUTES[currentPath];

  // Roteamento: Caso rota seja 404 ou desconhecida
  if (currentPath === '/404' || !currentRoute || currentRoute.kind === 'not-found') {
    return (
      <>
        <Toaster position="top-right" theme="light" richColors />
        <NotFoundPage />
      </>
    );
  }

  // Roteamento: Páginas de Solução (/solucoes/*)
  if (currentRoute.kind === 'solution') {
    return (
      <>
        <Toaster position="top-right" theme="light" richColors />
        <SolutionPage meta={currentRoute} onOpenContact={scrollToContact} />
      </>
    );
  }

  // Roteamento: Páginas Institucionais, Segurança e Jurídico (R1)
  if (isInstitutionalKind(currentRoute.kind)) {
    return (
      <>
        <Toaster position="top-right" theme="light" richColors />
        {renderInstitutionalPage(currentRoute, scrollToContact)}
      </>
    );
  }

  // Roteamento: Hub Editorial (/blog)
  if (currentRoute.kind === 'blog-index') {
    return (
      <>
        <Toaster position="top-right" theme="light" richColors />
        <BlogIndexPage meta={currentRoute} posts={BLOG_POSTS} onOpenContact={scrollToContact} />
      </>
    );
  }

  // Roteamento: Artigos Técnicos (/blog/:slug)
  if (currentRoute.kind === 'blog-post') {
    const blogPost = currentRoute.blogSlug ? BLOG_BY_SLUG[currentRoute.blogSlug] : undefined;
    if (!blogPost) {
      return (
        <>
          <Toaster position="top-right" theme="light" richColors />
          <NotFoundPage />
        </>
      );
    }
    return (
      <>
        <Toaster position="top-right" theme="light" richColors />
        <BlogPostPage post={blogPost} meta={currentRoute} onOpenContact={scrollToContact} />
      </>
    );
  }

  // Roteamento: Ferramentas Interativas (/ferramentas/*)
  if (currentRoute.kind === 'tool') {
    return (
      <>
        <Toaster position="top-right" theme="light" richColors />
        <ToolPage meta={currentRoute} />
      </>
    );
  }

  // Roteamento: Comparativos Técnicos B2B (/comparativos/*)
  if (currentRoute.kind === 'comparison') {
    return (
      <>
        <Toaster position="top-right" theme="light" richColors />
        <ComparisonPage meta={currentRoute} />
      </>
    );
  }

  // Roteamento: Integrações ERP Dedicadas (/integracoes/*)
  if (currentRoute.kind === 'integration') {
    return (
      <>
        <Toaster position="top-right" theme="light" richColors />
        <IntegrationPage meta={currentRoute} />
      </>
    );
  }

  // Rota padrão: Homepage com o ecossistema completo
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0A1128] flex flex-col font-sans selection:bg-[#0A1128] selection:text-white">
      {/* Sonner Toast Provider */}
      <Toaster position="top-right" theme="light" richColors />

      {/* Navigation */}
      <Navbar onOpenContact={scrollToContact} currentPath={currentPath} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onOpenContact={scrollToContact}
          onPillarSelect={handleSelectSolution}
        />

        {/* 2. Os 4 Banners Horizontais de Solução com links semânticos crawlables */}
        <SolutionsPillBanners onSelectSolution={handleSelectSolution} />

        {/* 2b. Partner Logos Ticker — Social Proof Infinite Marquee */}
        <PartnerLogos />

        {/* 3. Casos Setoriais: Resultados Reais para Empresas Reais (Construção, Saúde, Comércio) */}
        <SegmentCasesSection onCtaClick={scrollToContact} />

        {/* 4. Detalhamento Interativo dos 4 Pilares METRYS (CRM, AI, Flow, Systems) */}
        <SolutionsGrid onSelectSolution={handleSelectSolution} />

        {/* 5. Comparativo Antes vs Depois (Realidade da Empresa - Tier B CDC/CONAR) */}
        <BeforeAfterComparison onCtaClick={scrollToContact} />

        {/* 6. Parceria Humana & Implantação Assistida */}
        <HumanInTheLoop />

        {/* 7. Casos Reais de Sucesso com Pessoas & Métricas */}
        <CustomerStories />

        {/* 8. Segurança, LGPD & Blindagem de Dados */}
        <SecurityAndCompliance />

        {/* 9. Perguntas Frequentes (Desmistificando a IA) */}
        <FaqSection />

        {/* 10. Formulário de Agendamento Comercial & Contato */}
        <ContactSection initialNotes={contactNotes} pillarInterest={selectedPillar} />
      </main>

      {/* Footer */}
      <Footer currentPath={currentPath} />
    </div>
  );
}

export default App;
