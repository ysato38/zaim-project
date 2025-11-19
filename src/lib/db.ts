import fs from "fs/promises";
import path from "path";
import { Transaction } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "transactions.json");

async function ensureDb() {
    try {
        await fs.access(DATA_DIR);
    } catch {
        await fs.mkdir(DATA_DIR, { recursive: true });
    }

    try {
        await fs.access(DB_PATH);
    } catch {
        await fs.writeFile(DB_PATH, JSON.stringify([], null, 2));
    }
}

export async function getTransactions(): Promise<Transaction[]> {
    await ensureDb();
    const data = await fs.readFile(DB_PATH, "utf-8");
    return JSON.parse(data) as Transaction[];
}

export async function saveTransaction(transaction: Transaction): Promise<void> {
    await ensureDb();
    const transactions = await getTransactions();
    transactions.push(transaction);
    await fs.writeFile(DB_PATH, JSON.stringify(transactions, null, 2));
}
