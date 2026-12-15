import { IsString, IsNotEmpty, MaxLength, IsOptional, IsEnum } from 'class-validator';
import { TaskStatus } from '../generated/prisma/enums.js';
import { Transform } from 'class-transformer';

export class GorevOlusturDTO {
    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    @IsString() 
    @IsNotEmpty() 
    @MaxLength(100)
    title: string;

    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;

}
export class GorevGuncelleDTO {
    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    title?: string;

    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;
}
