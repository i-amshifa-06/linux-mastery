import { lazy, Suspense, useEffect, useState } from 'react';
import { PresentationDeck } from './components/PresentationDeck';
import { slides } from './data/slides';

const MobileRemote = lazy(() => import('./components/MobileRemote'));

function isRemoteRoute(): boolean {
  const path = window.location.pathname.toLowerCase();
  return path === '/remote' || path === '/remote/';
}

export function App() {
  const [onRemoteRoute, setOnRemoteRoute] = useState<boolean>(isRemoteRoute);

  useEffect(() => {
    const handlePopState = () => {
      setOnRemoteRoute(isRemoteRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (onRemoteRoute) {
    return (
      <Suspense
        fallback={
          <div className="h-screen w-screen bg-[#080B12] flex items-center justify-center text-xs font-mono-code text-[#00E5FF]">
            Loading Remote Controller...
          </div>
        }
      >
        <MobileRemote slides={slides} />
      </Suspense>
    );
  }

  return <PresentationDeck slides={slides} />;
}

export default App;
