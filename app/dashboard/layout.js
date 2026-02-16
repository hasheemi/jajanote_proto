'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui';
import {
    Home,
    Package,
    PlusCircle,
    Truck,
    History,
    LogOut
} from 'lucide-react';
import { clsx } from 'clsx';

export default function DashboardLayout({ children }) {
    const { signOut, profile } = useAuth();
    const pathname = usePathname();

    const isMaker = profile?.role === 'maker';

    const navItems = isMaker
        ? [
            { href: '/dashboard', label: 'Home', icon: Home },
            { href: '/dashboard/catalog', label: 'Catalog', icon: Package },
            { href: '/dashboard/add-product', label: 'Add Product', icon: PlusCircle },
            { href: '/dashboard/consign', label: 'Titipkan', icon: Truck },
            { href: '/dashboard/history', label: 'History', icon: History },
        ]
        : [
            { href: '/dashboard', label: 'Overview', icon: Home },
            { href: '/dashboard/received', label: 'Received Products', icon: Package },
            { href: '/dashboard/history', label: 'Sales History', icon: History },
        ];

    return (
        <div className="flex h-screen bg-background">
            {/* Sidebar - Hidden on mobile, usually would have a hamburger menu */}
            <aside className="w-64 border-r bg-card hidden md:flex md:flex-col">
                <div className="p-6 border-b">
                    <h1 className="text-2xl font-bold text-primary">Jajanote</h1>
                    <p className="text-sm text-muted-foreground">{profile?.role === 'maker' ? 'Maker Dashboard' : 'Seller Dashboard'}</p>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={clsx(
                                    "flex items-center gap-3 px-4 py-3 rounded-lg text-lg font-medium transition-colors",
                                    isActive
                                        ? "bg-primary text-primary-foreground"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                )}
                            >
                                <Icon className="h-6 w-6" />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
                <div className="p-4 border-t">
                    <Button variant="ghost" className="w-full justify-start gap-3" onClick={signOut}>
                        <LogOut className="h-6 w-6" />
                        Logout
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-8">
                {/* Mobile Header would go here */}
                <div className="md:hidden flex justify-between items-center mb-6">
                    <h1 className="text-xl font-bold text-primary">Jajanote</h1>
                    <Button size="sm" variant="outline" onClick={signOut}>Logout</Button>
                </div>
                {children}
            </main>
        </div>
    );
}
