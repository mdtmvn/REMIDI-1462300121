function hitungStatusAkhir(nilaiTugas, nilaiUTS, nilaiUAS, kehadiranArray) {

    if (!Array.isArray(kehadiranArray) || kehadiranArray.length === 0) {
        return 'Data kehadiran tidak valid';
    }

    let totalHadir = 0;

    for (let i = 0; i < kehadiranArray.length; i++) {

        if (kehadiranArray[i] === true) {
            totalHadir = totalHadir + 1;
        }

    }

    let persenKehadiran =
        (totalHadir / kehadiranArray.length) * 100;

    if (persenKehadiran < 75) {
        return 'Tidak Lulus - Kehadiran Kurang';
    }

    let nilaiAkhir =
        (nilaiTugas * 0.3) +
        (nilaiUTS * 0.3) +
        (nilaiUAS * 0.4);

    if (nilaiAkhir >= 85) {
        return 'Lulus - A';
    }
    else if (nilaiAkhir >= 75) {
        return 'Lulus - B';
    }
    else if (nilaiAkhir >= 60) {
        return 'Lulus - C';
    }
    else {
        return 'Tidak Lulus - Nilai Kurang';
    }

}

module.exports = { hitungStatusAkhir };