'use client';

import Link from 'next/link';
import { Button, Card } from '@/components/ui';
import { PlusCircle, Truck } from 'lucide-react';

const mockProducts = [
    { id: 1, title: 'Keripik Pisang', price: 15000, image: 'https://placehold.co/400x300/EC590A/white?text=Keripik' },
    { id: 2, title: 'Sambal Roa', price: 35000, image: 'https://placehold.co/400x300/EC590A/white?text=Sambal' },
    { id: 3, title: 'Kacang Telur', price: 20000, image: 'https://placehold.co/400x300/EC590A/white?text=Kacang' },
];

export default function CatalogPage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">My Products</h1>
                <Link href="/dashboard/add-product">
                    <Button className="flex items-center gap-2">
                        <PlusCircle size={20} />
                        Add Product
                    </Button>
                </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {mockProducts.map((product) => (
                    <Card key={product.id} className="overflow-hidden">
                        <div className="aspect-video w-full bg-gray-200 relative">
                            {/* Use Next Image in real app, img for prototype speed */}
                            <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-4">
                            <h3 className="font-bold text-lg">{product.title}</h3>
                            <p className="text-primary font-semibold mb-4">Rp {product.price.toLocaleString('id-ID')}</p>

                            <Link href={`/dashboard/consign?productId=${product.id}`}>
                                <Button variant="outline" className="w-full flex items-center justify-center gap-2">
                                    <Truck size={16} />
                                    Titipkan
                                </Button>
                            </Link>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
