export default function AuthLayout({ children }) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-zinc-900 p-4">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-primary">Jajanote</h1>
                    <p className="mt-2 text-sm text-muted-foreground">Manage your business with ease</p>
                </div>
                {children}
            </div>
        </div>
    );
}
