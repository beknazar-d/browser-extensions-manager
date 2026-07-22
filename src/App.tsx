
import './App.css'
import data from './data/data.json'
import { useState,useEffect } from 'react'
import type { Extension, Filter, Theme } from './types/extensions'
import ExtensionCard from './components/ExtensionCard'

function App() {
  const [extensions, setExtensions] = useState<Extension[]>(data)
  const [filter, setFilter] = useState<Filter>('all')
  const [dark, setDark] = useState<Theme>('light')

  useEffect(()=>{
    document.body.dataset.theme = dark
  },[dark])

  function toggleExtension(id: string) {
    setExtensions(prev =>
      prev.map(item =>
        item.id === id ? { ...item, isActive: !item.isActive } : item
      )
    )
  }

  function removeExtension(id: string) {
    setExtensions(prev => prev.filter(item => item.id !== id))
  }

  const filteredExtensions: Extension[] = (() => {
    switch (filter) {
      case 'active':
        return extensions.filter(extension => extension.isActive)
      case 'inactive':
        return extensions.filter(extension => extension.isActive === false)
      case 'all':
      default:
        return extensions
    }
  })()

  return (
    <div>
      <header className="app-header">
        <div className="app-header__brand">
          <img src="/assets/images/logo.svg" alt="logo" />
        </div>
        <button onClick={() => {
          setDark(dark === 'light' ? 'dark' : 'light')
        }} className="theme-toggle">🌙</button>
      </header>

      <div className="list-header">
        <h1>Extensions List</h1>
        <div className="filter-bar">
          <button
            onClick={() => setFilter('all')}
            className={filter === 'all' ? 'filter-btn filter-btn--active' : 'filter-btn'}
          >
            All
          </button>
          <button
            onClick={() => setFilter('active')}
            className={filter === 'active' ? 'filter-btn filter-btn--active' : 'filter-btn'}
          >
            Active
          </button>
          <button
            onClick={() => setFilter('inactive')}
            className={filter === 'inactive' ? 'filter-btn filter-btn--active' : 'filter-btn'}
          >
            Inactive
          </button>
        </div>
      </div>

      <div className="extensions-grid">
        {filteredExtensions.map(item => (
          <ExtensionCard
            key={item.id}
            extension={item}
            onRemove={removeExtension}
            onToggle={toggleExtension}
          />
        ))}
      </div>
    </div>
  )
}

export default App
