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
            findMany: jest.fn(),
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
    it('sınırı aşan numara için NotFoundException fırlatır', async () => {
        sahtePrisma.task.findUnique.mockRejectedValue(new Error('integer out of range'));
        await expect(servis.birGetir(99999999999)).rejects.toThrow(NotFoundException);
        expect(sahtePrisma.task.findUnique).not.toHaveBeenCalled();
    });
    it('sınırdaki numara veritabanına sorulur', async () => {
        sahtePrisma.task.findUnique.mockResolvedValue(null);
        await expect(servis.birGetir(2147483647)).rejects.toThrow(NotFoundException);
        expect(sahtePrisma.task.findUnique).toHaveBeenCalledWith({ where: { id: 2147483647 } });
    });
    it('görevleri eklenme sırasına göre sıralı ister', async () => {
        sahtePrisma.task.findMany.mockResolvedValue([]);
        await servis.hepsiniGetir();
        expect(sahtePrisma.task.findMany).toHaveBeenCalledWith({ orderBy: [{ createdAt: 'asc' }, { id: 'asc'}] });
    });
});