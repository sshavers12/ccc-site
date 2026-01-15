import { Button } from "@/components/ui/button";
import { H1, P } from "@/components/ui/typography";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { User, Mail, Phone, MapPin } from "lucide-react";

export default function ProfilePage() {
    return (
        <div className="space-y-8">
            <div>
                <H1 className="text-white">My Profile</H1>
                <P className="text-neutral-400">Manage your personal information and preferences.</P>
            </div>

            <div className="grid gap-8 md:grid-cols-[250px_1fr]">
                <div className="space-y-4">
                    <div className="aspect-square rounded-full bg-neutral-800 flex items-center justify-center border-4 border-black ring-1 ring-white/10">
                        <User size={64} className="text-neutral-500" />
                    </div>
                    <div className="text-center">
                        <h2 className="text-xl font-bold text-white">Member Name</h2>
                        <p className="text-church-red text-sm font-medium">Active Member</p>
                    </div>
                    <Button variant="outline" className="w-full">Upload Photo</Button>
                </div>

                <Card className="bg-neutral-900/50 border-white/5 h-fit">
                    <CardHeader>
                        <CardTitle className="text-white">Personal Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-6">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white flex items-center gap-2"><User size={14} /> First Name</label>
                                    <Input defaultValue="Samuel" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white flex items-center gap-2"><User size={14} /> Last Name</label>
                                    <Input defaultValue="Shavers" />
                                </div>
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white flex items-center gap-2"><Mail size={14} /> Email Address</label>
                                    <Input type="email" defaultValue="member@example.com" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white flex items-center gap-2"><Phone size={14} /> Phone Number</label>
                                    <Input type="tel" defaultValue="(555) 123-4567" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white flex items-center gap-2"><MapPin size={14} /> Address</label>
                                <Input defaultValue="123 Faith Lane, Chester, PA 19013" />
                            </div>

                            <div className="pt-4 flex justify-end">
                                <Button>Save Changes</Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
