import React from 'react'
import { createRoot } from 'react-dom/client'
// import App from './ClassComponent/App'
import App from './FunctionalComponent/App'

const root = createRoot(document.getElementById('root'))

root.render(
    <App/>

)