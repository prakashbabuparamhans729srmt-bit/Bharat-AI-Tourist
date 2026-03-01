"use client";

import { State } from "@/lib/states-data";
import { PageHeader } from "../page-header";
import { Button } from "../ui/button";
import { ArrowLeft, Map, Star, Hotel, Car, CalendarDays, Utensils, Train, Hospital, ShieldCheck, Languages } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
  

interface StatePageProps {
  state: State;
  onBack: () => void;
}

const attractions = [
  {
    id: "kerala-attraction-alleppey",
    name: "Alleppey",
    description: "Backwaters",
    rating: "4.8 (2k reviews)"
  },
  {
    id: "kerala-attraction-munnar",
    name: "Munnar",
    description: "Tea Gardens",
    rating: "4.7 (1.8k reviews)"
  },
  {
    id: "kerala-attraction-periyar",
    name: "Periyar",
    description: "Wildlife Sanctuary",
    rating: "4.5 (1.2k reviews)"
  },
  {
    id: "kerala-attraction-varkala",
    name: "Varkala",
    description: "Cliff Beach",
    rating: "4.6 (1.5k reviews)"
  }
];

const smartFeatures = [
    { icon: Hotel, title: "Hotels", value: "1,200+" },
    { icon: Car, title: "Rentals", value: "Taxis" },
    { icon: CalendarDays, title: "Events", value: "Festivals" },
    { icon: Utensils, title: "Food", value: "Cuisine" },
    { icon: Train, title: "Trains", value: "Stations" },
    { icon: Hospital, title: "Hospitals", value: "Medical" },
    { icon: ShieldCheck, title: "Safety", value: "Helpline" },
    { icon: Languages, title: "Language", value: "Malayalam" },
]


export default function StatePage({ state, onBack }: StatePageProps) {
  const { toast } = useToast();
  const heroImage = PlaceHolderImages.find(p => p.id === `${state.code.toLowerCase()}-hero`) || PlaceHolderImages.find(p => p.id === "hero-dashboard");
  const stateAttractions = state.code === 'KL' ? attractions : [];
  const stateDistricts = state.districts || [];
  
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('');

  return (
    <div className="container mx-auto max-w-5xl space-y-12 px-0">
        <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
        </Button>
      <PageHeader
        title={state.name}
        description={state.tagline || `Explore the beauty and culture of ${state.name}`}
      />
      
      {heroImage && <div className="relative h-64 w-full overflow-hidden rounded-lg md:h-80">
        <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
         <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>}


      {state.code === 'KL' && (
        <>
            <section>
                <h2 className="font-headline text-3xl font-bold mb-6">Top Sights & Attractions</h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {stateAttractions.map((attraction, index) => {
                        const img = PlaceHolderImages.find(p => p.id === attraction.id);
                        return (
                            <motion.div
                                key={attraction.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ type: 'spring', damping: 15, stiffness: 150, delay: index * 0.1 }}
                                whileHover={{ y: -8 }}
                                >
                                <Card className="group h-full overflow-hidden hover:shadow-xl">
                                    {img && <div className="relative h-40 w-full">
                                        <Image src={img.imageUrl} alt={img.description} fill className="object-cover transition-transform group-hover:scale-105" data-ai-hint={img.imageHint} />
                                    </div>}
                                    <CardHeader>
                                        <CardTitle className="font-headline">{attraction.name}</CardTitle>
                                        <CardDescription>{attraction.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex items-center text-sm text-muted-foreground gap-1">
                                            <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> 
                                            <span>{attraction.rating}</span>
                                        </div>
                                    </CardContent>
                                    <CardFooter>
                                        <Button variant="link" className="p-0" onClick={() => toast({title: "Coming Soon!", description: `Detailed page for ${attraction.name} is coming soon.`})}>View Details →</Button>
                                    </CardFooter>
                                </Card>
                            </motion.div>
                        )
                    })}
                </div>
                 <div className="mt-6 flex flex-wrap gap-4 justify-center">
                    <Button variant="secondary" onClick={() => toast({title: "Coming Soon!"})}>Load More Attractions</Button>
                    <Button variant="outline" onClick={() => toast({title: "Coming Soon!"})}><Map className="mr-2"/> View All on Map</Button>
                </div>
            </section>

            <section>
                <h2 className="font-headline text-3xl font-bold mb-6">Districts</h2>
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex flex-wrap gap-2 justify-center mb-6">
                            {alphabet.map(letter => (
                                <Button key={letter} variant="outline" size="icon" className="h-8 w-8 text-xs" onClick={() => toast({title: `Filtering by ${letter} (Coming Soon)`})}>{letter}</Button>
                            ))}
                        </div>
                        <ul className="columns-2 md:columns-3 space-y-2">
                           {stateDistricts.sort().map(district => (
                               <li key={district}>
                                   <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary" onClick={() => toast({title: "Coming Soon!", description: `Page for ${district} district is coming soon.`})}>{district}</Button>
                               </li>
                           ))}
                        </ul>
                    </CardContent>
                </Card>
            </section>
            
             <section>
                <h2 className="font-headline text-3xl font-bold mb-6">Smart Features</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {smartFeatures.map(feature => (
                        <Button key={feature.title} variant="outline" className="h-24 flex-col gap-1" onClick={() => toast({title: `${feature.title} feature coming soon!`})}>
                           <feature.icon className="h-6 w-6 text-primary" />
                           <span className="font-semibold">{feature.title}</span>
                           <span className="text-xs text-muted-foreground">{feature.value}</span>
                        </Button>
                    ))}
                </div>
            </section>
        </>
      )}

      {state.code !== 'KL' && (
         <Card className="mt-8">
            <CardHeader>
                <CardTitle>Under Construction</CardTitle>
            </CardHeader>
            <CardContent>
                <p>This page is currently under construction.</p>
                <p className="text-muted-foreground">Detailed information about {state.name}, its attractions, districts, and smart features will be available here soon, as per the UI/UX architecture.</p>
            </CardContent>
        </Card>
      )}
    </div>
  );
}

    
