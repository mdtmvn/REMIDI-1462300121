const { hitungOngkosKirim } = require('../src/ongkosKirim');

describe('White Box Testing Ongkos Kirim', () => {

    test('Path 1 - Input tidak valid', () => {
        expect(
            hitungOngkosKirim(
                0,10,'reguler',false
            )
        ).toBe('Input tidak valid');
    });

    test('Path 2 - Jenis layanan tidak dikenal', () => {
        expect(
            hitungOngkosKirim(
                5,10,'kilat',false
            )
        ).toBe('Jenis layanan tidak dikenal');
    });

    test('Path 3 - Reguler normal', () => {
        expect(
            hitungOngkosKirim(
                5,10,'reguler',false
            )
        ).toBe(15000);
    });

    test('Path 4 - Express weekend', () => {
        expect(
            hitungOngkosKirim(
                5,10,'express',true
            )
        ).toBe(34500);
    });

    test('Path 5 - Same day diskon', () => {
        expect(
            hitungOngkosKirim(
                15,60,'sameday',false
            )
        ).toBe(162000);
    });

    test('Path 6 - Express weekend + diskon', () => {
        expect(
            hitungOngkosKirim(
                15,60,'express',true
            )
        ).toBe(124200);
    });

    test('Path 7 - Reguler diskon', () => {
        expect(
            hitungOngkosKirim(
                15,60,'reguler',false
            )
        ).toBe(54000);
    });

    test('Compound 1 - Weekend tapi reguler', () => {
        expect(
            hitungOngkosKirim(
                5,10,'reguler',true
            )
        ).toBe(15000);
    });

    test('Compound 2 - Berat >10 tapi jarak <=50', () => {
        expect(
            hitungOngkosKirim(
                15,40,'express',false
            )
        ).toBe(100000);
    });

});

/*
Statement Coverage : 100%
Branch Coverage : 100%
*/