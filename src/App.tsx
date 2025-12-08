import React from 'react';
import Routes from './Routes';
import { CurrencyProvider } from './context/CurrencyContext';

const App: React.FC = () => {
  return (
    <CurrencyProvider>
      <Routes />
    </CurrencyProvider>
  );
};

export default App;
