'use client';

import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui';
import Link from 'next/link';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

const data = [
    { name: 'Mon', sales: 4000 },
    { name: 'Tue', sales: 3000 },
    { name: 'Wed', sales: 2000 },
    { name: 'Thu', sales: 2780 },
    { name: 'Fri', sales: 1890 },
    { name: 'Sat', sales: 2390 },
    { name: 'Sun', sales: 3490 },
];

export default function DashboardPage() {
    const { profile } = useAuth();

    const isMaker = profile?.role === 'maker';

    // Helper to render content safely
    if (!profile) {
        return <div className="p-8">Loading dashboard...</div>;
    }

    if (!isMaker) {
        // Seller Dashboard
        return (
            <div className="space-y-8">
                <div>
                    <h2 className="text-3xl font-bold">Hi, {profile?.full_name || 'Seller'}!</h2>
                    <p className="text-muted-foreground">Here is your daily activity overview.</p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    <Card className="p-6">
                        <h3 className="text-sm font-medium text-muted-foreground">Products Received Today</h3>
                        <p className="text-4xl font-bold text-primary">120 <span className="text-sm text-muted-foreground font-normal">items</span></p>
                    </Card>
                    <Card className="p-6">
                        <h3 className="text-sm font-medium text-muted-foreground">Estimated Income Today</h3>
                        <p className="text-4xl font-bold text-primary">Rp 450,000</p>
                    </Card>
                    <Card className="p-6">
                        <h3 className="text-sm font-medium text-muted-foreground">Remaining Items</h3>
                        <p className="text-4xl font-bold text-orange-600">85 <span className="text-sm text-muted-foreground font-normal">items</span></p>
                    </Card>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <Card className="p-6">
                        <h3 className="mb-4 text-xl font-bold">Recent Notifications</h3>
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-start gap-4 p-3 rounded-lg bg-muted/50">
                                    <div className="h-2 w-2 mt-2 rounded-full bg-primary" />
                                    <div>
                                        <p className="font-medium">New stock received from Bu Siti</p>
                                        <p className="text-sm text-muted-foreground">{(i * 15) + 5} mins ago</p>
                                    </div>
                                </div>
                            ))}
                            <div className="flex items-start gap-4 p-3 rounded-lg bg-muted/50">
                                <div className="h-2 w-2 mt-2 rounded-full bg-blue-500" />
                                <div>
                                    <p className="font-medium">Message from Pak Budi: "Titipan hari ini ya, laku keras!"</p>
                                    <p className="text-sm text-muted-foreground">1 hour ago</p>
                                </div>
                            </div>
                        </div>
                    </Card>
                    <Card className="p-6">
                        <h3 className="mb-4 text-xl font-bold">Quick Actions</h3>
                        <div className="space-y-3">
                            <Link href="/dashboard/update/1">
                                <div className="w-full text-left p-4 rounded-lg border hover:bg-muted transition-colors flex items-center justify-between">
                                    <span className="font-medium">Update Remaining Stock</span>
                                    <span className="text-muted-foreground">→</span>
                                </div>
                            </Link>
                            <Link href="/dashboard/history">
                                <div className="w-full text-left p-4 rounded-lg border hover:bg-muted transition-colors flex items-center justify-between mt-3">
                                    <span className="font-medium">View Today's Report</span>
                                    <span className="text-muted-foreground">→</span>
                                </div>
                            </Link>
                        </div>
                    </Card>
                </div>
            </div>
        );
    }

    // Maker Dashboard (Existing Code)
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold">Hi, {profile?.full_name || 'Maker'}!</h2>
                <p className="text-muted-foreground">Here is your daily overview.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card className="p-6">
                    <h3 className="text-sm font-medium text-muted-foreground">Total Income</h3>
                    <p className="text-3xl font-bold text-primary">Rp 1,250,000</p>
                </Card>
                <Card className="p-6">
                    <h3 className="text-sm font-medium text-muted-foreground">Best Selling</h3>
                    <p className="text-3xl font-bold text-primary">Keripik Pisang</p>
                </Card>
                <Card className="p-6">
                    <h3 className="text-sm font-medium text-muted-foreground">Remaining Stock</h3>
                    <p className="text-3xl font-bold text-primary">45 Items</p>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className="p-6">
                    <h3 className="mb-4 text-xl font-bold">Sales Overview</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px' }}
                                    cursor={{ fill: 'transparent' }}
                                />
                                <Bar dataKey="sales" fill="#EC590A" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card className="p-6">
                    <h3 className="mb-4 text-xl font-bold">Notifications</h3>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-start gap-4 p-3 rounded-lg bg-muted/50">
                                <div className="h-2 w-2 mt-2 rounded-full bg-primary" />
                                <div>
                                    <p className="font-medium">New order received from Bu Siti</p>
                                    <p className="text-sm text-muted-foreground">2 hours ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
}
