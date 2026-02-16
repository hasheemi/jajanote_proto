'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Button, Input, Card } from '@/components/ui';

export default function RegisterPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'seller', // default
        paguyuban: 'Jaya', // default
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords don't match");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            // 1. Sign up user
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    data: {
                        full_name: formData.fullName,
                        username: formData.username,
                    },
                },
            });

            if (authError) throw authError;

            if (authData.user) {
                // 2. Create profile
                const { error: profileError } = await supabase
                    .from('users_profile')
                    .insert([
                        {
                            id: authData.user.id,
                            full_name: formData.fullName,
                            phone: formData.phone,
                            username: formData.username,
                            role: formData.role,
                            paguyuban: formData.paguyuban,
                        },
                    ]);

                if (profileError) {
                    console.error("Profile creation failed:", profileError);
                    // Optional: Retry or warn. The auth user is created though.
                    throw profileError;
                }

                // 3. Success
                // If email confirmation is disabled in Supabase, the user is signed in immediately.
                if (authData.session) {
                    router.push('/dashboard');
                } else {
                    // Fallback if manual confirmation is still on
                    router.push('/login?message=Registration successful. Please log in.');
                }
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="p-8">
            <h2 className="mb-2 text-2xl font-bold text-center">Register</h2>
            <p className="mb-6 text-center text-sm text-gray-500">Step {step} of 3</p>

            {error && <p className="mb-4 text-center text-sm text-red-500">{error}</p>}

            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                {step === 1 && (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium">Full Name</label>
                            <Input
                                name="fullName"
                                required
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="John Doe"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Phone (WhatsApp)</label>
                            <Input
                                name="phone"
                                required
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="08123456789"
                            />
                        </div>
                        <Button onClick={nextStep} className="w-full" size="lg">Next</Button>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium">Username</label>
                            <Input
                                name="username"
                                required
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="johndoe"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Email</label>
                            <Input
                                name="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="john@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Password</label>
                            <Input
                                name="password"
                                type="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Confirm Password</label>
                            <Input
                                name="confirmPassword"
                                type="password"
                                required
                                value={formData.confirmPassword}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="flex gap-4">
                            <Button variant="outline" onClick={prevStep} className="w-full">Back</Button>
                            <Button onClick={nextStep} className="w-full">Next</Button>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium">Role</label>
                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <option value="seller">Seller</option>
                                <option value="maker">Maker</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Paguyuban</label>
                            <select
                                name="paguyuban"
                                value={formData.paguyuban}
                                onChange={handleChange}
                                className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <option value="Jaya">Jaya</option>
                                <option value="Makmur">Makmur</option>
                                <option value="Sejahtera">Sejahtera</option>
                            </select>
                        </div>
                        <div className="flex gap-4">
                            <Button variant="outline" onClick={prevStep} className="w-full">Back</Button>
                            <Button onClick={handleSubmit} className="w-full" disabled={loading}>
                                {loading ? 'Creating Account...' : 'Submit'}
                            </Button>
                        </div>
                    </div>
                )}

                <p className="text-center text-sm text-gray-500">
                    Already have an account?{' '}
                    <Link href="/login" className="font-semibold text-primary hover:underline">
                        Login
                    </Link>
                </p>
            </form>
        </Card>
    );
}
