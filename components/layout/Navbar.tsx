import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Navbar() {
  return (
    <nav className="border-b bg-[var(--navbar)] dark:border-gray-800 rounded-lg">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <h1 className="text-lg font-bold text-gray-800 dark:text-gray-100">
          مدیریت تسک ها
        </h1>
        <ThemeToggle />
      </div>
    </nav>
  );
}
