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
} from "@/components/ui/sidebar";
import {
  Bot,
  Camera,
  Siren,
  ScanEye,
  Trophy,
  Leaf,
  LayoutDashboard,
  Menu,
} from "lucide-react";
import AiTravelAssistant from "@/components/features/ai-travel-assistant";
import ImageRecognition from "@/components/features/image-recognition";
import EmergencySos from "@/components/features/emergency-sos";
import ArTourGuide from "@/components/features/ar-tour-guide";
import BharatQuest from "@/components/features/bharat-quest";
import EcoTravelScore from "@/components/features/eco-travel-score";
import DashboardHome from "@/components/features/dashboard-home";
import { Button } from "../ui/button";
import { useIsMobile } from "@/hooks/use-mobile";

type Feature =
  | "dashboard"
  | "ai-assistant"
  | "image-recognition"
  | "emergency-sos"
  | "ar-guide"
  | "bharat-quest"
  | "eco-score";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "ai-assistant", label: "Bharat AI", icon: Bot },
  { id: "image-recognition", label: "Vision AI", icon: Camera },
  { id: "ar-guide", label: "AR Guide", icon: ScanEye },
  { id: "bharat-quest", label: "Bharat Quest", icon: Trophy },
  { id: "eco-score", label: "Eco Score", icon: Leaf },
  { id: "emergency-sos", label: "SOS", icon: Siren },
];

export function MainLayout() {
  const [activeFeature, setActiveFeature] = useState<Feature>("dashboard");
  const isMobile = useIsMobile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);


  const renderFeature = () => {
    switch (activeFeature) {
      case "dashboard":
        return <DashboardHome setActiveFeature={setActiveFeature} />;
      case "ai-assistant":
        return <AiTravelAssistant />;
      case "image-recognition":
        return <ImageRecognition />;
      case "emergency-sos":
        return <EmergencySos />;
      case "ar-guide":
        return <ArTourGuide />;
      case "bharat-quest":
        return <BharatQuest />;
      case "eco-score":
        return <EcoTravelScore />;
      default:
        return <DashboardHome setActiveFeature={setActiveFeature} />;
    }
  };

  const NavMenu = () => (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.id}>
          <SidebarMenuButton
            onClick={() => {
              setActiveFeature(item.id as Feature);
              if (isMobile) setMobileMenuOpen(false);
            }}
            isActive={activeFeature === item.id}
            tooltip={{ children: item.label, side: "right", align: "center" }}
          >
            <item.icon />
            <span>{item.label}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );

  return (
    <SidebarProvider defaultOpen={!isMobile} open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
      <div className="flex min-h-screen">
        <Sidebar variant="sidebar" collapsible={isMobile ? "offcanvas" : "icon"}>
          <SidebarHeader className="h-16 items-center justify-center font-headline text-lg group-data-[collapsible=icon]:hidden">
            <span className="text-primary">भारत</span> AI
          </SidebarHeader>
          <SidebarContent>
            <NavMenu />
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="flex flex-col">
          {isMobile && (
            <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu className="h-6 w-6" />
              </Button>
              <div className="font-headline text-lg">
                <span className="text-primary">भारत</span> AI
              </div>
            </header>
          )}
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            {renderFeature()}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
