'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Mail, Lock, ArrowRight, UserPlus } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LoginPage() {
  const { toast } = useToast();
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-dashboard');

  const handleLoginSoon = () => {
    toast({
      title: 'Coming Soon!',
      description: 'User login is being set up. Please use Guest Mode for now.',
    });
  };

  return (
    <div className="w-full min-h-screen lg:grid lg:grid-cols-2">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <h1 className="font-headline text-3xl font-bold text-primary">
              भारत दर्शन 2.0
            </h1>
            <p className="text-balance text-muted-foreground">
              Enter your credentials to access your account
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Login</CardTitle>
              <CardDescription>
                Or continue as a guest to explore the app.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    className="pl-8"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <Link
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLoginSoon();
                    }}
                    className="ml-auto inline-block text-sm underline"
                  >
                    Forgot your password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input id="password" type="password" required className="pl-8" />
                </div>
              </div>
              <Button onClick={handleLoginSoon} type="submit" className="w-full">
                Login
              </Button>
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or continue with
                  </span>
                </div>
              </div>
              <Button onClick={handleLoginSoon} variant="outline" className="w-full">
                <UserPlus className="mr-2 h-4 w-4" /> Sign up with Email
              </Button>

              <Link href="/dashboard" passHref>
                <Button variant="secondary" className="w-full">
                  Continue as Guest <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="hidden bg-muted lg:block relative">
        {heroImage && (
            <Image
            src={heroImage.imageUrl}
            alt="Bharat Darshan"
            fill
            className="object-cover dark:brightness-[0.4]"
            data-ai-hint={heroImage.imageHint}
          />
        )}
         <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
         <div className="absolute bottom-0 left-0 p-8">
          <h2 className="font-headline text-4xl font-bold text-white">
            Explore India, Know India, Grow India.
          </h2>
          <p className="mt-2 max-w-2xl text-white/90">
          घूमो भारत, जानो भारत, बढ़ाओ भारत।
          </p>
        </div>
      </div>
    </div>
  );
}
