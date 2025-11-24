import { createRoot } from 'react-dom/client';
import MainLayout from './Layout/MainLayout.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './css/global.module.css';
import { Provider } from 'react-redux';
import { store } from './store/index.js';
createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <MainLayout />
  </Provider>
);
