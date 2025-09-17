import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import 'stream-chat-react/dist/css/v2/index.css';
import './index.css';
import App from './App.jsx';
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';


const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <QueryClientProvider client= {queryClient}>
      <App />
    </QueryClientProvider>
      
    </BrowserRouter>
    
  </StrictMode>,
);

// The root is the entry point for your React application into the browser's HTML DOM

/*
The browser loads index.html.

It encounters the <div id="root"></div>. At this point, it's just an empty div.

It then encounters the <script type="module" src="/src/main.jsx"></script>. This tells the browser to load and execute your JavaScript bundle.

Inside main.jsx:

document.getElementById('root') finds that empty div in the HTML.

ReactDOM.createRoot() creates a React root and attaches itself to that div.

root.render(<App />) then instructs React to take your App component (and all its child components) and insert their rendered HTML structure inside that <div id="root"></div>.
*/