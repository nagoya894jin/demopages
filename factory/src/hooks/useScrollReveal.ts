import { useEffect, useRef } from 'react';

/**
 * useScrollReveal
 * 対象要素内の `.js-in-view` 要素を IntersectionObserver で監視し、
 * ビューポートに入ったら `is-in-view` クラスを順番に付与する。
 *
 * @param threshold - 発火閾値（0〜1）デフォルト 0.12
 * @param stagger   - 各要素の遅延ステップ (ms) デフォルト 120
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  threshold = 0.12,
  stagger = 120,
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    // 既に is-in-view が付いている要素はスキップ
    const targets = Array.from(
      root.querySelectorAll<HTMLElement>(
        '.js-in-view:not(.is-in-view), .js-in-view-slide-right:not(.is-in-view)'
      )
    );

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          // root 要素そのものが観察対象
          targets.forEach((node, i) => {
            const delay = i * stagger;
            setTimeout(() => {
              node.classList.add('is-in-view');
            }, delay);
          });

          observer.disconnect();
        });
      },
      { threshold }
    );

    observer.observe(root);

    return () => observer.disconnect();
  }, [threshold, stagger]);

  return ref;
}