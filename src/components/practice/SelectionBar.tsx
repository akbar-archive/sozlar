export default function SelectionBar({ selectedCount }: { selectedCount: number }) {
  return (
    <div className="mb-4 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm text-blue-800">
      Selected words for practice: {selectedCount}
    </div>
  )
}
