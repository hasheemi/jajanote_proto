'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Input, Card } from '@/components/ui';
import { Upload } from 'lucide-react';

export default function AddProductPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            router.push('/dashboard/catalog');
        }, 1000);
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <h1 className="text-2xl font-bold">Add New Product</h1>

            <Card className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 cursor-pointer transition-colors">
                        <Upload size={48} className="mb-4" />
                        <span className="text-sm font-medium">Click to upload product image</span>
                        <input type="file" className="hidden" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Product Name</label>
                        <Input placeholder="e.g. Keripik Tempe" required />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Base Price (Rp)</label>
                        <Input type="number" placeholder="15000" required />
                    </div>

                    <div className="flex gap-4 pt-4">
                        <Button type="button" variant="outline" className="flex-1" onClick={() => router.back()}>
                            Cancel
                        </Button>
                        <Button type="submit" className="flex-1" disabled={loading}>
                            {loading ? 'Saving...' : 'Save Product'}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
