"use client";

import { useState } from "react";
import { Comment } from "@/lib/types";

export function CommentThread({
  comments,
  onAddComment,
}: {
  comments: Comment[];
  onAddComment: (commentText: string) => Promise<void> | void;
}) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!text.trim()) {
      setError("Please enter a comment before submitting.");
      return;
    }

    setLoading(true);
    await onAddComment(text.trim());
    setText("");
    setLoading(false);
  };

  return (
    <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">Comments</h2>
          <p className="text-sm text-slate-500">Keep the conversation organized and add notes to the ticket.</p>
        </div>
      </div>

      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
            No comments yet. Leave the first note to help collaborators follow the update.
          </p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between gap-4 text-sm text-slate-500">
                <span>{comment.author}</span>
                <span>{new Date(comment.createdAt).toLocaleString()}</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-700">{comment.text}</p>
            </div>
          ))
        )}
      </div>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <label className="block text-sm font-semibold text-slate-900" htmlFor="commentText">
          Add a comment
        </label>
        <textarea
          id="commentText"
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          rows={4}
          placeholder="Write your update here"
          disabled={loading}
        />

        {error ? <p className="text-sm text-red-600">{error}</p> : null}

        <button
          type="submit"
          className="inline-flex items-center rounded-3xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={loading}
        >
          {loading ? "Posting..." : "Add Comment"}
        </button>
      </form>
    </div>
  );
}
