import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { H1, H2, P } from "@/components/ui/typography";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="flex flex-col">
            <Section className="bg-black pt-24 pb-12 text-center">
                <H1 className="text-white mb-6">Contact Us</H1>
                <P className="text-neutral-300 max-w-2xl mx-auto">
                    We'd love to hear from you. Whether you have a question, a prayer request, or just want to say hello.
                </P>
            </Section>

            <Section className="bg-neutral-950">
                <div className="grid gap-12 lg:grid-cols-2">
                    <div className="space-y-8">
                        <div className="rounded-lg border border-white/5 bg-black p-8">
                            <h3 className="text-xl font-bold text-white mb-6">Get in Touch</h3>
                            <form className="space-y-4">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-white">First Name</label>
                                        <Input placeholder="John" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-white">Last Name</label>
                                        <Input placeholder="Doe" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white">Email</label>
                                    <Input type="email" placeholder="john@example.com" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white">Message</label>
                                    <Textarea placeholder="How can we help you?" />
                                </div>
                                <Button className="w-full">Send Message</Button>
                            </form>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <Mail className="mt-1 text-church-red" />
                                <div>
                                    <h4 className="font-bold text-white">Email</h4>
                                    <p className="text-neutral-400">thechristianchurchofchester@gmail.com</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Phone className="mt-1 text-church-red" />
                                <div>
                                    <h4 className="font-bold text-white">Phone</h4>
                                    <p className="text-neutral-400">(610) 874-9690</p>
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

                        <div className="aspect-video w-full rounded-xl bg-neutral-900 ring-1 ring-white/10 flex items-center justify-center">
                            <span className="text-neutral-500">Map Integration Placeholder</span>
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
}
