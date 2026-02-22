"use client";

import { PageHeader } from "../page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import {
  Trophy,
  Award,
  Target,
  Mountain,
  Waves,
  Palette,
  Castle,
} from "lucide-react";

const leaderboard = [
  { rank: "🥇", name: "Raj Sharma", states: 15, points: 15200 },
  { rank: "🥈", name: "Priya Singh", states: 12, points: 12800 },
  { rank: "🥉", name: "Amit Patel", states: 10, points: 10500 },
  { rank: 4, name: "Sneha Reddy", states: 9, points: 9800 },
  { rank: 5, name: "Vikram Kumar", states: 8, points: 8200 },
];

const badges = [
  { icon: Mountain, name: "Himalayan Explorer", color: "text-blue-500" },
  { icon: Waves, name: "Beach Lover", color: "text-cyan-500" },
  { icon: Castle, name: "Fort Conqueror", color: "text-amber-600" },
  { icon: Palette, name: "Art Aficionado", color: "text-purple-500" },
  { icon: Trophy, name: "North East Explorer", color: "text-green-500" },
  { icon: Award, name: "Temple Runner", color: "text-red-500" },
];

const challenges = [
  {
    title: "Tamil Nadu Temple Run",
    description: "Visit 5 major temples in Tamil Nadu.",
    progress: 60,
  },
  {
    title: "Rajasthan Forts",
    description: "Collect digital stamps from 3 forts in Rajasthan.",
    progress: 33,
  },
  {
    title: "Golden Triangle",
    description: "Complete the Delhi-Agra-Jaipur circuit.",
    progress: 100,
  },
];

export default function BharatQuest() {
  return (
    <div className="container mx-auto max-w-6xl px-0">
      <PageHeader
        title="Bharat Quest"
        description="Earn rewards, climb the leaderboard, and make your travels more exciting!"
      />

      <Tabs defaultValue="leaderboard" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="leaderboard">
            <Trophy className="mr-2 h-4 w-4" /> Leaderboard
          </TabsTrigger>
          <TabsTrigger value="badges">
            <Award className="mr-2 h-4 w-4" /> Badges
          </TabsTrigger>
          <TabsTrigger value="challenges">
            <Target className="mr-2 h-4 w-4" /> Challenges
          </TabsTrigger>
        </TabsList>
        <TabsContent value="leaderboard" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Top Travelers This Month</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[50px]">Rank</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>States Visited</TableHead>
                    <TableHead className="text-right">Points</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leaderboard.map((player) => (
                    <TableRow key={player.rank}>
                      <TableCell className="text-xl">{player.rank}</TableCell>
                      <TableCell className="font-medium">{player.name}</TableCell>
                      <TableCell>{player.states}</TableCell>
                      <TableCell className="text-right">{player.points}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="badges" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Your Badge Collection</CardTitle>
              <CardDescription>
                Collect badges by completing challenges and exploring new
                places.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
              {badges.map((badge, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center space-y-2 rounded-lg border p-4 text-center transition-all hover:shadow-md"
                >
                  <badge.icon className={`h-12 w-12 ${badge.color}`} />
                  <p className="font-semibold">{badge.name}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="challenges" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Active Challenges</CardTitle>
              <CardDescription>
                Complete these challenges to earn points and badges.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {challenges.map((challenge, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between">
                    <h4 className="font-semibold">{challenge.title}</h4>
                    <span className="text-sm font-medium text-primary">
                      {challenge.progress}%
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {challenge.description}
                  </p>
                  <Progress value={challenge.progress} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
