import { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import { rehypeLineNumbers } from "../lib/rehype-line-numbers";

interface PreviewProps {
  content: string;
  scrollToLine: number;
  onElementClick: (line: number) => void;
}

export function Preview({ content, scrollToLine, onElementClick }: PreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // 编辑器光标移动时，滚动预览区到对应位置
  useEffect(() => {
    if (!containerRef.current || scrollToLine <= 0) return;

    const elements = containerRef.current.querySelectorAll("[data-line]");
    let closest: Element | null = null;
    let closestDiff = Infinity;

    for (const el of elements) {
      const line = parseInt(el.getAttribute("data-line") || "0", 10);
      const diff = Math.abs(line - scrollToLine);
      if (diff < closestDiff) {
        closestDiff = diff;
        closest = el;
      }
    }

    if (closest) {
      (closest as HTMLElement).scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [scrollToLine]);

  // 点击预览区元素时，告诉编辑器跳到对应行
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const lineAttr = target.closest("[data-line]")?.getAttribute("data-line");
    if (lineAttr) {
      onElementClick(parseInt(lineAttr, 10));
    }
  };

  return (
    <div
      ref={containerRef}
      className="h-full overflow-auto"
      style={{ background: "var(--preview-bg)" }}
      onClick={handleClick}
    >
      <div className="preview">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight, rehypeRaw, rehypeLineNumbers]}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
