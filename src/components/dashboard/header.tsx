
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500 text-2xl shadow-md shadow-orange-200">
            🛒
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">
              Daily Bazar <span className="text-orange-500">Hisab</span>
            </h1>
            <p className="text-xs text-gray-500">
              Smart Family Expense Tracker
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="font-semibold text-orange-500 transition hover:text-orange-600"
          >
            Dashboard
          </Link>

          <Link
            href="/#expenses"
            className="font-medium text-gray-600 transition hover:text-orange-500"
          >
            Expenses
          </Link>

          <Link
            href="/#add-expense"
            className="font-medium text-gray-600 transition hover:text-orange-500"
          >
            Add Expense
          </Link>
        </nav>

        {/* Profile */}
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-gray-800">
              My Family
            </p>
            <p className="text-xs text-gray-500">
              Personal Account
            </p>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-orange-200 bg-orange-50 font-bold text-orange-600">
            F
          </div>
        </div>

      </div>
    </header>
  );
}
