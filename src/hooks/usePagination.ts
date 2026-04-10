import { useMemo, useState } from 'react'

export function usePagination(initialSize = 20) {
  const [page, setPage] = useState(0)
  const [size] = useState(initialSize)

  const range = useMemo(() => {
    const from = page * size
    const to = from + size - 1
    return { from, to }
  }, [page, size])

  function nextPage() {
    setPage((prev) => prev + 1)
  }

  function reset() {
    setPage(0)
  }

  return {
    page,
    size,
    range,
    nextPage,
    reset,
  }
}
