import Link from "next/link";
import { ENDPOINTS } from "@/config/endpoints";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { H1, H2, H3, P, Scripture } from "@/components/ui/typography";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Play, Calendar, MapPin, Clock, ArrowRight } from "lucide-react";

export default function HomePage() {
    return (
        <div className="flex flex-col">
            {/* 1. HERO SECTION */}
            <section className="relative flex min-h-[90vh] items-center justify-center bg-black px-4 text-center">
                {/* Background Image Placeholder */}
                <div className="absolute inset-0 z-0 bg-neutral-900">
                    {/* TODO: Add cinematic African-American worship imagery here */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                </div>

                <div className="relative z-10 max-w-4xl space-y-6">
                    <H1 className="text-white">WELCOME HOME</H1>
                    <P className="text-xl text-neutral-300">
                        Join us for worship this Sunday at 9:30 AM
                    </P>
                    <div className="flex justify-center gap-4 pt-4">
                        <Button size="lg" className="rounded-full px-8 text-lg font-bold">
                            Worship With Us
                        </Button>
                    </div>
                </div>
            </section>

            {/* 2. LIVE WORSHIP MODULE */}
            <Section className="bg-neutral-950">
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <div className="h-3 w-3 animate-pulse rounded-full bg-church-red" />
                            <span className="font-bold text-church-red">LIVE NOW</span>
                        </div>
                        <H2 className="mt-2 text-white">Live Worship</H2>
                    </div>
                    <Link href="/watch">
                        <Button variant="outline" className="text-white">View All Services</Button>
                    </Link>
                </div>

                {/* Video Player Container */}
                <div className="mt-8 aspect-video w-full overflow-hidden rounded-xl bg-neutral-900 shadow-2xl ring-1 ring-white/10 relative">
                    {/* Placeholder for real embed - for now linking to channel */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-6 text-center">
                        <Play size={64} className="text-church-red fill-church-red/20" />
                        <div>
                            <H3 className="text-white mb-2">Watch Live on YouTube</H3>
                            <P className="text-neutral-400 max-w-md mx-auto mb-6">
                                Join our live worship service streaming directly on our YouTube channel.
                            </P>
                            <a href={ENDPOINTS.PUBLIC.PUBLIC_LIVE_STREAM_ENDPOINT} target="_blank" rel="noopener noreferrer">
                                <Button size="lg" className="gap-2">
                                    <Play size={16} /> Go to Live Stream
                                </Button>
                            </a>
                        </div>
                    </div>
                </div>
            </Section>

            {/* 3. PASTOR MESSAGE */}
            <Section className="bg-black">
                <div className="grid gap-12 md:grid-cols-2 md:items-center">
                    <div className="order-2 md:order-1">
                        <H2 className="text-white">A Message from Pastor</H2>
                        <Scripture className="text-neutral-400">
                            "Come exactly as you are and let God do the rest."
                            <br />
                            <span className="not-italic text-sm text-neutral-500 mt-2 block">— Pastor Richie R. Thomas II</span>
                        </Scripture>
                        <P className="text-neutral-400">
                            We are a God-fearing, Bible-based, no-frills, non-denominational Christian family.
                            Whether you join us online or in person, you are welcome here.
                        </P>
                        <div className="mt-8">
                            <Button variant="white">Read This Week&apos;s Word</Button>
                        </div>
                    </div>

                    {/* Pastor Image Placeholder */}
                    <div className="order-1 aspect-square md:order-2 rounded-xl bg-neutral-900 ring-1 ring-white/10">
                        {/* TODO: Add Pastor Image */}
                    </div>
                </div>
            </Section >

            {/* 4. WATCH LATEST WORD */}
            < Section className="bg-neutral-950" >
                <div className="mb-8 flex items-center justify-between">
                    <H2 className="text-white">Watch Latest Word</H2>
                    <Link href="/watch" className="hidden md:block">
                        <Button variant="link">Browse Archive &rarr;</Button>
                    </Link>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    {[1, 2, 3].map((i) => (
                        <Card key={i} className="border-white/10 bg-black/50 transition-all hover:bg-neutral-900">
                            <div className="aspect-video w-full bg-neutral-800 rounded-t-lg" />
                            <CardHeader>
                                <CardTitle className="text-lg">The Power of Prayer Pt. {i}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-neutral-400">Sunday, January {10 + i}, 2026</p>
                            </CardContent>
                            <CardFooter>
                                <Button variant="link" size="sm" className="px-0">Watch Now</Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </Section >

            {/* 5. PRAYER WALL PREVIEW */}
            < Section className="bg-church-red text-white" >
                <div className="mx-auto max-w-3xl text-center">
                    <H2 className="text-white">How Can We Pray For You?</H2>
                    <P className="text-white/90">
                        Our prayer team is standing by to lift up your needs. You are not alone.
                    </P>
                    <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <Button variant="white" size="lg">Submit a Request</Button>
                        <Link href="/prayer">
                            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">View Prayer Wall</Button>
                        </Link>
                    </div>

                    <div className="mt-12 grid gap-4 text-left md:grid-cols-2">
                        <div className="rounded-lg bg-black/20 p-4 backdrop-blur-sm">
                            <p className="italic">"Praying for healing for my mother..."</p>
                            <p className="mt-2 text-xs font-bold opacity-75">— Sarah</p>
                        </div>
                        <div className="rounded-lg bg-black/20 p-4 backdrop-blur-sm">
                            <p className="italic">"Seeking guidance for a new job opportunity..."</p>
                            <p className="mt-2 text-xs font-bold opacity-75">— Michael</p>
                        </div>
                    </div>
                </div>
            </Section >

            {/* 6. PLAN YOUR VISIT */}
            < Section className="bg-black" >
                <div className="grid gap-12 md:grid-cols-2">
                    <div>
                        <H2 className="text-white">Plan Your Visit</H2>
                        <P className="text-neutral-400">
                            We can&apos;t wait to meet you. Here&apos;s what you need to know.
                        </P>

                        <div className="mt-8 space-y-6">
                            <div className="flex items-start gap-4">
                                <Clock className="mt-1 text-church-red" />
                                <div>
                                    <h4 className="font-bold text-white">Service Times</h4>
                                    <p className="text-neutral-400">Sundays at 9:30 AM</p>
                                    <p className="text-neutral-400">Bible Study Wednesdays at 7:00 PM</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <MapPin className="mt-1 text-church-red" />
                                <div>
                                    <h4 className="font-bold text-white">Location</h4>
                                    <p className="text-neutral-400">308 W. 3rd Street, Chester, PA 19013</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8">
                            <Link href="/visit">
                                <Button variant="outline">Learn More About Your Visit</Button>
                            </Link>
                        </div>
                    </div>
                    <div className="h-full min-h-[300px] rounded-xl bg-neutral-900 ring-1 ring-white/10">
                        {/* Map or Building Image */}
                    </div>
                </div>
            </Section >

            {/* 7. LIFE AT CCC (EVENTS) */}
            < Section className="bg-neutral-950" >
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <H2 className="text-white">Life at CCC</H2>
                        <P className="text-neutral-400">Upcoming fellowship and ministry events.</P>
                    </div>
                    <Link href="/events">
                        <Button variant="link">All Events &rarr;</Button>
                    </Link>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3].map((i) => (
                        <Card key={i} className="bg-black border-white/10">
                            <CardHeader>
                                <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold text-church-red uppercase tracking-wider">
                                    <Calendar size={14} />
                                    <span>Feb {12 + i}</span>
                                </div>
                                <CardTitle className="text-xl">Community Outreach</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-neutral-400">
                                    Join us as we serve our neighbors in Chester with food and fellowship.
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </Section >
        </div >
    );
}
