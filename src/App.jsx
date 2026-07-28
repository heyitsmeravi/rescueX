import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { IoTProvider } from './context/IoTContext';
import AppRoutes from './routes/AppRoutes';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <IoTProvider>
          <AppRoutes />
        </IoTProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
