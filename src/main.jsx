import ReactDOM from 'react-dom/client';
import App from './App';
// Self-hosted fonts: no render-blocking request to Google, cached with the build
import '@fontsource/red-hat-display/900.css';
import '@fontsource/red-hat-text/400.css';
import '@fontsource/red-hat-text/500.css';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
