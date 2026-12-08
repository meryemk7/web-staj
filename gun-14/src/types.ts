export type GorevDurumu = "TODO" | "IN_PROGRESS" | "DONE";

export interface Gorev {
    id: number;
    title: string;
    status: GorevDurumu;
    createdAt: string;
}
export type Durum = "tumu" | "bekleyen" | "tamamlanan"; 