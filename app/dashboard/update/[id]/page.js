'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card, Input } from '@/components/ui';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

// Logic to find the item (mocked)
const getItemById = (id) => {
    const MOCK_DB = [
        {
            id: '1',
            product_name: "Keripik Pisang",
            maker_name: "Bu Siti",
            qty_received: 50,
            price_per_item: 15000,
            image_url: "https://images.unsplash.com/photo-1541592618-3dcd8726c99e?auto=format&fit=crop&q=80&w=200&h=200",
        },
        {
            id: '2',
            product_name: "Donat Kentang",
            maker_name: "Pak Budi",
            qty_received: 30,
            price_per_item: 5000,
            image_url: "https://images.unsplash.com/photo-1551024601-569d6f7e1271?auto=format&fit=crop&q=80&w=200&h=200",
        },
        {
            id: '3',
            product_name: "Lemper Ayam",
            maker_name: "Bu Siti",
            qty_received: 40,
            price_per_item: 3000,
            image_url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=200&h=200",
        }
    ];
    return MOCK_DB.find(i => i.id === id);
};

export default function UpdateStockPage({ params }) {
    const router = useRouter();
    const [item, setItem] = useState(null);
    const [remaining, setRemaining] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // In a real app we would fetch here.
        // next.js 13+ params are ready component-side in client components if unwrapped or passed.
        // Actually for standard dynamic routes `params` prop is available.
        if (params?.id) {
            const data = getItemById(params.id);
            if (data) {
                setItem(data);
                // Default remaining to what we have? or empty?
                // Empty forces them to count.
            }
        }
    }, [params]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Calculate stats
        const sold = item.qty_received - parseInt(remaining);
        const revenue = sold * item.price_per_item;

        // Simulate API call
        setTimeout(() => {
            alert(`Report Submitted!\nSold: ${sold}\nRevenue: Rp ${revenue.toLocaleString()}`);
            setLoading(false);
            router.push('/dashboard/received');
        }, 1000);
    };

    if (!item) return <div className="p-8">Loading product details...</div>;

    const soldQty = remaining === '' ? 0 : item.qty_received - parseInt(remaining || 0);
    const estimatedIncome = soldQty * item.price_per_item;
    const isValid = remaining !== '' && parseInt(remaining) >= 0 && parseInt(remaining) <= item.qty_received;

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <Link href="/dashboard/received" className="inline-flex items-center text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to List
            </Link>

            <div>
                <h2 className="text-3xl font-bold">Update Remaining Stock</h2>
                <p className="text-muted-foreground">Count unsold items and report end-of-day stock.</p>
            </div>

            <Card className="p-6">
                <div className="flex gap-6 mb-8 border-b pb-6">
                    <img
                        src={item.image_url}
                        alt={item.product_name}
                        className="w-24 h-24 object-cover rounded-lg" // fixed size
                    />
                    <div>
                        <h3 className="text-xl font-bold">{item.product_name}</h3>
                        <p className="text-muted-foreground">from {item.maker_name}</p>
                        <div className="mt-2 inline-block bg-secondary px-3 py-1 rounded-full text-sm font-medium">
                            Initial Stock: {item.qty_received}
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">How many items are left?</label>
                        <Input
                            type="number"
                            placeholder="Enter quantity..."
                            value={remaining}
                            onChange={(e) => setRemaining(e.target.value)}
                            className="text-lg h-12"
                            min="0"
                            max={item.qty_received}
                        />
                        <p className="text-xs text-muted-foreground">
                            Must be between 0 and {item.qty_received}
                        </p>
                    </div>

                    {/* Live Calculation Preview */}
                    <div className="bg-muted/30 p-4 rounded-lg space-y-3">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Sold Quantity</span>
                            <span className="font-bold">{soldQty} items</span>
                        </div>
                        <div className="flex justify-between border-t pt-3">
                            <span className="text-muted-foreground">Total Income</span>
                            <span className="font-bold text-lg text-primary">Rp {estimatedIncome.toLocaleString()}</span>
                        </div>
                    </div>

                    <Button
                        type="submit"
                        size="lg"
                        className="w-full text-lg h-12"
                        disabled={!isValid || loading}
                    >
                        {loading ? 'Submitting...' : 'Submit Daily Report'}
                    </Button>
                </form>
            </Card>
        </div>
    );
}
