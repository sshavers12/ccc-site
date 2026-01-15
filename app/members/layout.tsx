import { MembersSidebar } from "@/components/layout/MembersSidebar";

export default function MembersLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-black text-white selection:bg-church-red selection:text-white">
            <MembersSidebar />
            <main className="flex-1 overflow-y-auto bg-black p-8">
                <div className="mx-auto max-w-6xl">
                    {children}
                </div>
            </main>
        </div>
    );
}
