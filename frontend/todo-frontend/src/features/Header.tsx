// Header.tsx
export default function Header() {
  return (
    <header className="sticky top-0 z-10 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm px-4 py-4 flex items-center justify-center">
      <h1 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
        Just Another Todo App
      </h1>
    </header>
  );
}