import { useState } from "react";
"use client";

export default function Posts() {
  const [posts, setPosts] = useState([]);

  return (
    <div className="flex flex-col gap-9">
      <h1>글 목록</h1>
      <ul>
        {
          posts.map((p:any) => (
            <li key={p.id}>
              {p.id} : {p.title}
            </li>
          ))
        }
      </ul>
    </div>
  );
}