import { useEffect } from 'react';
import '@/pages/home/home.css';
import SiteNav from '@/components/feature/SiteNav';
import VisitFooter from '@/pages/home/components/VisitFooter';
import StoryHero from './components/StoryHero';
import Philosophy from './components/Philosophy';
import Process from './components/Process';
import Shared from './components/Shared';

export default function StoryPage() {
  useEffect(() => {
    document.title = 'ものがたり｜FOLD. 手しごとのパンと菓子';
    document.querySelector('meta[name="description"]')?.setAttribute('content', 'FOLD.のものがたり。手で折り、休ませ、焼く。小さなベーカリーで、時間をかけて作るクロワッサンとパンについて。');
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="fold-home">
      <SiteNav />
      <main>
        <StoryHero />
        <Philosophy />
        <Process />
        <Shared />
        <VisitFooter showVisit={false} />
      </main>
    </div>
  );
}