import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import {BrowserRouter, Route, Routes} from "react-router-dom";
import PlayerList from "./pages/PlayerList";
import 'bootstrap-css-only/css/bootstrap.min.css';

import {CookiesProvider} from "react-cookie";
import NavigationBar from "./components/NavigationBar";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
      <CookiesProvider>
      <BrowserRouter forceReload>
          <NavigationBar />
          {/* Routes */}
          <Routes>
              <Route path="/" element={<App />} />
              <Route path="/playerlist/:sheetId" element={<PlayerList />} />
          </Routes>
      </BrowserRouter>
      </CookiesProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
