export * from "./marketplace";

export function formatPhone(db: string): string {
	const digits = db.replace(/\D/g, "");
	const local = digits.startsWith("55") ? digits.slice(2) : digits;
	if (local.length === 11) {
		return `(${local.slice(0, 2)}) ${local.slice(2, 7)}-${local.slice(7)}`;
	}
	return db;
}

export function maskPhone(value: string): string {
	const digits = value.replace(/\D/g, "").slice(0, 11);
	if (digits.length <= 2) return digits.length ? `(${digits}` : "";
	if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
	return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}
