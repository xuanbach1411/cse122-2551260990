const anhGioChuc = document.getElementById('gio-chuc');
const anhGioDv = document.getElementById('gio-dv');
const anhPhutChuc = document.getElementById('phut-chuc');
const anhPhutDv = document.getElementById('phut-dv');
const anhGiayChuc = document.getElementById('giay-chuc');
const anhGiayDv = document.getElementById('giay-dv');
const cacHaiCham = document.querySelectorAll('.hai-cham');
const oLoiChao = document.getElementById('loi-chao');

function duongDanSo(chuSo) {
    return 'images/0' + chuSo + '.gif';
}

function datChuSo(theAnh, so) {
    theAnh.src = duongDanSo(so);
    theAnh.alt = String(so);
}

function capNhatLoiChao(gio) {
    let loiChao = 'Chào buổi tối';
    if (gio < 12) {
        loiChao = 'Chào buổi sáng';
    } else if (gio < 18) {
        loiChao = 'Chào buổi chiều';
    }
    oLoiChao.textContent = loiChao;
}

function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    datChuSo(anhGioChuc, Math.floor(gio / 10));
    datChuSo(anhGioDv, gio % 10);

    datChuSo(anhPhutChuc, Math.floor(phut / 10));
    datChuSo(anhPhutDv, phut % 10);

    datChuSo(anhGiayChuc, Math.floor(giay / 10));
    datChuSo(anhGiayDv, giay % 10);

    cacHaiCham.forEach(function (anh) {
        anh.classList.toggle('an', giay % 2 === 1);
    });

    capNhatLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);
