import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import store from './redux/store.js'; // Import store
import { Provider } from 'react-redux'; // Import Provider

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}> {/* Provider দিয়ে র‍্যাপ করা হলো */}
       <App />
    </Provider>
  </React.StrictMode>,
)