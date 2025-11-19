export type Category =
    | "売上"
    | "売上入金"
    | "原価"
    | "原価出金"
    | "返済"
    | "販管費"
    | "販管費出金"
    | "借入金"
    | "税金"
    | "税金出金"
    | "役員借入金";

export type TransactionType =
    | "ラボ"
    | "SES"
    | "受託"
    | "銀行"
    | "営業"
    | "事務"
    | "その他";

export interface JournalRule {
    category: Category;
    debit: string; // 借方
    credit: string; // 貸方
}

export const JOURNAL_RULES: JournalRule[] = [
    { category: "売上", debit: "売掛金", credit: "売上" },
    { category: "売上入金", debit: "預金", credit: "売掛金" },
    { category: "原価", debit: "原価", credit: "買掛金" },
    { category: "原価出金", debit: "買掛金", credit: "預金" },
    { category: "返済", debit: "長期借入金", credit: "預金" },
    { category: "販管費", debit: "販管費", credit: "未払金" },
    { category: "販管費出金", debit: "未払金", credit: "預金" },
    { category: "役員借入金", debit: "預金", credit: "役員借入金" },
    { category: "借入金", debit: "預金", credit: "長期借入金" },
    { category: "税金", debit: "税金", credit: "税金" }, // Note: User provided "税金" -> "税金", "税金" which might be simplified. Usually it's Tax Expense -> Tax Payable. Keeping as requested.
    { category: "税金出金", debit: "税金出金", credit: "税金出金" }, // Same here.
];

export interface Transaction {
    id: string;
    date: string;
    amount: number;
    category: Category;
    type: TransactionType;
    description: string;
    // Generated fields
    debitAccount: string;
    creditAccount: string;
    createdAt: string;
}
