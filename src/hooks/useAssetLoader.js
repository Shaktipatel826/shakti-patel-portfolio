import { useEffect, useState } from 'react';

/**
 * Tracks real browser asset readiness:
 * 1. DOM document load completion
 * 2. Webfont readiness (document.fonts.ready)
 * 3. Preloading core 3D/runtime chunks + configured image assets (if present)
 * No fake interval timer — progress advances strictly as real tasks settle.
 */
export function useAssetLoader(imageUrls = []) {
  const [state, setState] = useState({
    progress: 0,
    phaseLabel: 'INITIALIZING CORE MODULES',
    isReady: false,
  });

  useEffect(() => {
    let cancelled = false;

    const tasks = [
      {
        label: 'SYNCING DOCUMENT SHELL',
        run: () =>
          new Promise((resolve) => {
            if (document.readyState === 'complete' || document.readyState === 'interactive') {
              resolve();
              return;
            }
            const onReady = () => {
              document.removeEventListener('DOMContentLoaded', onReady);
              resolve();
            };
            document.addEventListener('DOMContentLoaded', onReady);
          }),
      },
      {
        label: 'LOADING HUD TYPOGRAPHY',
        run: () => {
          if (!document.fonts?.ready) return Promise.resolve();
          // Race with a generous 3s safety timeout only if offline font CDN stalls,
          // while still resolving immediately when real fonts finish loading.
          return Promise.race([
            document.fonts.ready,
            new Promise((resolve) => setTimeout(resolve, 3000)),
          ]);
        },
      },
      {
        label: 'WARMING WEBGL ENGINE',
        run: () => import('three').then(() => undefined).catch(() => undefined),
      },
      {
        label: 'WARMING 3D SCENE GRAPH',
        run: () => import('@react-three/fiber').then(() => undefined).catch(() => undefined),
      },
      ...imageUrls.map((url) => ({
        label: 'SYNCING VISUAL ASSETS',
        run: () =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve();
            img.onerror = () => resolve();
            img.src = url;
          }),
      })),
    ];

    const total = tasks.length;
    let completed = 0;

    const update = (label) => {
      if (cancelled) return;
      const pct = Math.min(100, Math.round((completed / total) * 100));
      setState({
        progress: pct,
        phaseLabel: pct >= 100 ? 'SYSTEM.SYNC COMPLETE' : label,
        isReady: pct >= 100,
      });
    };

    update(tasks[0]?.label || 'INITIALIZING');

    tasks.forEach((task) => {
      Promise.resolve()
        .then(() => task.run())
        .finally(() => {
          completed += 1;
          update(task.label);
        });
    });

    return () => {
      cancelled = true;
    };
  }, [imageUrls]);

  return state;
}
