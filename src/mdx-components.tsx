import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children }) => (
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#141414] dark:text-[#f7f7f6] mt-10 mb-4 pb-2 border-b border-neutral-200 dark:border-neutral-800">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#141414] dark:text-[#f7f7f6] mt-6 mb-3">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="text-neutral-800 dark:text-neutral-200 leading-relaxed mb-4 text-base">
        {children}
      </p>
    ),
    ul: ({ children }) => (
      <ul className="list-disc list-inside space-y-2 mb-4 text-neutral-800 dark:text-neutral-200">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside space-y-2 mb-4 text-neutral-800 dark:text-neutral-200">
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li className="leading-relaxed">{children}</li>
    ),
    table: ({ children }) => (
      <div className="w-full overflow-x-auto my-6 border border-neutral-200 dark:border-neutral-800 rounded-2xl">
        <table className="w-full text-left text-sm text-neutral-800 dark:text-neutral-200 divide-y divide-neutral-200 dark:divide-neutral-800">
          {children}
        </table>
      </div>
    ),
    th: ({ children }) => (
      <th className="p-3.5 font-semibold text-[#141414] dark:text-[#f7f7f6] bg-neutral-100 dark:bg-[#202020]">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="p-3.5 border-t border-neutral-200 dark:border-neutral-800">
        {children}
      </td>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        className="text-[#141414] dark:text-[#f7f7f6] underline underline-offset-2 hover:opacity-75 font-medium transition-opacity"
      >
        {children}
      </a>
    ),
    ...components,
  };
}
