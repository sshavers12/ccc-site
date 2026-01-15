import { Button } from "@/components/ui/button";
import { H1, P } from "@/components/ui/typography";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { FileText, Download } from "lucide-react";

export default function ResourcesPage() {
    return (
        <div className="space-y-6">
            <div>
                <H1 className="text-white">Resources</H1>
                <P className="text-neutral-400">Documents, guides, and media for your spiritual growth.</P>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4].map((i) => (
                    <Card key={i} className="bg-neutral-900/50 border-white/5">
                        <CardHeader>
                            <div className="mb-4 h-12 w-12 rounded bg-neutral-800 flex items-center justify-center text-neutral-400">
                                <FileText size={24} />
                            </div>
                            <CardTitle className="text-white text-lg">New Members Guide</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-neutral-400">
                                Everything you need to know about joining the family at CCC.
                            </p>
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline" size="sm" className="w-full gap-2">
                                <Download size={16} /> Download
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
