function hitungOngkosKirim(
    berat,
    jarak,
    jenisLayanan,
    isWeekend
) {

    if (berat <= 0 || jarak <= 0) {
        return 'Input tidak valid';
    }

    let ongkosDasar = 0;

    switch (jenisLayanan) {

        case 'reguler':
            ongkosDasar =
                (berat * 2000) +
                (jarak * 500);
            break;

        case 'express':
            ongkosDasar =
                (berat * 4000) +
                (jarak * 1000);
            break;

        case 'sameday':
            ongkosDasar =
                (berat * 6000) +
                (jarak * 1500);
            break;

        default:
            return 'Jenis layanan tidak dikenal';
    }

    if (
        isWeekend === true &&
        jenisLayanan !== 'reguler'
    ) {
        ongkosDasar =
            ongkosDasar +
            (ongkosDasar * 0.15);
    }

    if (
        berat > 10 &&
        jarak > 50
    ) {
        ongkosDasar =
            ongkosDasar -
            (ongkosDasar * 0.10);
    }

    return Math.round(ongkosDasar);
}

module.exports = { hitungOngkosKirim };