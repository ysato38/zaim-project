"use server";

import { revalidatePath } from "next/cache";
import { getTransactions, saveTransaction } from "@/lib/db";
import { Transaction, Category, TransactionType, JOURNAL_RULES } from "@/lib/types";

export async function fetchTransactions() {
    return await getTransactions();
}

export async function createTransaction(formData: FormData) {
    const amount = Number(formData.get("amount"));
    const category = formData.get("category") as Category;
    const type = formData.get("type") as TransactionType;
    const description = formData.get("description") as string;
    const date = formData.get("date") as string || new Date().toISOString();

    // Find matching journal rule
    const rule = JOURNAL_RULES.find((r) => r.category === category);

    if (!rule) {
        throw new Error("Invalid category");
    }

    const newTransaction: Transaction = {
        id: crypto.randomUUID(),
        date,
        amount,
        category,
        type,
        description,
        debitAccount: rule.debit,
        creditAccount: rule.credit,
        createdAt: new Date().toISOString(),
    };

    await saveTransaction(newTransaction);
    revalidatePath("/");
    revalidatePath("/transactions");

    return { success: true };
}
