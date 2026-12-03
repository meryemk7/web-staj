import { TaskStatus } from '../generated/prisma/enums.js';

export class GorevOlusturDTO {
    title: string;
    status?: TaskStatus;
}
export class GorevGuncelleDTO {
    title?: string;
    status?: TaskStatus;
}