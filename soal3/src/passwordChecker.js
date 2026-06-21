function validasiPasswordKuat(password) {

    if (!password || typeof password !== 'string') {
        return 'Password tidak valid';
    }

    if (password.length < 8) {
        return 'Password terlalu pendek';
    }

    let adaHurufBesar = false;
    let adaHurufKecil = false;
    let adaAngka = false;
    let adaSimbol = false;

    for (let i = 0; i < password.length; i++) {

        let karakter = password[i];

        if (karakter >= 'A' && karakter <= 'Z') {
            adaHurufBesar = true;
        }

        else if (karakter >= 'a' && karakter <= 'z') {
            adaHurufKecil = true;
        }

        else if (karakter >= '0' && karakter <= '9') {
            adaAngka = true;
        }

        else {
            adaSimbol = true;
        }

    }

    if (
        adaHurufBesar &&
        adaHurufKecil &&
        adaAngka &&
        adaSimbol
    ) {
        return 'Sangat Kuat';
    }

    else if (
        (adaHurufBesar || adaHurufKecil) &&
        adaAngka
    ) {
        return 'Kuat';
    }

    else if (
        adaHurufBesar ||
        adaHurufKecil
    ) {
        return 'Sedang';
    }

    else {
        return 'Lemah';
    }

}

function hitungSkorPassword(password) {

    if (!password || typeof password !== 'string') {
        return 0;
    }

    let skor = 0;

    let adaHurufBesar = /[A-Z]/.test(password);
    let adaHurufKecil = /[a-z]/.test(password);
    let adaAngka = /[0-9]/.test(password);
    let adaSimbol = /[^A-Za-z0-9]/.test(password);

    if (password.length >= 8) skor++;
    if (adaHurufBesar) skor++;
    if (adaHurufKecil) skor++;
    if (adaAngka) skor++;
    if (adaSimbol) skor++;

    return skor;
}

module.exports = {
    validasiPasswordKuat,
    hitungSkorPassword
};