import { Button } from "@/components/ui/button";
import { H1, P } from "@/components/ui/typography";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Bell } from "lucide-react";

export default function AnnouncementsPage() {
    return (
        <div className="space-y-6">
            <div>
                <H1 className="text-white">Announcements</H1>
                <P className="text-neutral-400">Updates and news for our members.</P>
            </div>

            <div className="grid gap-4">
                {[1, 2, 3].map((i) => (
                    <Card key={i} className="bg-neutral-900/50 border-white/5">
                        <CardHeader className="flex flex-row items-center gap-4 pb-2">
                            <div className="h-10 w-10 rounded-full bg-church-red/10 text-church-red flex items-center justify-center">
                                <Bell size={20} />
                            </div>
                            <div>
                                <CardTitle className="text-white text-lg">Quarterly Business Meeting</CardTitle>
                                <p className="text-sm text-neutral-500">Posted posted 2 days ago</p>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-neutral-300">
                                Our quarterly business meeting will be held on January 25th at 7:00 PM in the Fellowship Hall. All members are encouraged to attend.
                            </p>
                        </CardContent>
                        <CardFooter>
                            <Button variant="link" className="px-0 text-church-red">Add to Calendar</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
