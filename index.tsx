import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

// Links from before the site had real pages.
const moved: Record<string, string> = { '#contact': '/contact', '#standup': '/videos' };
const forward = () => { const to = location.pathname === '/' && moved[location.hash]; if (to) location.replace(to); };
forward();
addEventListener('hashchange', forward);

const root = document.getElementById('root')!;
const app = <React.StrictMode><App path={root.dataset.page || location.pathname} /></React.StrictMode>;
root.firstElementChild ? hydrateRoot(root, app) : createRoot(root).render(app);
