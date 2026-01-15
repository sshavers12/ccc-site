import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { H1, H2, H3, P } from "@/components/ui/typography";
import { Clock, MapPin, Users, Music } from "lucide-react";

export default function VisitPage() {
    return (
        <div className="flex flex-col">
            <Section className="bg-black pt-24 pb-12 text-center">
                <H1 className="text-white mb-6">Plan Your Visit</H1>
                <P className="text-neutral-300 max-w-2xl mx-auto text-lg">
                    We are so excited to welcome you home. Here&apos;s everything you need to know to make your first visit comfortable and meaningful.
                </P>
            </Section>

            {/* Service Times & Location */}
            <Section className="bg-neutral-950">
                <div className="grid gap-12 md:grid-cols-2">
                    <div className="space-y-8">
                        <div className="flex gap-4">
                            <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-church-red/20 text-church-red">
                                <Clock />
                            </div>
                            <div>
                                <H3 className="text-white">Service Times</H3>
                                <ul className="mt-2 space-y-2 text-neutral-400">
                                    <li><span className="font-bold text-white">Sundays:</span> 9:30 AM (Worship Service)</li>
                                    {/* <li><span className="font-bold text-white">Sundays:</span> 9:00 AM (Sunday School)</li> */}
                                    <li><span className="font-bold text-white">Wednesdays:</span> 7:00 PM (Bible Study)</li>
                                </ul>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-church-red/20 text-church-red">
                                <MapPin />
                            </div>
                            <div>
                                <H3 className="text-white">Location</H3>
                                <address className="mt-2 not-italic text-neutral-400">
                                    308 W. 3rd Street<br />
                                    Chester, PA 19013
                                </address>
                                <Button variant="link" className="px-0 mt-2">Get Directions &rarr;</Button>
                            </div>
                        </div>
                    </div>
                    {/* Map Placeholder */}
                    <div className="min-h-[300px] rounded-xl bg-neutral-900 ring-1 ring-white/10 flex items-center justify-center">
                        <span className="text-neutral-500">Map Integration Placeholder</span>
                    </div>
                </div>
            </Section>

            {/* What to Expect */}
            <Section className="bg-black">
                <H2 className="text-white text-center mb-12">What to Expect</H2>
                <div className="grid gap-8 md:grid-cols-3">
                    <div className="text-center">
                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-900 text-church-red">
                            <Users size={32} />
                        </div>
                        <H3 className="text-white mb-2">Friendly Atmosphere</H3>
                        <P className="text-neutral-400 text-sm">
                            Come as you are. You will be greeted with a smile and welcomed into a community that feels like family.
                        </P>
                    </div>
                    <div className="text-center">
                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-900 text-church-red">
                            <Music size={32} />
                        </div>
                        <H3 className="text-white mb-2">Spirit-Filled Worship</H3>
                        <P className="text-neutral-400 text-sm">
                            Our worship is passionate and reverence-filled, blending traditional hymns with contemporary gospel.
                        </P>
                    </div>
                    <div className="text-center">
                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-900 text-church-red">
                            <Clock size={32} />
                        </div>
                        <H3 className="text-white mb-2">90-Minute Service</H3>
                        <P className="text-neutral-400 text-sm">
                            We value your time. Our services typically last about 90 minutes, filled with word and worship.
                        </P>
                    </div>
                </div>
                <div className="mt-16 text-center">
                    <Button size="lg">Plan Your Visit</Button>
                </div>
            </Section>
        </div>
    );
}
