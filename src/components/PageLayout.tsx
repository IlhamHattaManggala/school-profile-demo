import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import StructuredData from './StructuredData';

interface PageLayoutProps {
  children: ReactNode;
}

export default function PageLayout({ children }: PageLayoutProps) {
  useDocumentTitle();
  
  return (
    <div className="min-h-screen flex flex-col">
      <StructuredData />
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}

