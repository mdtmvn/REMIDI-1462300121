const {
    validasiPasswordKuat,
    hitungSkorPassword
} = require('../src/passwordChecker');

describe('validasiPasswordKuat', () => {

    test('Password tidak valid', () => {
        // Arrange
        const password = '';

        // Act
        const hasil =
            validasiPasswordKuat(password);

        // Assert
        expect(hasil)
            .toBe('Password tidak valid');
    });

    test('Password terlalu pendek', () => {
        // Arrange
        const password = 'Ab1@';

        // Act
        const hasil =
            validasiPasswordKuat(password);

        // Assert
        expect(hasil)
            .toBe('Password terlalu pendek');
    });

    test('Password sangat kuat', () => {
        expect(
            validasiPasswordKuat(
                'Abc123@#'
            )
        ).toBe('Sangat Kuat');
    });

    test('Password kuat', () => {
        expect(
            validasiPasswordKuat(
                'abcdef12'
            )
        ).toBe('Kuat');
    });

    test('Password sedang', () => {
        expect(
            validasiPasswordKuat(
                'abcdefgh'
            )
        ).toBe('Sedang');
    });

    test('Password lemah', () => {
        expect(
            validasiPasswordKuat(
                '12345678'
            )
        ).toBe('Lemah');
    });

    test('Boundary tepat 8 karakter', () => {
        expect(
            validasiPasswordKuat(
                'Ab1@5678'
            )
        ).toBe('Sangat Kuat');
    });

    test('Boundary 7 karakter', () => {
        expect(
            validasiPasswordKuat(
                'Ab1@567'
            )
        ).toBe('Password terlalu pendek');
    });

    test('Boundary hanya simbol', () => {
        expect(
            validasiPasswordKuat(
                '@@@@@@@@'
            )
        ).toBe('Lemah');
    });

    test('Boundary kosong', () => {
        expect(
            validasiPasswordKuat('')
        ).toBe('Password tidak valid');
    });

});

describe('hitungSkorPassword', () => {

    test('Password kosong', () => {
        expect(
            hitungSkorPassword('')
        ).toBe(0);
    });

    test('Skor penuh', () => {
        expect(
            hitungSkorPassword(
                'Abc123@#'
            )
        ).toBe(5);
    });

    test('Hanya huruf kecil', () => {
        expect(
            hitungSkorPassword(
                'abcdefgh'
            )
        ).toBe(2);
    });

    test('Huruf dan angka', () => {
        expect(
            hitungSkorPassword(
                'abc12345'
            )
        ).toBe(3);
    });

    test('Huruf besar saja', () => {
        expect(
            hitungSkorPassword(
                'ABCDEFGH'
            )
        ).toBe(2);
    });

});

/*
Statement Coverage : 100%
Branch Coverage : 100%
*/