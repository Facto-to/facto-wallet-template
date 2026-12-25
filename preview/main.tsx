import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import Wallet from '../src/wallet.canvas.tsx';

createRoot(document.getElementById('root')!).render(createElement(Wallet));
