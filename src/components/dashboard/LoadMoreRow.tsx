import Loader from '../ui/Loader'

export default function LoadMoreRow() {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-slate-300 bg-white/70 p-4">
      <Loader label="Loading more words..." />
    </div>
  )
}
