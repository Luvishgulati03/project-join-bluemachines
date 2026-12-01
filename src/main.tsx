import React from 'react';
import ReactDOM from 'react-dom/client';
import {HashRouter} from 'react-router-dom';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/inter-tight';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@xyflow/react/dist/style.css';
import './styles/tokens.css';
import './styles/app.css';
import './styles/mock.css';
import App from './App';
import ProgressProvider from './state/ProgressProvider';

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><HashRouter><ProgressProvider><App/></ProgressProvider></HashRouter></React.StrictMode>);
