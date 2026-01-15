import { Button } from "@/components/ui/button";
import { H1, H2, P } from "@/components/ui/typography";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, Play, Calendar } from "lucide-react";

export default function MembersHomePage() {
    return (
        <div className="space-y-8">
            <div>
                <H1 className="text-white">Welcome Back, Member</H1>
                <P className="text-neutral-400">Here's what's happening in your church family.</P>
            </div>

            {/* Featured/High Priority */}
            <div className="grid gap-6 md:grid-cols-2">
                <Card className="bg-gradient-to-br from-neutral-900 to-black border-church-red/20 shadow-lg shadow-church-red/5">
                    <CardHeader>
                        <div className="flex items-center gap-2 text-church-red">
                            <Bell size={18} />
                            <span className="text-sm font-bold uppercase tracking-wider">Pastor's Desk</span>
                        </div>
                        <CardTitle className="text-white text-xl">A Note on Stewardship</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <P className="text-neutral-300 text-sm mb-4">
                            "As we enter this new season, I want to encourage each of you to reflect on how God is calling you to steward your time, talent, and treasure..."
                        </P>
                        <Button variant="link" className="px-0 text-church-red">Read Full Message &rarr;</Button>
                    </CardContent>
                </Card>

                <Card className="bg-neutral-950 border-white/10">
                    <CardHeader>
                        <div className="flex items-center gap-2 text-church-red">
                            <Play size={18} />
                            <span className="text-sm font-bold uppercase tracking-wider">Latest Sermon</span>
                        </div>
                        <CardTitle className="text-white text-xl">Sunday Service Replay</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="aspect-video w-full rounded bg-neutral-900 flex items-center justify-center">
                            <Play className="text-neutral-700" size={32} />
                        </div>
                        <Button variant="outline" className="w-full">Watch Now</Button>
                    </CardContent>
                </Card>
            </div>

            {/* Quick Links / Resources */}
            <div>
                <H2 className="text-white mb-4 text-xl">Quick Actions</H2>
                <div className="grid gap-4 md:grid-cols-3">
                    <Card className="bg-neutral-900/50 border-white/5 hover:bg-neutral-900 transition-colors cursor-pointer">
                        <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-church-red/10 text-church-red flex items-center justify-center">
                                <Calendar />
                            </div>
                            <h3 className="font-bold text-white">Upcoming Events</h3>
                        </CardContent>
                    </Card>
                    <Card className="bg-neutral-900/50 border-white/5 hover:bg-neutral-900 transition-colors cursor-pointer">
                        <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-church-red/10 text-church-red flex items-center justify-center">
                                <Play />
                            </div>
                            <h3 className="font-bold text-white">Sermon Archive</h3>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
