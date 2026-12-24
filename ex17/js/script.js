const form = document.getElementById('form-dang-ky');
const oHoTen = document.getElementById('ho-ten');
const oEmail = document.getElementById('email');
const oMatKhau = document.getElementById('mat-khau');
const oXacNhan = document.getElementById('xac-nhan');

const tbHoTen = document.getElementById('tb-ho-ten');
const tbEmail = document.getElementById('tb-email');
const tbMatKhau = document.getElementById('tb-mat-khau');
const tbXacNhan = document.getElementById('tb-xac-nhan');
const ketQuaGui = document.getElementById('ket-qua-gui');

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function datTrangThai(input, tb, hopLe, thongBaoLoi) {
    if (hopLe) {
        input.classList.remove('loi');
        input.classList.add('ok');
        tb.className = 'tb ok';
        tb.textContent = '✓ Hợp lệ';
    } else {
        input.classList.remove('ok');
        input.classList.add('loi');
        tb.className = 'tb loi';
        tb.textContent = '✗ ' + thongBaoLoi;
    }
    return hopLe;
}

function kiemTraHoTen() {
    const giaTri = oHoTen.value.trim();
    if (!giaTri) {
        return datTrangThai(oHoTen, tbHoTen, false, 'Họ và tên không được để trống');
    }
    if (giaTri.length < 2) {
        return datTrangThai(oHoTen, tbHoTen, false, 'Họ và tên phải có ít nhất 2 ký tự');
    }
    return datTrangThai(oHoTen, tbHoTen, true);
}

function kiemTraEmail() {
    const giaTri = oEmail.value.trim();
    if (!giaTri) {
        return datTrangThai(oEmail, tbEmail, false, 'Email không được để trống');
    }
    if (!giaTri.includes('@')) {
        return datTrangThai(oEmail, tbEmail, false, 'Email không hợp lệ (thiếu ký tự @)');
    }
    if (!regexEmail.test(giaTri)) {
        return datTrangThai(oEmail, tbEmail, false, 'Email không hợp lệ (thiếu tên miền)');
    }
    return datTrangThai(oEmail, tbEmail, true);
}

function kiemTraMatKhau() {
    const giaTri = oMatKhau.value;
    if (!giaTri) {
        return datTrangThai(oMatKhau, tbMatKhau, false, 'Mật khẩu không được để trống');
    }
    if (giaTri.length < 6) {
        return datTrangThai(oMatKhau, tbMatKhau, false, 'Mật khẩu phải có ít nhất 6 ký tự');
    }
    return datTrangThai(oMatKhau, tbMatKhau, true);
}

function kiemTraXacNhan() {
    const giaTri = oXacNhan.value;
    if (!giaTri) {
        return datTrangThai(oXacNhan, tbXacNhan, false, 'Vui lòng xác nhận mật khẩu');
    }
    if (giaTri !== oMatKhau.value) {
        return datTrangThai(oXacNhan, tbXacNhan, false, 'Mật khẩu xác nhận không khớp');
    }
    return datTrangThai(oXacNhan, tbXacNhan, true);
}

oHoTen.addEventListener('input', kiemTraHoTen);
oEmail.addEventListener('input', kiemTraEmail);
oMatKhau.addEventListener('input', function () {
    kiemTraMatKhau();
    if (oXacNhan.value.length > 0) {
        kiemTraXacNhan();
    }
});
oXacNhan.addEventListener('input', kiemTraXacNhan);

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const ok1 = kiemTraHoTen();
    const ok2 = kiemTraEmail();
    const ok3 = kiemTraMatKhau();
    const ok4 = kiemTraXacNhan();

    if (ok1 && ok2 && ok3 && ok4) {
        ketQuaGui.className = 'ket-qua-gui';
        ketQuaGui.textContent = '✓ Đăng ký tài khoản thành công!';
    } else {
        ketQuaGui.className = 'ket-qua-gui loi';
        ketQuaGui.textContent = 'Vui lòng kiểm tra lại các trường báo đỏ.';
    }
});
