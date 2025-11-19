import { AppShell } from "@/components/layout/app-shell";
import { SmartInput } from "@/components/features/smart-input";

export default function InputPage() {
    return (
        <AppShell>
            <div className="max-w-4xl mx-auto">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-white mb-2">Quick Input</h1>
                    <p className="text-slate-400">Record transactions with speed and precision.</p>
                </div>

                <SmartInput />
            </div>
        </AppShell>
    );
}
