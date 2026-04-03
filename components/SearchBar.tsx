'use client'
import { useState } from 'react'

interface SearchBarProps {
  onSearch: (city: string) => void
  loading: boolean
}

export default function SearchBar({ onSearch, loading }: SearchBarProps) {
  const [value, setValue] = useState('')

  function handleSubmit() {
    if (value.trim()) onSearch(value.trim())
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="flex gap-3 w-full">
      <input
        type="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        aria-label="City name"
        placeholder="Search for a city..."
        className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400 flex-1"
      />
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-blue-500 hover:bg-blue-400 disabled:opacity-50 text-white rounded-xl px-5 py-3 font-semibold transition"
      >
        {loading ? '⏳' : 'Search'}
      </button>
    </div>
  )
}
