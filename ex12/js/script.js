const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

const oNgay = document.getElementById('in-ngay');
const oThang = document.getElementById('in-thang');
const oNam = document.getElementById('in-nam');
const oChao = document.getElementById('loi-chao');
const khungLich = document.getElementById('ket-qua');

function vietHoaDau(chuoi) {
    return chuoi.charAt(0).toUpperCase() + chuoi.slice(1).toLowerCase();
}

function capNhatLich(ngay, thang, nam) {
    const mocThoiGian = new Date(nam, thang - 1, ngay);
    if (isNaN(mocThoiGian.getTime())) {
        return;
    }

    khungLich.querySelector('.nam').textContent = mocThoiGian.getFullYear();
    khungLich.querySelector('.thang').textContent = 'Tháng ' + (mocThoiGian.getMonth() + 1);
    khungLich.querySelector('.ngay').textContent = mocThoiGian.getDate();
    khungLich.querySelector('.thu').textContent = vietHoaDau(dinhDangThu.format(mocThoiGian));
}

function capNhatLoiChao() {
    const gio = new Date().getHours();
    let loiChao = 'Chào buổi tối!';
    if (gio < 12) {
        loiChao = 'Chào buổi sáng!';
    } else if (gio <= 17) {
        loiChao = 'Chào buổi chiều!';
    }
    oChao.textContent = loiChao;
}

document.getElementById('form-lich').addEventListener('submit', function (event) {
    event.preventDefault();

    const ngay = parseInt(oNgay.value, 10);
    const thang = parseInt(oThang.value, 10);
    const nam = parseInt(oNam.value, 10);
    if (isNaN(ngay) || isNaN(thang) || isNaN(nam)) {
        return;
    }

    capNhatLich(ngay, thang, nam);
});

const homNay = new Date();
oNgay.value = homNay.getDate();
oThang.value = homNay.getMonth() + 1;
oNam.value = homNay.getFullYear();

capNhatLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
capNhatLoiChao();
setInterval(capNhatLoiChao, 60000);
