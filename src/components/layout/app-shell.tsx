import { MainNav } from "./main-nav";

export function AppShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen relative pb-20">
            <MainNav />
            <main className="pt-32 px-6 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
                {children}
            </main>
        </div>
    );
}
