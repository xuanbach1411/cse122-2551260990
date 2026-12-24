const nutCheDo = document.getElementById('nut-che-do');
const oTrangThai = document.getElementById('trang-thai');

function capNhatTrangThai() {
    const dangToi = document.body.classList.contains('toi');
    nutCheDo.setAttribute('aria-checked', String(dangToi));
    oTrangThai.textContent = dangToi
        ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
        : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
}

nutCheDo.addEventListener('click', function () {
    document.body.classList.toggle('toi');
    capNhatTrangThai();
});

capNhatTrangThai();
