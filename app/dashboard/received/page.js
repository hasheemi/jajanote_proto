'use client';

import { useState } from 'react';
import { Card, Button, Input } from '@/components/ui';
import { Search, Filter } from 'lucide-react';
import Link from 'next/link';

// Mock data for received products
const MOCK_RECEIVED = [
    {
        id: 1,
        product_name: "Keripik Pisang",
        maker_name: "Bu Siti",
        qty_received: 50,
        price_per_item: 15000,
        image_url: "https://images.unsplash.com/photo-1541592618-3dcd8726c99e?auto=format&fit=crop&q=80&w=200&h=200",
        remaining_today: 50, // Initially same as received
        status: "active"
    },
    {
        id: 2,
        product_name: "Donat Kentang",
        maker_name: "Pak Budi",
        qty_received: 30,
        price_per_item: 5000,
        image_url: "https://images.unsplash.com/photo-1551024601-569d6f7e1271?auto=format&fit=crop&q=80&w=200&h=200",
        remaining_today: 30,
        status: "active"
    },
    {
        id: 3,
        product_name: "Lemper Ayam",
        maker_name: "Bu Siti",
        qty_received: 40,
        price_per_item: 3000,
        image_url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=200&h=200",
        remaining_today: 40,
        status: "active"
    }
];

export default function ReceivedProductsPage() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProducts = MOCK_RECEIVED.filter(item =>
        item.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.maker_name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold">Received Products</h2>
                    <p className="text-muted-foreground">Manage products consigned to you today.</p>
                </div>
                {/* Search Bar */}
                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search product or maker..."
                        className="pl-9"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((item) => (
                    <Card key={item.id} className="overflow-hidden flex flex-col">
                        <div className="relative h-48 w-full">
                            <img
                                src={item.image_url}
                                alt={item.product_name}
                                className="object-cover w-full h-full"
                            />
                            <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs font-bold">
                                Received: {item.qty_received}
                            </div>
                        </div>

                        <div className="content p-5 flex-1 flex flex-col">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="font-bold text-lg">{item.product_name}</h3>
                                    <p className="text-sm text-muted-foreground">by {item.maker_name}</p>
                                </div>
                                <p className="font-bold text-primary">Rp {item.price_per_item.toLocaleString()}</p>
                            </div>

                            <div className="mt-auto pt-4 space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Current Stock:</span>
                                    <span className="font-bold">{item.remaining_today} / {item.qty_received}</span>
                                </div>
                                <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                                    <div
                                        className="bg-primary h-full"
                                        style={{ width: `${(item.remaining_today / item.qty_received) * 100}%` }}
                                    />
                                </div>
                                <Link href={`/dashboard/update/${item.id}`} className="block">
                                    <Button className="w-full mt-2">Update Remaining</Button>
                                </Link>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                    No products found matching your search.
                </div>
            )}
        </div>
    );
}
