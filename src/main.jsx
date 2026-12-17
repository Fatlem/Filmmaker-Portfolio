import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/libre-caslon-display/index.css';
import '@fontsource-variable/instrument-sans/index.css';
import './styles/base.css';
import './styles/home.css';
import './styles/pages.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>);
