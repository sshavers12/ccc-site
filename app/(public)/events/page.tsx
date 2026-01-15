import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { H1, H2, P } from "@/components/ui/typography";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, MapPin, Clock } from "lucide-react";

export default function EventsPage() {
    return (
        <div className="flex flex-col">
            <Section className="bg-black pt-24">
                <H1 className="text-white mb-4">Upcoming Events</H1>
                <P className="text-neutral-400 max-w-2xl">
                    Stay connected with the life of our church. From fellowship gatherings to outreach opportunities, there's a place for you.
                </P>
            </Section>

            <Section className="bg-neutral-950 min-h-screen">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3, 4].map((i) => (
                        <Card key={i} className="bg-black border-white/10 flex flex-col">
                            <div className="aspect-[4/3] w-full bg-neutral-800 rounded-t-lg relative">
                                <div className="absolute top-4 left-4 bg-church-red text-white p-2 text-center min-w-[60px] rounded-sm">
                                    <span className="block text-xs font-bold uppercase">Feb</span>
                                    <span className="block text-2xl font-bold">{12 + i}</span>
                                </div>
                            </div>
                            <CardHeader>
                                <CardTitle className="text-xl text-white">Community Fellowship</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-1 space-y-4">
                                <div className="flex items-center gap-3 text-sm text-neutral-400">
                                    <Clock size={16} className="text-church-red" />
                                    <span>6:00 PM - 8:00 PM</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-neutral-400">
                                    <MapPin size={16} className="text-church-red" />
                                    <span>Fellowship Hall</span>
                                </div>
                                <p className="text-sm text-neutral-500">
                                    Come join us for an evening of food, fun, and fellowship. All ages welcome.
                                </p>
                            </CardContent>
                            <CardFooter className="pt-4 border-t border-white/5">
                                <Button variant="outline" size="sm" className="w-full">Register Now</Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </Section>
        </div>
    );
}
