import { Test } from '@nestjs/testing';
import { GorevlerService } from './gorevler.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';

describe('GorevlerService', () => {
    let servis: GorevlerService;

    const sahtePrisma = {
        task: {
            findUnique: jest.fn(),
            update: jest.fn(),
        },
    };
    beforeEach(async () => {
        jest.clearAllMocks();

        const modul = await Test.createTestingModule({
            providers: [
                GorevlerService,
                {provide: PrismaService, useValue: sahtePrisma },
            ],
        }).compile();

        servis = modul.get(GorevlerService);
    });

    it('servis oluşturulur', () => {
        expect(servis).toBeDefined();
    });

    it('olmayan görev için NotFoundException fırlatır', async () => {
        sahtePrisma.task.findUnique.mockResolvedValue(null);
        await expect(servis.birGetir(9999)).rejects.toThrow(NotFoundException);
        expect(sahtePrisma.task.findUnique).toHaveBeenCalledWith({ where: { id: 9999 } });
    });

    it('görev durumunu günceller', async () => {
        const mevcut = { id: 1, title: 'Test', status: 'TODO', createdAt: new Date() };
        sahtePrisma.task.findUnique.mockResolvedValue(mevcut);
        sahtePrisma.task.update.mockResolvedValue({ ...mevcut, status: 'DONE' });

        const sonuc = await servis.guncelle(1, { status: 'DONE' });

    expect(sahtePrisma.task.update).toHaveBeenCalledWith({
            where: { id: 1 },
            data: { title: undefined, status: 'DONE' },
        });
    expect(sonuc.status).toBe('DONE');
    });
});