"use client";

import { useState } from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Bot,
  Camera,
  Siren,
  ScanEye,
  Trophy,
  Leaf,
  Menu,
  Search,
  Mic,
  Globe,
  User,
  Home,
  Map,
} from "lucide-react";
import AiTravelAssistant from "@/components/features/ai-travel-assistant";
import ImageRecognition from "@/components/features/image-recognition";
import EmergencySos from "@/components/features/emergency-sos";
import ArTourGuide from "@/components/features/ar-tour-guide";
import BharatQuest from "@/components/features/bharat-quest";
import EcoTravelScore from "@/components/features/eco-travel-score";
import DashboardHome from "@/components/features/dashboard-home";
import StatePage from "@/components/features/state-page";
import { Button } from "../ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { State, allLocations } from "@/lib/states-data";
import FloatingChatbot from "../features/floating-chatbot";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "../ui/input";
import { useToast } from "@/hooks/use-toast";

type Feature =
  | "ai-assistant"
  | "image-recognition"
  | "emergency-sos"
  | "ar-guide"
  | "bharat-quest"
  | "eco-score";
  
type View = "dashboard" | "state" | Feature;

const appFeatures = [
  { id: "ai-assistant", label: "Bharat AI", icon: Bot, component: <AiTravelAssistant /> },
  { id: "image-recognition", label: "Vision AI", icon: Camera, component: <ImageRecognition /> },
  { id: "ar-guide", label: "AR Guide", icon: ScanEye, component: <ArTourGuide /> },
  { id: "bharat-quest", label: "Bharat Quest", icon: Trophy, component: <BharatQuest /> },
  { id: "eco-score", label: "Eco Score", icon: Leaf, component: <EcoTravelScore /> },
  { id: "emergency-sos", label: "SOS", icon: Siren, component: <EmergencySos /> },
];

export function MainLayout() {
  const [activeView, setActiveView] = useState<View>("dashboard");
  const [activeState, setActiveState] = useState<State | null>(null);
  const isMobile = useIsMobile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();


  const handleStateSelect = (state: State) => {
    setActiveState(state);
    setActiveView("state");
    if (isMobile) setMobileMenuOpen(false);
  }

  const handleFeatureSelect = (feature: Feature | string) => {
    setActiveView(feature as View);
    setActiveState(null);
    if (isMobile) setMobileMenuOpen(false);
  }
  
  const handleHomeSelect = () => {
    setActiveView("dashboard");
    setActiveState(null);
    if (isMobile) setMobileMenuOpen(false);
  }

  const renderView = () => {
    if (activeView === 'dashboard') {
      return <DashboardHome setActiveFeature={handleFeatureSelect} onStateSelect={handleStateSelect} />;
    }
    if (activeView === 'state' && activeState) {
      return <StatePage state={activeState} onBack={handleHomeSelect} />;
    }
    const feature = appFeatures.find(f => f.id === activeView);
    return feature ? feature.component : <DashboardHome setActiveFeature={handleFeatureSelect} onStateSelect={handleStateSelect} />;
  };

  const filteredLocations = allLocations.filter(location =>
    location.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedLocations = filteredLocations.reduce((acc, location) => {
    const firstLetter = location.name.charAt(0).toUpperCase();
    if (!acc[firstLetter]) {
      acc[firstLetter] = [];
    }
    acc[firstLetter].push(location);
    return acc;
  }, {} as Record<string, State[]>);

  const LocationGroup = ({ locations }: { locations: Record<string, State[]> }) => (
    <Accordion type="multiple" defaultValue={Object.keys(locations)} className="w-full" key={searchQuery}>
      {Object.entries(locations).sort(([a], [b]) => a.localeCompare(b)).map(([letter, items]) => (
        <AccordionItem value={letter} key={letter} className="border-none">
          <AccordionTrigger className="w-full justify-between px-2 py-1.5 text-xs font-semibold tracking-wider text-sidebar-foreground/80 uppercase hover:no-underline">
            {letter}
          </AccordionTrigger>
          <AccordionContent className="pb-0">
            <SidebarMenu className="py-1 pl-4">
                {items.sort((a, b) => a.name.localeCompare(b.name)).map((location) => (
                  <SidebarMenuItem key={location.code}>
                    <SidebarMenuButton
                      onClick={() => handleStateSelect(location)}
                      isActive={activeState?.code === location.code}
                      tooltip={{
                        children: location.name,
                        side: "right",
                        align: "center",
                      }}
                      size="sm"
                      className="h-7 w-full justify-start font-normal"
                    >
                      {location.name}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );

  const NavMenu = () => {
    return (
    <>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            onClick={handleHomeSelect}
            isActive={activeView === "dashboard"}
            tooltip={{ children: "Home", side: "right", align: "center" }}
          >
            <Home />
            <span>Home</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>

      <SidebarSeparator />

      <SidebarGroup>
        <SidebarGroupLabel>Features</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {appFeatures.map((feature) => (
              <SidebarMenuItem key={feature.id}>
                <SidebarMenuButton
                  onClick={() => handleFeatureSelect(feature.id)}
                  isActive={activeView === feature.id}
                  tooltip={{
                    children: feature.label,
                    side: "right",
                    align: "center",
                  }}
                >
                  <feature.icon />
                  <span>{feature.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarSeparator />
      
      <SidebarGroup className="p-0">
        <SidebarGroupLabel className="p-2">Explore India (A-Z)</SidebarGroupLabel>
        <SidebarGroupContent className="px-0">
          <LocationGroup locations={groupedLocations} />
        </SidebarGroupContent>
      </SidebarGroup>
    </>
  )};

  const HeaderContent = () => (
    <>
      <div className="flex items-center gap-2">
        {isMobile && <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="h-6 w-6" />
        </Button>}
        <div className="font-headline text-xl font-bold">
          <span className="text-primary">BHARAT</span>
          <span> DARSHAN</span>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-end gap-2">
        <AnimatePresence>
          {isSearchVisible && !isMobile && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: '16rem', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <Input
                placeholder="Search for states or UTs..."
                className="w-64"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </motion.div>
          )}
        </AnimatePresence>
        <Button variant="ghost" size="icon" onClick={() => {
            if (isMobile) {
                toast({ title: "Search", description: "Search is available on desktop." });
            } else {
                setIsSearchVisible(p => !p);
                if (isSearchVisible) setSearchQuery("");
            }
        }}><Search /></Button>
        <Button variant="ghost" size="icon" onClick={() => toast({ title: "Coming Soon!", description: "Voice search will be available in a future update." })}><Mic /></Button>
        <Button variant="ghost" size="icon" onClick={() => toast({ title: "Coming Soon!", description: "Language selection will be available in a future update." })}><Globe /></Button>
        <Button variant="ghost" size="icon" onClick={() => toast({ title: "Coming Soon!", description: "User profiles will be available in a future update." })}><User /></Button>
      </div>
    </>
  )

  return (
    <SidebarProvider defaultOpen={!isMobile} open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
          <HeaderContent/>
        </header>
        <div className="flex flex-1">
          <Sidebar variant="sidebar" collapsible={isMobile ? "offcanvas" : "icon"}>
            <SidebarHeader className="h-16 items-center justify-center font-headline text-lg group-data-[collapsible=icon]:hidden">
                <Map className="text-primary mr-2"/> Explore India
            </SidebarHeader>
            <SidebarContent>
              <NavMenu />
            </SidebarContent>
          </Sidebar>
          <SidebarInset className="flex flex-col">
            <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
              {renderView()}
            </main>
          </SidebarInset>
        </div>
      </div>
      <FloatingChatbot />
    </SidebarProvider>
  );
}
