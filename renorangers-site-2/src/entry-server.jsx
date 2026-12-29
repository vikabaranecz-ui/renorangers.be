// Build-time only: renders the real page content to HTML, so Google and AI crawlers
// that do not run JavaScript can read it. The browser still renders the app itself.
import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
}
