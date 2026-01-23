import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { lib1Function } from '@thdk/lib-1';

const App = () => {
  return (
    <div>
      <h1>Hello Vite + React!</h1>
      <p>Using lib-1: {lib1Function()}</p>
    </div>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

