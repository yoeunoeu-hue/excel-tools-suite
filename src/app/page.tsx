import { ToolCard } from '@/components/ToolCard';

const tools = [
  {
    title: 'Excel Sheet Splitter',
    description: 'Split a single Excel file into multiple files, one for each sheet.',
    href: '/tools/splitter',
  },
];

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8 bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Excel Tools Suite</h1>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">A collection of utilities to make your Excel tasks easier.</p>
      </div>

      <div className="grid grid-cols-1 gap-8 mt-12 md:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.href} {...tool} />
        ))}
      </div>
    </main>
  );
}
