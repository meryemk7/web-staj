import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { GorevOlusturDTO } from "./gorev.dto";

describe('GorevOlusturDTO', () => {
    it('boş başlığı reddeder', async () => {
        const dto = plainToInstance(GorevOlusturDTO, { title: '' });
        const hatalar = await validate(dto);
        expect(hatalar.length).toBeGreaterThan(0);
        expect(hatalar[0].property).toBe('title');
        expect(hatalar[0].constraints).toHaveProperty('isNotEmpty');
    });
    it('geçerli başlığı kabul eder', async () => {
        const hatalar = await validate(plainToInstance(GorevOlusturDTO, {title: 'Rapor yaz'}));
        expect(hatalar).toHaveLength(0);
    });
    it('sadece boşluktan oluşan başlığı reddeder', async () => {
        const dto = plainToInstance(GorevOlusturDTO, { title: ' ' });
        const hatalar = await validate(dto);
        expect(hatalar.length).toBeGreaterThan(0);
    });
    it('başlığın başındaki ve sonundaki boşlukları temizler', async () => {
        const dto = plainToInstance(GorevOlusturDTO, { title: ' Rapor ' });
        const hatalar = await validate(dto);
        expect(dto.title).toBe('Rapor');
        expect(hatalar).toHaveLength(0);
    });
});