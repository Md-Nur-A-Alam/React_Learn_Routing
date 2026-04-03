import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Root/Root.jsx';
import Hero from './components/Hero/Hero.jsx';
import Blog from './components/Blog/Blog.jsx';
import Contacts from './components/Contacts/Contacts.jsx';
import Settings from './components/Settings/Settings.jsx';


const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {index: true, Component: Hero},
      {path: "blog", Component: Blog},
      {path: "contact", Component: Contacts},
      {path: "settings", Component: Settings}
    ]
  }
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
