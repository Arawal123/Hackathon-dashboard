'use client'
import { useEffect } from 'react'

export default function SWRegister() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      // Register relative to current path so it works on GitHub Pages subpaths
      navigator.serviceWorker.register('sw.js', { scope: './' }).catch(console.error);
    }
  }, []);
  return null;
}
