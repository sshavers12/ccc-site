import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { H1, H2, Scripture, P } from "@/components/ui/typography";
import { Heart } from "lucide-react";

export default function GivePage() {
    return (
        <div className="flex flex-col">
            <Section className="bg-black pt-24 pb-12 text-center">
                <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-church-red/10 text-church-red">
                    <Heart size={40} />
                </div>
                <H1 className="text-white mb-6">Give</H1>
                <Scripture className="mx-auto max-w-3xl text-neutral-300">
                    "Each one must give as he has decided in his heart, not reluctantly or under compulsion, for God loves a cheerful giver."
                    <br />
                    <span className="not-italic text-sm text-neutral-500 mt-2 block">— 2 Corinthians 9:7</span>
                </Scripture>
            </Section>

            <Section className="bg-neutral-950 text-center">
                <div className="mx-auto max-w-2xl bg-neutral-900/50 p-8 rounded-2xl border border-white/5">
                    <H2 className="text-white mb-6">Support the Ministry</H2>
                    <P className="text-neutral-400 mb-8">
                        Your generosity enables us to continue our mission of spreading the Gospel and serving our community.
                        Thank you for your faithfulness and support.
                    </P>
                    <Button size="lg" className="w-full sm:w-auto min-w-[200px] text-lg">
                        Give Online
                    </Button>
                    <p className="mt-6 text-xs text-neutral-500">
                        Secure payment processing. All donations are tax-deductible.
                    </p>
                </div>
            </Section>

            <Section className="bg-black text-center">
                <H2 className="text-white mb-8">Other Ways to Give</H2>
                <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
                    <div className="p-6 rounded-lg bg-neutral-900 border border-white/5">
                        <h3 className="text-lg font-bold text-white mb-2">Text to Give</h3>
                        <p className="text-neutral-400 text-sm">Text <span className="text-white font-mono">GIVE</span> to <span className="text-white font-mono">555-555-5555</span></p>
                    </div>
                    <div className="p-6 rounded-lg bg-neutral-900 border border-white/5">
                        <h3 className="text-lg font-bold text-white mb-2">By Mail</h3>
                        <p className="text-neutral-400 text-sm">
                            Christian Church of Chester<br />
                            308 W. 3rd Street, Chester, PA 19013
                        </p>
                    </div>
                </div>
            </Section>
        </div>
    );
}
