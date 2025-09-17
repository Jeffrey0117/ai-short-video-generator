"use client";
// ...existing code...

import React, { useState, useRef } from "react";

type ResultType = {
  word: string;
  chinese: string;
  example: string;
  translation: string;
  videoUrl: string;
};

export default function GeneratorPage() {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSubmit(e as any);
    }
  };
  const [word, setWord] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ResultType | null>(null);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!word.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("http://localhost:5002/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word }),
      });
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError("產生失敗，請稍後再試");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: 500,
        margin: "60px auto",
        padding: 24,
        background: "#fff",
        borderRadius: 12,
        boxShadow: "0 2px 16px #0001",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 32 }}>
        AI 單字例句影片產生器
      </h2>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 32,
          gap: 8,
        }}
      >
        <div style={{ position: "relative", flex: 1 }}>
          <input
            ref={inputRef}
            type="text"
            value={word}
            onChange={(e) => setWord(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="請輸入英文單字..."
            style={{
              fontSize: 22,
              padding: "12px 44px 12px 16px",
              width: "100%",
              borderRadius: 24,
              border: "1.5px solid #bbb",
              outline: "none",
            }}
            required
            disabled={loading}
          />
          <span
            style={{
              position: "absolute",
              right: 16,
              top: "50%",
              transform: "translateY(-50%)",
              color: "#888",
              pointerEvents: "none",
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
        </div>
        <button
          type="submit"
          style={{
            fontSize: 20,
            padding: "10px 24px",
            borderRadius: 24,
            background: "#0070f3",
            color: "#fff",
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
          }}
          disabled={loading}
        >
          搜尋
        </button>
      </form>
      {loading && (
        <div style={{ textAlign: "center", margin: "32px 0" }}>
          <span
            className="loader"
            style={{
              display: "inline-block",
              width: 32,
              height: 32,
              border: "4px solid #eee",
              borderTop: "4px solid #0070f3",
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
            }}
          />
          <div style={{ marginTop: 12, color: "#888" }}>
            AI 產生中，請稍候...
          </div>
          <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
        </div>
      )}
      {error && (
        <div style={{ color: "red", textAlign: "center", margin: "16px 0" }}>
          {error}
        </div>
      )}
      {result && (
        <div
          style={{
            marginTop: 24,
            background: "#f8f8fa",
            borderRadius: 12,
            padding: 24,
            boxShadow: "0 1px 6px #0001",
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 700, color: "#222" }}>
            {result.word}{" "}
            <span style={{ color: "#0070f3" }}>｜{result.chinese}</span>
          </div>
          <div style={{ margin: "12px 0 6px 0", fontSize: 20 }}>
            {result.example}
          </div>
          <div style={{ color: "#888", fontSize: 18 }}>
            {result.translation}
          </div>
          <video
            src={`http://localhost:5002${result.videoUrl}`}
            controls
            style={{
              width: "100%",
              marginTop: 20,
              borderRadius: 8,
              background: "#000",
            }}
          />
        </div>
      )}
    </div>
  );
}
