import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Workout App",
  description: "Track workouts with progressive overload",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">
        <nav className="glass-effect sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex justify-between items-center">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                  W
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Workout App
                </span>
              </Link>
              <div className="flex gap-6 text-sm font-medium">
                <Link
                  href="/exercises"
                  className="text-gray-700 hover:text-blue-600 transition-colors"
                >
                  Exercises
                </Link>
                <Link
                  href="/templates"
                  className="text-gray-700 hover:text-green-600 transition-colors"
                >
                  Templates
                </Link>
                <Link
                  href="/workout"
                  className="text-gray-700 hover:text-orange-600 transition-colors"
                >
                  Workout
                </Link>
                <Link
                  href="/calendar"
                  className="text-gray-700 hover:text-purple-600 transition-colors"
                >
                  Calendar
                </Link>
              </div>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
