import React from 'react';
import AppRoutes from './routes/Routes';
import { LanguageProvider } from './context/LanguageContext';


const App = () => {
  return (
    <LanguageProvider>
      <AppRoutes />
    </LanguageProvider>
  );
};

export default App;
