import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import store from './redux/store.js'; 
import { Provider } from 'react-redux'; 

// ১. গুগল প্রোভাইডার ইম্পোর্ট করা হলো
import { GoogleOAuthProvider } from '@react-oauth/google';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* ২. GoogleOAuthProvider দিয়ে পুরো অ্যাপ র‍্যাপ করা হলো */}
    <GoogleOAuthProvider clientId="201802918426-2t3co52c2blubffep0gu6cokgigsb5mr.apps.googleusercontent.com">
        <Provider store={store}>
           <App />
        </Provider>
    </GoogleOAuthProvider>
  </React.StrictMode>,
)