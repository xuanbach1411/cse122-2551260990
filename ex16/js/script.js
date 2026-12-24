const formViec = document.getElementById('form-viec');
const nhapViec = document.getElementById('nhap-viec');
const danhSach = document.getElementById('danh-sach');
const chanTrang = document.getElementById('chan-trang');

let congViec = [
    { id: 1, ten: 'Đọc chương HTML5 cơ bản', done: true },
    { id: 2, ten: 'Làm bài tập CSS Grid', done: false },
    { id: 3, ten: 'Quay video OBS nộp bài', done: false }
];
let nextId = 4;

function capNhatBoDem() {
    const chuaXong = congViec.filter(function (viec) {
        return !viec.done;
    }).length;
    chanTrang.textContent = 'Còn ' + chuaXong + ' việc chưa hoàn thành';
}

function hienThiDanhSach() {
    danhSach.innerHTML = '';

    if (congViec.length === 0) {
        const rong = document.createElement('li');
        rong.className = 'trong';
        rong.textContent = 'Chưa có công việc nào. Hãy thêm việc mới!';
        danhSach.appendChild(rong);
        capNhatBoDem();
        return;
    }

    congViec.forEach(function (viec) {
        const li = document.createElement('li');
        if (viec.done) {
            li.classList.add('done');
        }

        const oKiem = document.createElement('span');
        oKiem.className = 'o-kiem';
        oKiem.setAttribute('role', 'checkbox');
        oKiem.setAttribute('aria-checked', String(viec.done));
        oKiem.tabIndex = 0;

        const tenViec = document.createElement('span');
        tenViec.className = 'ten-viec';
        tenViec.textContent = viec.ten;

        function daoTrangThai() {
            viec.done = !viec.done;
            hienThiDanhSach();
        }

        oKiem.addEventListener('click', daoTrangThai);
        oKiem.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                daoTrangThai();
            }
        });
        tenViec.addEventListener('click', daoTrangThai);

        const nutXoa = document.createElement('button');
        nutXoa.type = 'button';
        nutXoa.className = 'nut-xoa';
        nutXoa.textContent = 'Xoá';
        nutXoa.addEventListener('click', function () {
            congViec = congViec.filter(function (item) {
                return item.id !== viec.id;
            });
            hienThiDanhSach();
        });

        li.appendChild(oKiem);
        li.appendChild(tenViec);
        li.appendChild(nutXoa);
        danhSach.appendChild(li);
    });

    capNhatBoDem();
}

formViec.addEventListener('submit', function (event) {
    event.preventDefault();
    const ten = nhapViec.value.trim();
    if (!ten) {
        nhapViec.focus();
        return;
    }

    congViec.push({
        id: nextId++,
        ten: ten,
        done: false
    });

    nhapViec.value = '';
    nhapViec.focus();
    hienThiDanhSach();
});

hienThiDanhSach();
