'use client';

import { Card } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

const data = [
    { name: '1 Aug', income: 400000 },
    { name: '2 Aug', income: 300000 },
    { name: '3 Aug', income: 200000 },
    { name: '4 Aug', income: 278000 },
    { name: '5 Aug', income: 189000 },
    { name: '6 Aug', income: 239000 },
    { name: '7 Aug', income: 349000 },
];

const sellerPerformance = [
    { id: 1, name: 'Warung Bu Siti', total: 1500000 },
    { id: 2, name: 'Kantin Sekolah', total: 1200000 },
    { id: 3, name: 'Pak Joyo', total: 800000 },
];

export default function HistoryPage() {
    const { profile } = useAuth();
    const isMaker = profile?.role === 'maker';

    if (!profile) return <div className="p-8">Loading history...</div>;

    if (!isMaker) {
        // Seller History View
        const sellerHistory = [
            { id: 1, date: '12 Feb', product: 'Keripik Pisang', maker: 'Bu Siti', sold: 45, income: 675000 },
            { id: 2, date: '12 Feb', product: 'Donat Kentang', maker: 'Pak Budi', sold: 25, income: 125000 },
            { id: 3, date: '11 Feb', product: 'Keripik Pisang', maker: 'Bu Siti', sold: 40, income: 600000 },
            { id: 4, date: '11 Feb', product: 'Lemper Ayam', maker: 'Bu Siti', sold: 35, income: 105000 },
            { id: 5, date: '10 Feb', product: 'Donat Kentang', maker: 'Pak Budi', sold: 20, income: 100000 },
        ];

        return (
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold">Your Sales History</h1>
                        <p className="text-muted-foreground">Track your daily sales performance.</p>
                    </div>
                </div>

                <Card className="p-6">
                    <h3 className="mb-4 text-lg font-semibold">Income Trend (Last 7 Days)</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip
                                    formatter={(value) => `Rp ${value.toLocaleString()}`}
                                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px' }}
                                />
                                <Area type="monotone" dataKey="income" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card className="overflow-hidden">
                    <div className="p-6 border-b">
                        <h3 className="font-bold text-lg">Transaction Log</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-muted/50">
                                <tr className="text-left">
                                    <th className="p-4 font-medium text-muted-foreground">Date</th>
                                    <th className="p-4 font-medium text-muted-foreground">Product</th>
                                    <th className="p-4 font-medium text-muted-foreground">Maker</th>
                                    <th className="p-4 font-medium text-muted-foreground text-right">Sold Qty</th>
                                    <th className="p-4 font-medium text-muted-foreground text-right">Total Income</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sellerHistory.map((item) => (
                                    <tr key={item.id} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
                                        <td className="p-4 font-medium">{item.date}</td>
                                        <td className="p-4">{item.product}</td>
                                        <td className="p-4 text-muted-foreground">{item.maker}</td>
                                        <td className="p-4 text-right">{item.sold}</td>
                                        <td className="p-4 text-right font-bold">Rp {item.income.toLocaleString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        );
    }

    // Maker History View
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Sales History</h1>
                <select className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <option>Last 7 Days</option>
                    <option>This Month</option>
                </select>
            </div>

            <Card className="p-6">
                <h3 className="mb-4 text-lg font-semibold">Income Trend</h3>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip
                                formatter={(value) => `Rp ${value.toLocaleString()}`}
                                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px' }}
                            />
                            <Area type="monotone" dataKey="income" stroke="#EC590A" fill="#EC590A" fillOpacity={0.2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </Card>

            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Performance by Seller</h3>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {sellerPerformance.map((seller) => (
                        <Card key={seller.id} className="p-4 flex justify-between items-center">
                            <div>
                                <p className="font-bold">{seller.name}</p>
                                <p className="text-sm text-green-600 font-medium">+12% from last week</p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-lg">Rp {seller.total.toLocaleString()}</p>
                                <p className="text-xs text-muted-foreground">Total Income</p>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
