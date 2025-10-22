export default function FileCard({ file, apiBase }) {
  const url = `${apiBase}${file.path}`;
  const uploaded = file.uploadedAt ? new Date(file.uploadedAt).toLocaleString() : "—";

  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
        {file.type === "image" ? (
          <img className="h-full w-full object-cover" src={url} alt={file.filename} loading="lazy" />
        ) : (
          <iframe className="h-full w-full" title={file.filename} src={url} />
        )}
      </div>

      <div className="p-3 text-sm">
        <div className="flex items-center justify-between">
          <span className="font-medium truncate max-w-[70%]" title={file.filename}>{file.filename}</span>
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700">{file.type}</span>
        </div>

        <div className="mt-2 grid gap-1 text-gray-600">
          <div className="truncate"><span className="text-gray-500">Sender:</span> {file.sender || "Unknown"}</div>
          <div className="truncate"><span className="text-gray-500">Date:</span> {uploaded}</div>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <a href={url} download className="inline-flex items-center rounded-lg border border-gray-300 px-2.5 py-1 text-xs hover:bg-gray-100">
            Download
          </a>
          <a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-lg border border-gray-300 px-2.5 py-1 text-xs hover:bg-gray-100">
            Open
          </a>
        </div>
      </div>
    </article>
  );
}
