const danhSachKyQuan = [
    {
        so: 1,
        ten: 'Vịnh Hạ Long',
        anh: 'images/1-vinh-ha-long.jpg',
        moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.'
    },
    {
        so: 2,
        ten: 'Hang Sơn Đoòng',
        anh: 'images/2-son-doong.jpg',
        moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.'
    },
    {
        so: 3,
        ten: 'Thác Bản Giốc',
        anh: 'images/3-thac-ban-gioc.jpg',
        moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.'
    },
    {
        so: 4,
        ten: 'Fansipan',
        anh: 'images/4-fansipan.jpg',
        moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.'
    },
    {
        so: 5,
        ten: 'Đồng bằng sông Cửu Long',
        anh: 'images/5-mekong.jpg',
        moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.'
    },
    {
        so: 6,
        ten: 'Động Phong Nha',
        anh: 'images/6-phong-nha.jpg',
        moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.'
    }
];

const luoiKyQuan = document.getElementById('danh-sach-ky-quan');

danhSachKyQuan.forEach(function (kyQuan) {
    const the = document.createElement('article');
    the.className = 'the';

    const anh = document.createElement('img');
    anh.src = kyQuan.anh;
    anh.alt = kyQuan.ten;

    const noiDung = document.createElement('div');
    noiDung.className = 'noi-dung';

    const tieuDe = document.createElement('h2');
    tieuDe.textContent = kyQuan.so + '. ' + kyQuan.ten;

    const moTa = document.createElement('p');
    moTa.textContent = kyQuan.moTa;

    noiDung.appendChild(tieuDe);
    noiDung.appendChild(moTa);
    the.appendChild(anh);
    the.appendChild(noiDung);
    luoiKyQuan.appendChild(the);
});
