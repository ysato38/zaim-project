"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useFormStatus } from "react-dom";
import { createTransaction } from "@/app/actions";
import { Category, TransactionType, JOURNAL_RULES, JournalRule } from "@/lib/types";
import { GlassCard } from "@/components/ui/glass-card";
import { NeonButton } from "@/components/ui/neon-button";
import { ArrowRight, Check, Loader2, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES: Category[] = [
    "売上", "売上入金", "原価", "原価出金", "返済",
    "販管費", "販管費出金", "借入金", "税金", "税金出金", "役員借入金"
];

const TYPES: TransactionType[] = [
    "ラボ", "SES", "受託", "銀行", "営業", "事務", "その他"
];

export function SmartInput() {
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState<Category | "">("");
    const [type, setType] = useState<TransactionType | "">("");
    const [description, setDescription] = useState("");
    const [previewRule, setPreviewRule] = useState<JournalRule | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (category) {
            const rule = JOURNAL_RULES.find(r => r.category === category);
            setPreviewRule(rule || null);
        } else {
            setPreviewRule(null);
        }
    }, [category]);

    async function handleSubmit(formData: FormData) {
        setIsSubmitting(true);
        try {
            await createTransaction(formData);
            setSuccess(true);
            // Reset form
            setAmount("");
            setCategory("");
            setType("");
            setDescription("");
            setPreviewRule(null);

            setTimeout(() => setSuccess(false), 2000);
        } catch (error) {
            console.error("Failed to submit", error);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="max-w-2xl mx-auto">
            <GlassCard className="relative overflow-hidden">
                {/* Background Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-cyan-500/5 to-transparent pointer-events-none" />

                <form
                    ref={formRef}
                    action={handleSubmit}
                    className="relative z-10 space-y-6"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-white">New Transaction</h2>
                        <div className="text-xs text-slate-400 font-mono bg-slate-800/50 px-2 py-1 rounded">
                            PRESS ENTER TO SUBMIT
                        </div>
                    </div>

                    {/* Amount Input */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-400">Amount (¥)</label>
                        <input
                            type="number"
                            name="amount"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="0"
                            className="w-full bg-transparent text-5xl font-bold text-white placeholder:text-slate-700 focus:outline-none border-b border-slate-700 focus:border-cyan-500 transition-colors pb-2"
                            required
                            autoFocus
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Category Selection */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">Category</label>
                            <div className="relative">
                                <select
                                    name="category"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value as Category)}
                                    className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent appearance-none cursor-pointer"
                                    required
                                >
                                    <option value="" disabled>Select Category</option>
                                    {CATEGORIES.map(c => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                    <ArrowRight size={16} className="rotate-90" />
                                </div>
                            </div>
                        </div>

                        {/* Type Selection */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">Type</label>
                            <div className="relative">
                                <select
                                    name="type"
                                    value={type}
                                    onChange={(e) => setType(e.target.value as TransactionType)}
                                    className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent appearance-none cursor-pointer"
                                    required
                                >
                                    <option value="" disabled>Select Type</option>
                                    {TYPES.map(t => (
                                        <option key={t} value={t}>{t}</option>
                                    ))}
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                    <ArrowRight size={16} className="rotate-90" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-400">Description</label>
                        <input
                            type="text"
                            name="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Optional note..."
                            className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        />
                    </div>

                    {/* Journal Preview */}
                    <AnimatePresence>
                        {previewRule && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                            >
                                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-800 flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-4">
                                        <div className="text-center">
                                            <div className="text-slate-500 text-xs uppercase mb-1">Debit (借方)</div>
                                            <div className="font-bold text-cyan-400">{previewRule.debit}</div>
                                        </div>
                                        <div className="text-slate-600">
                                            <ArrowRight size={16} />
                                        </div>
                                        <div className="text-center">
                                            <div className="text-slate-500 text-xs uppercase mb-1">Credit (貸方)</div>
                                            <div className="font-bold text-purple-400">{previewRule.credit}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-slate-500 text-xs uppercase mb-1">Amount</div>
                                        <div className="font-mono text-white">
                                            {amount ? `¥ ${Number(amount).toLocaleString()}` : "---"}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Submit Button */}
                    <NeonButton
                        type="submit"
                        className="w-full"
                        size="lg"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
                            <Loader2 className="animate-spin mr-2" />
                        ) : success ? (
                            <Check className="mr-2" />
                        ) : (
                            <RefreshCw className="mr-2" />
                        )}
                        {isSubmitting ? "Processing..." : success ? "Saved!" : "Record Transaction"}
                    </NeonButton>
                </form>
            </GlassCard>
        </div>
    );
}
