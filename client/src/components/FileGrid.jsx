import FileCard from "./FileCard";

export default function FileGrid({ files, apiBase }) {
  if (!files?.length) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-6 text-center">
        <h2 className="text-lg font-medium">No files yet</h2>
        <p className="text-gray-500 mt-1">
          Send an image or PDF to your Telegram bot and click <b>Refresh</b>.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {files.map((f, i) => (
        <FileCard key={`${f.filename}-${i}`} file={f} apiBase={apiBase} />
      ))}
    </div>
  );
}

