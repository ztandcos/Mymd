import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";

export const remarkPlugins = [remarkGfm];
export const rehypePlugins = [rehypeHighlight, rehypeRaw];
