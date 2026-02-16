import Link from "next/link";
import { Button } from "@/components/ui";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex h-16 items-center justify-between border-b px-6">
        <h1 className="text-2xl font-bold text-primary">Jajanote</h1>
        <div className="flex gap-4">
          <Link href="/login">
            <Button variant="ghost">Login</Button>
          </Link>
          <Link href="/register">
            <Button>Get Started</Button>
          </Link>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center text-center p-6 space-y-8">
        <h2 className="text-5xl font-extrabold tracking-tight sm:text-6xl text-foreground">
          Empowering <span className="text-primary">Makers</span> and <span className="text-primary">Sellers</span>
        </h2>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Manage your products, track sales, and connect with your paguyuban effortlessly with Jajanote.
          Designed for simplicity and ease of use.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link href="/register">
            <Button size="lg" className="w-full sm:w-auto text-xl h-14 px-8">Join Now</Button>
          </Link>
          <Link href="/login">
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-xl h-14 px-8">Login</Button>
          </Link>
        </div>
      </main>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Jajanote. All rights reserved.
      </footer>
    </div>
  );
}
