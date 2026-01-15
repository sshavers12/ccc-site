import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { H1, H2, H3, P } from "@/components/ui/typography";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Play } from "lucide-react";

export default function WatchPage() {
    return (
        <div className="flex flex-col">
            <Section className="bg-black pt-24 pb-12">
                <H1 className="text-white mb-8">Watch Online</H1>

                {/* Live / Featured Player */}
                <div className="w-full aspect-video bg-neutral-900 rounded-xl overflow-hidden ring-1 ring-white/10 shadow-2xl relative group cursor-pointer">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-church-red/90 p-6 rounded-full group-hover:scale-110 transition-transform">
                            <Play size={48} className="text-white fill-white ml-1" />
                        </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 sm:p-12">
                        <span className="inline-block px-3 py-1 bg-church-red text-white text-xs font-bold uppercase tracking-wider mb-2 rounded-sm">Latest Message</span>
                        <H2 className="text-white">Walking in Authority</H2>
                        <p className="text-neutral-300 mt-2">Pastor Samuel Shavers • January 12, 2026</p>
                    </div>
                </div>
            </Section>

            <Section className="bg-neutral-950">
                <div className="flex items-center justify-between mb-8">
                    <H3 className="text-white">Recent Sermons</H3>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <Card key={i} className="bg-black border-white/10 group cursor-pointer hover:border-church-red/50 transition-colors">
                            <div className="aspect-video w-full bg-neutral-800 rounded-t-lg relative">
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                                    <Play className="text-white fill-white" />
                                </div>
                            </div>
                            <CardHeader>
                                <CardTitle className="text-lg text-white group-hover:text-church-red transition-colors">The Kingdom Mindset Pt. {i}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-neutral-400">Sunday, January {i}, 2026</p>
                                <p className="text-sm text-neutral-500 mt-2 line-clamp-2">
                                    Join us as we explore the depths of what it means to live with a Kingdom mindset in a modern world...
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
                <div className="mt-12 text-center">
                    <Button variant="outline" size="lg">Load More</Button>
                </div>
            </Section>
        </div>
    );
}
