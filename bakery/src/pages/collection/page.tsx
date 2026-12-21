import { useEffect, useMemo, useState } from 'react';
import '@/pages/home/home.css';
import SiteNav from '@/components/feature/SiteNav';
import VisitFooter from '@/pages/home/components/VisitFooter';
import { products, productCategories } from '@/mocks/products';
import CollectionOpening from './components/CollectionOpening';
import CategoryFilter from './components/CategoryFilter';
import CollectionGrid from './components/CollectionGrid';

export default function CollectionPage() {
  const [active, setActive] = useState('All');

  useEffect(() => {
    document.title = 'コレクション｜FOLD. 手しごとのパンと菓子';
    document.querySelector('meta[name="description"]')?.setAttribute('content', 'FOLD.のコレクション。手折りクロワッサン、焼き菓子、天然酵母のパン、季節の焼き菓子を少量ずつ。すべて店頭受け取りです。');
    window.scrollTo(0, 0);
  }, []);

  const options = useMemo(
    () => [
      { key: 'All', label: 'すべて', count: products.length },
      ...productCategories.map((c) => ({ key: c, label: c, count: products.filter((p) => p.category === c).length })),
    ],
    [],
  );
  const items = useMemo(() => (active === 'All' ? products : products.filter((p) => p.category === active)), [active]);

  return (
    <div className="fold-home">
      <SiteNav />
      <main>
        <CollectionOpening count={products.length} />
        <CategoryFilter options={options} active={active} onChange={setActive} />
        <CollectionGrid key={active} items={items} />
        <VisitFooter />
      </main>
    </div>
  );
}