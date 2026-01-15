import Link from "next/link";
import { Instagram, Youtube } from "lucide-react";

export function PublicFooter() {
    return (
        <footer className="w-full border-t border-white/10 bg-black py-12 md:py-16">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <h4 className="text-lg font-bold font-sans text-white">Christian Church of Chester</h4>
                        <p className="text-sm text-neutral-400">
                            A place to call home. Worship, fellowship, and serve with us.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-lg font-bold font-sans text-white">Service Times</h4>
                        <ul className="space-y-2 text-sm text-neutral-400">
                            <li>Sunday Worship: 9:30 AM</li>
                            {/* <li>Sunday School: 9:00 AM</li> Keeping hidden if not confirmed */}
                            <li>Bible Study: Wednesday 7:00 PM</li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-lg font-bold font-sans text-white">Location</h4>
                        <address className="text-sm text-neutral-400 not-italic">
                            308 W. 3rd Street<br />
                            Chester, PA 19013
                        </address>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-lg font-bold font-sans text-white">Connect</h4>
                        <div className="flex space-x-4">
                            {/* Replace with actual links later */}
                            <Link href="#" className="text-neutral-400 hover:text-church-red transition-colors">
                                <Youtube size={24} />
                            </Link>
                            <Link href="#" className="text-neutral-400 hover:text-church-red transition-colors">
                                <Instagram size={24} />
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-neutral-500">
                    <p>&copy; {new Date().getFullYear()} Christian Church of Chester. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
