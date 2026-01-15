import { Button } from "@/components/ui/button";
import { H1, P } from "@/components/ui/typography";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function MembersPrayerPage() {
    return (
        <div className="space-y-8">
            <div>
                <H1 className="text-white">Prayer Requests</H1>
                <P className="text-neutral-400">Share your burdens with your church family. This area is for members only.</P>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1fr_350px]">
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-white">My Prayer Journal</h2>
                    <Card className="bg-neutral-900/50 border-white/5">
                        <CardContent className="pt-6 text-center py-12">
                            <p className="text-neutral-500">You haven't submitted any prayer requests yet.</p>
                        </CardContent>
                    </Card>

                    <h2 className="text-xl font-bold text-white mt-8">Community Needs</h2>
                    {[1, 2, 3].map((i) => (
                        <Card key={i} className="bg-black border-white/10">
                            <CardContent className="pt-6">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <span className="font-bold text-white">Sister Mary J.</span>
                                        <span className="text-xs text-neutral-500 ml-2">Yesterday</span>
                                    </div>
                                    <Button variant="ghost" size="sm" className="h-6 text-xs text-church-red">Praying</Button>
                                </div>
                                <P className="mt-2 text-neutral-300 text-sm">"Please pray for my grandson who is starting college next week."</P>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div>
                    <div className="sticky top-8 rounded-lg border border-white/5 bg-neutral-900/50 p-6">
                        <h3 className="text-lg font-bold text-white mb-4">New Request</h3>
                        <form className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white">Topic</label>
                                <Input placeholder="Healing, Guidance, etc." />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white">Request</label>
                                <Textarea placeholder="Share your heart..." className="min-h-[120px]" />
                            </div>
                            <div className="flex items-center gap-2">
                                <input type="checkbox" id="private-member" className="rounded bg-neutral-800 border-neutral-700" />
                                <label htmlFor="private-member" className="text-sm text-neutral-400">Keep private (Pastors only)</label>
                            </div>
                            <Button className="w-full">Post Request</Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
