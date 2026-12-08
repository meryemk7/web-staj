import { IsString, IsNotEmpty, MaxLength, IsOptional, IsEnum } from 'class-validator';
import { TaskStatus } from '../generated/prisma/enums.js';

export class GorevOlusturDTO {
    @IsString() 
    @IsNotEmpty() 
    @MaxLength(100)
    title: string;

    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;

}
export class GorevGuncelleDTO {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    title?: string;

    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;
}
