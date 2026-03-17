import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppDataProvider } from './context/AppDataContext';
import Layout from './components/Layout/Layout';
import HomePage from './pages/HomePage';
import UserPage from './pages/UserPage';

const App: React.FC = () => (
  <BrowserRouter>
    <AppDataProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="users/:userId" element={<UserPage />} />
        </Route>
      </Routes>
    </AppDataProvider>
  </BrowserRouter>
);

export default App;
