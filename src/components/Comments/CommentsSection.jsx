import React, { useState } from "react";
import CommentItem from "./CommentItem";
import CommentForm from "./CommentForm";

/**
 * "Comments" section: renders existing comments and lets the user add one.
 * @param {{ initialComments: object[] }} props
 */
export default function CommentsSection({ initialComments = [] }) {
  const [comments, setComments] = useState(initialComments);

  function addComment(text) {
    setComments((prev) => [
      ...prev,
      {
        id: `local-${prev.length + 1}`,
        name: "You",
        date: "Just now",
        avatar: "https://i.pravatar.cc/100?img=68",
        text,
      },
    ]);
  }

  return (
    <section>
      <h2 className="text-2xl font-bold text-gray-900">Comments</h2>
      <div className="mt-2">
        {comments.map((comment) => (
          <CommentItem key={comment.id} {...comment} />
        ))}
      </div>
      <CommentForm onSubmit={addComment} />
    </section>
  );
}
