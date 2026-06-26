"use client";
import { useState } from "react";

export default function UploadPanel() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle');
  const [uploadedUrl, setUploadedUrl] = useState('');

  const handleFile = (e) => setFile(e.target.files[0]);

  const upload = async () => {
    if (!file) return;
    setStatus('signing');

    const res = await fetch('/api/upload/sign', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename: file.name, contentType: file.type }),
    });

    if (!res.ok) {
      setStatus('error-sign');
      return;
    }

    const { url, key } = await res.json();
    setStatus('uploading');

    const put = await fetch(url, { method: 'PUT', body: file, headers: { 'Content-Type': file.type } });
    if (!put.ok) {
      setStatus('error-upload');
      return;
    }

    setStatus('done');
    const defaultBase = process.env.NEXT_PUBLIC_S3_BASE_URL || '';
    const publicUrl = defaultBase
      ? `${defaultBase}/${key}`.replace(/([^:]:)\/\//g, '$1/')
      : key;
    setUploadedUrl(publicUrl);

    // Save metadata to local videos DB
    try {
      await fetch('/api/videos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: file.name, contentType: file.type, key, url: publicUrl }),
      });
    } catch (err) {
      console.error('save metadata failed', err);
    }
    // Track analytics event
    try {
      await fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event: 'upload', filename: file.name, key }),
      });
    } catch (e) {
      // ignore
    }
  };

  return (
    <div className="max-w-3xl mx-auto my-8 p-4 rounded-lg border border-zinc-800 bg-black/60">
      <h3 className="text-lg font-semibold text-white mb-2">Upload Test (S3 presign)</h3>
      <p className="text-sm text-zinc-400 mb-4">Use this panel to test direct uploads to your S3-compatible bucket.</p>
      <div className="flex gap-3 items-center">
        <input type="file" onChange={handleFile} />
        <button onClick={upload} className="rounded bg-purple-600 px-4 py-2 text-white">Upload</button>
      </div>
      <div className="mt-3 text-sm text-zinc-300">Status: {status}</div>
      {uploadedUrl && (
        <div className="mt-2">
          <a href={uploadedUrl} target="_blank" rel="noreferrer" className="text-purple-300 hover:underline">Open uploaded file</a>
        </div>
      )}
    </div>
  );
}

