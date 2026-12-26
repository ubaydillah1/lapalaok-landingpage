import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="max-w-[68ch] space-y-5 text-base leading-[1.75] text-[#132A3A] sm:text-[17px]">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => (
            <h2 className="mt-10 font-display text-2xl font-semibold tracking-tight text-[#132A3A] sm:text-3xl">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-7 font-display text-xl font-semibold text-[#132A3A]">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="leading-[1.75] text-[#132A3A]/95">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="list-disc space-y-2 pl-6 text-[#132A3A]/95">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal space-y-2 pl-6 text-[#132A3A]/95">
              {children}
            </ol>
          ),
          blockquote: ({ children }) => (
            <blockquote className="rounded-r-lg border-l-2 border-[#A84520] bg-[#ECE6D9]/70 px-5 py-3 text-sm leading-relaxed text-[#3E5260]">
              {children}
            </blockquote>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target={href?.startsWith("http") ? "_blank" : undefined}
              rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
              className="font-medium text-[#A84520] underline underline-offset-4 hover:text-[#132A3A]"
            >
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
