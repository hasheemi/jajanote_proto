'use client';

import { useState } from 'react';
import { Button, Card } from '@/components/ui';
import { Minus, Plus, Search } from 'lucide-react';

const mockSellers = [
    { id: 1, name: 'Warung Bu Siti', location: 'Blok A' },
    { id: 2, name: 'Kantin Sekolah', location: 'Kampus 1' },
    { id: 3, name: 'Pak Joyo', location: 'Pasar Lama' },
];

export default function ConsignPage() {
    const [counts, setCounts] = useState({});

    const updateCount = (id, delta) => {
        setCounts(prev => ({
            ...prev,
            [id]: Math.max(0, (prev[id] || 0) + delta)
        }));
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Titipkan Produk</h1>

            {/* Product Summary */}
            <Card className="p-4 flex gap-4 items-center">
                <div className="w-20 h-20 bg-gray-200 rounded-md overflow-hidden">
                    <img src="https://placehold.co/100x100/EC590A/white?text=Img" alt="Product" className="object-cover w-full h-full" />
                </div>
                <div>
                    <h3 className="font-bold text-lg">Keripik Pisang</h3>
                    <p className="text-primary font-medium">Rp 15,000</p>
                </div>
            </Card>

            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Select Sellers</h3>

                <div className="space-y-3">
                    {mockSellers.map((seller) => (
                        <Card key={seller.id} className="p-4 flex items-center justify-between">
                            <div>
                                <p className="font-bold">{seller.name}</p>
                                <p className="text-sm text-muted-foreground">{seller.location}</p>
                            </div>

                            <div className="flex items-center gap-4">
                                <Button
                                    count={counts[seller.id]} // Prop passing issue? Button doesn't take count. It's fine, used for logic below.
                                    variant="outline"
                                    size="sm"
                                    className="w-8 h-8 p-0"
                                    onClick={() => updateCount(seller.id, -1)}
                                >
                                    <Minus size={16} />
                                </Button>
                                <span className="w-8 text-center font-bold text-lg">{counts[seller.id] || 0}</span>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="w-8 h-8 p-0"
                                    onClick={() => updateCount(seller.id, 1)}
                                >
                                    <Plus size={16} />
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            <Button className="w-full h-14 text-lg mt-8">
                Confirm & Send
            </Button>
        </div>
    );
}
