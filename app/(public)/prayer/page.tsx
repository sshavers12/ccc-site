import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { H1, H2, P } from "@/components/ui/typography";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

export default function PrayerPage() {
    return (
        <div className="flex flex-col">
            <Section className="bg-black pt-24 pb-12 text-center">
                <H1 className="text-white mb-6">Prayer Wall</H1>
                <P className="text-neutral-300 max-w-2xl mx-auto">
                    "Be anxious for nothing, but in everything by prayer and supplication, with thanksgiving, let your requests be made known to God." <span className="text-neutral-500 text-sm block mt-2">— Philippians 4:6</span>
                </P>
            </Section>

            <Section className="bg-neutral-950">
                <div className="grid gap-12 lg:grid-cols-[1fr_350px]">
                    {/* Feed */}
                    <div>
                        <H2 className="text-white mb-6">Recent Prayers</H2>
                        <div className="space-y-4">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <Card key={i} className="bg-black border-white/10">
                                    <CardContent className="pt-6">
                                        <P className="mb-4 text-neutral-300 italic">"Please pray for my family as we navigate this difficult season. We need God's peace and direction."</P>
                                        <div className="flex items-center justify-between border-t border-white/5 pt-4">
                                            <span className="text-sm font-bold text-church-red">Anonymous</span>
                                            <span className="text-xs text-neutral-500">2 hours ago</span>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                        <div className="mt-8 text-center">
                            <Button variant="outline">Load More</Button>
                        </div>
                    </div>

                    {/* Submit Form */}
                    <div>
                        <div className="sticky top-24 rounded-lg border border-white/5 bg-black p-6">
                            <H2 className="text-xl text-white mb-4">Submit a Request</H2>
                            <form className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white">Name (Optional)</label>
                                    <Input placeholder="Leave blank for anonymous" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white">Prayer Request</label>
                                    <Textarea placeholder="Share your request..." className="min-h-[150px]" />
                                </div>
                                <div className="flex items-center gap-2">
                                    <input type="checkbox" id="private" className="rounded bg-neutral-900 border-neutral-700" />
                                    <label htmlFor="private" className="text-sm text-neutral-400">Keep this request private (Pastoral team only)</label>
                                </div>
                                <Button className="w-full">Submit Request</Button>
                            </form>
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
}
