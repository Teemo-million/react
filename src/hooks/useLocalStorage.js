import { useState, useEffect, useCallback } from 'react'

/**
 * localStorage 存储 hook，带降级方案
 * 数据变化时自动持久化
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (err) {
      console.warn(`localStorage 读取失败 (${key}):`, err)
      return initialValue
    }
  })

  const setValue = useCallback((value) => {
    try {
      setStoredValue(prevValue => {
        const newValue = value instanceof Function ? value(prevValue) : value
        try {
          window.localStorage.setItem(key, JSON.stringify(newValue))
        } catch (err) {
          console.warn(`localStorage 写入失败 (${key}):`, err)
        }
        return newValue
      })
    } catch (err) {
      console.warn(`setState 失败 (${key}):`, err)
    }
  }, [key])

  return [storedValue, setValue]
}
