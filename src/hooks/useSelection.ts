import { useMemo, useState } from 'react'

export function useSelection(ids: number[]) {
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [lastSelectedId, setLastSelectedId] = useState<number | null>(null)

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds])

  function toggleSingle(id: number) {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
    setLastSelectedId(id)
  }

  function selectRange(id: number) {
    if (!lastSelectedId) {
      toggleSingle(id)
      return
    }

    const start = ids.indexOf(lastSelectedId)
    const end = ids.indexOf(id)
    if (start === -1 || end === -1) {
      toggleSingle(id)
      return
    }

    const [from, to] = start < end ? [start, end] : [end, start]
    const newIds = ids.slice(from, to + 1)
    setSelectedIds((current) => Array.from(new Set([...current, ...newIds])))
  }

  function onSelect(id: number, useRange = false) {
    if (useRange) {
      selectRange(id)
      return
    }
    toggleSingle(id)
  }

  function clearSelection() {
    setSelectedIds([])
    setLastSelectedId(null)
  }

  return {
    selectedIds,
    selectedSet,
    onSelect,
    clearSelection,
  }
}
