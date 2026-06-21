const { hitungStatusAkhir } = require('../src/statusAkhir');

describe('White Box Testing hitungStatusAkhir', () => {

    test('Path 1 - Data kehadiran tidak valid', () => {
        expect(
            hitungStatusAkhir(80,80,80,[])
        ).toBe('Data kehadiran tidak valid');
    });

    test('Path 2 - Kehadiran kurang dari 75%', () => {
        expect(
            hitungStatusAkhir(
                90,90,90,
                [true,false,false,false]
            )
        ).toBe('Tidak Lulus - Kehadiran Kurang');
    });

    test('Path 3 - Nilai A', () => {
        expect(
            hitungStatusAkhir(
                90,90,90,
                [true,true,true,true]
            )
        ).toBe('Lulus - A');
    });

    test('Path 4 - Nilai B', () => {
        expect(
            hitungStatusAkhir(
                80,75,75,
                [true,true,true,true]
            )
        ).toBe('Lulus - B');
    });

    test('Path 5 - Nilai C', () => {
        expect(
            hitungStatusAkhir(
                60,60,60,
                [true,true,true,true]
            )
        ).toBe('Lulus - C');
    });

    test('Path 6 - Tidak lulus karena nilai', () => {
        expect(
            hitungStatusAkhir(
                50,50,50,
                [true,true,true,true]
            )
        ).toBe('Tidak Lulus - Nilai Kurang');
    });

    test('Path 7 - Loop lebih dari satu kali', () => {
        expect(
            hitungStatusAkhir(
                90,90,90,
                [true,true,true,true,true]
            )
        ).toBe('Lulus - A');
    });

    test('Path 8 - Kombinasi true dan false', () => {
        expect(
            hitungStatusAkhir(
                80,80,80,
                [true,false,true,true]
            )
        ).toBe('Lulus - B');
    });

});

/*
Statement Coverage : 100%
Branch Coverage : 100%
*/