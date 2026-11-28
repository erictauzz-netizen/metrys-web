import { createElement, type ComponentType, type ReactNode } from 'react';
import type { PageKind, RouteMeta } from '../../config/routes';
import { InstitutionalLayout } from './InstitutionalLayout';
import { SegurancaLgpdPage } from './SegurancaLgpdPage';
import { SobrePage } from './SobrePage';
import { CasosPage } from './CasosPage';
import { PrivacidadePage } from './PrivacidadePage';
import { TermosPage } from './TermosPage';

export {
  InstitutionalLayout,
  SegurancaLgpdPage,
  SobrePage,
  CasosPage,
  PrivacidadePage,
  TermosPage,
};

export type InstitutionalKind = Extract<
  PageKind,
  'seguranca-lgpd' | 'sobre' | 'casos' | 'privacidade' | 'termos'
>;

export interface InstitutionalPageProps {
  meta?: RouteMeta;
  onOpenContact?: () => void;
}

export const INSTITUTIONAL_KINDS: ReadonlySet<PageKind> = new Set<InstitutionalKind>([
  'seguranca-lgpd',
  'sobre',
  'casos',
  'privacidade',
  'termos',
]);

export function isInstitutionalKind(kind: PageKind): kind is InstitutionalKind {
  return INSTITUTIONAL_KINDS.has(kind);
}

export const INSTITUTIONAL_PAGES: Record<InstitutionalKind, ComponentType<InstitutionalPageProps>> = {
  'seguranca-lgpd': SegurancaLgpdPage,
  sobre: SobrePage,
  casos: CasosPage,
  privacidade: PrivacidadePage,
  termos: TermosPage,
};

export function renderInstitutionalPage(
  meta: RouteMeta,
  onOpenContact?: () => void
): ReactNode {
  if (!isInstitutionalKind(meta.kind)) {
    return null;
  }
  const PageComponent = INSTITUTIONAL_PAGES[meta.kind];
  return createElement(PageComponent, { meta, onOpenContact });
}
