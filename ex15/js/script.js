const oPhepTinh = document.getElementById('phep-tinh');
const oKetQua = document.getElementById('ket-qua');
const banPhim = document.getElementById('ban-phim');

let bieuThuc = '';
let daTinhXong = false;

const TOAN_TU = ['+', '−', '×', '÷'];

function capNhatManHinh(ketQuaHienThi) {
    oPhepTinh.textContent = bieuThuc || '\u00A0';
    if (ketQuaHienThi !== undefined) {
        oKetQua.textContent = ketQuaHienThi;
    } else if (!bieuThuc) {
        oKetQua.textContent = '0';
    }
}

function tachToken(chuoi) {
    const tokens = [];
    let i = 0;
    while (i < chuoi.length) {
        const kyTu = chuoi[i];
        if (kyTu === ' ') {
            i++;
            continue;
        }
        if (/[0-9.]/.test(kyTu)) {
            let so = '';
            while (i < chuoi.length && /[0-9.]/.test(chuoi[i])) {
                so += chuoi[i++];
            }
            if ((so.match(/\./g) || []).length > 1 || so === '.') {
                throw new Error('Số không hợp lệ');
            }
            tokens.push({ type: 'num', value: parseFloat(so) });
            continue;
        }
        if (['+', '-', '*', '/', '%', '(', ')'].includes(kyTu)) {
            tokens.push({ type: 'op', value: kyTu });
            i++;
            continue;
        }
        throw new Error('Ký tự không hợp lệ');
    }
    return tokens;
}

function tinhAnToan(chuoiHienThi) {
    const chuanHoa = chuoiHienThi
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−/g, '-');

    const tokens = tachToken(chuanHoa);
    if (tokens.length === 0) {
        return 0;
    }

    let viTri = 0;

    function xemToken() {
        return tokens[viTri];
    }

    function layToken() {
        return tokens[viTri++];
    }

    function bieuThucCongTru() {
        let giaTri = bieuThucNhanChia();
        while (xemToken() && (xemToken().value === '+' || xemToken().value === '-')) {
            const phep = layToken().value;
            const phai = bieuThucNhanChia();
            giaTri = phep === '+' ? giaTri + phai : giaTri - phai;
        }
        return giaTri;
    }

    function bieuThucNhanChia() {
        let giaTri = yeuToCoDau();
        while (xemToken() && (xemToken().value === '*' || xemToken().value === '/')) {
            const phep = layToken().value;
            const phai = yeuToCoDau();
            if (phep === '/') {
                if (phai === 0) {
                    throw new Error('Không thể chia cho 0');
                }
                giaTri /= phai;
            } else {
                giaTri *= phai;
            }
        }
        return giaTri;
    }

    function yeuToCoDau() {
        if (xemToken() && (xemToken().value === '+' || xemToken().value === '-')) {
            const dau = layToken().value;
            const giaTri = yeuToCoDau();
            return dau === '-' ? -giaTri : giaTri;
        }
        return yeuToPhanTram();
    }

    function yeuToPhanTram() {
        let giaTri = nguyenTu();
        while (xemToken() && xemToken().value === '%') {
            layToken();
            giaTri /= 100;
        }
        return giaTri;
    }

    function nguyenTu() {
        const tok = layToken();
        if (!tok) {
            throw new Error('Biểu thức thiếu toán hạng');
        }
        if (tok.type === 'num') {
            return tok.value;
        }
        if (tok.value === '(') {
            const giaTri = bieuThucCongTru();
            const dong = layToken();
            if (!dong || dong.value !== ')') {
                throw new Error('Thiếu dấu ngoặc đóng');
            }
            return giaTri;
        }
        throw new Error('Biểu thức không hợp lệ');
    }

    const ketQua = bieuThucCongTru();
    if (viTri < tokens.length || !Number.isFinite(ketQua)) {
        throw new Error('Biểu thức không hợp lệ');
    }

    return Math.round(ketQua * 1e10) / 1e10;
}

function themKyTu(kyTu) {
    if (daTinhXong) {
        if (/[0-9.]/.test(kyTu)) {
            bieuThuc = '';
        }
        daTinhXong = false;
    }

    const kyTuCuoi = bieuThuc.slice(-1);

    if (kyTu === '.') {
        const doanCuoi = bieuThuc.split(/[+\−×÷()%]/).pop();
        if (doanCuoi.includes('.')) {
            return;
        }
        if (!doanCuoi) {
            bieuThuc += '0';
        }
        bieuThuc += '.';
        capNhatManHinh();
        return;
    }

    if (TOAN_TU.includes(kyTu)) {
        if (!bieuThuc && kyTu !== '−') {
            return;
        }
        if (TOAN_TU.includes(kyTuCuoi)) {
            bieuThuc = bieuThuc.slice(0, -1) + kyTu;
            capNhatManHinh();
            return;
        }
        bieuThuc += kyTu;
        capNhatManHinh();
        return;
    }

    if (kyTu === '%') {
        if (!bieuThuc || TOAN_TU.includes(kyTuCuoi) || kyTuCuoi === '(') {
            return;
        }
        bieuThuc += '%';
        capNhatManHinh();
        return;
    }

    bieuThuc += kyTu;
    capNhatManHinh();
}

function themDauNgoac() {
    if (daTinhXong) {
        bieuThuc = '';
        daTinhXong = false;
    }

    const soMo = (bieuThuc.match(/\(/g) || []).length;
    const soDong = (bieuThuc.match(/\)/g) || []).length;
    const kyTuCuoi = bieuThuc.slice(-1);

    if (soMo > soDong && (/[0-9)%]/.test(kyTuCuoi))) {
        bieuThuc += ')';
    } else {
        if (/[0-9)%]/.test(kyTuCuoi)) {
            bieuThuc += '×(';
        } else {
            bieuThuc += '(';
        }
    }
    capNhatManHinh();
}

function xoaTatCa() {
    bieuThuc = '';
    daTinhXong = false;
    capNhatManHinh('0');
}

function tinhKetQua() {
    if (!bieuThuc) {
        return;
    }
    try {
        const ketQua = tinhAnToan(bieuThuc);
        oPhepTinh.textContent = bieuThuc + ' =';
        oKetQua.textContent = String(ketQua);
        bieuThuc = String(ketQua);
        daTinhXong = true;
    } catch (err) {
        oKetQua.textContent = 'Lỗi';
        daTinhXong = true;
    }
}

banPhim.addEventListener('click', function (event) {
    const nut = event.target.closest('button');
    if (!nut) {
        return;
    }

    const action = nut.dataset.action;
    const value = nut.dataset.value;

    if (action === 'clear') {
        xoaTatCa();
    } else if (action === 'paren') {
        themDauNgoac();
    } else if (action === 'equals') {
        tinhKetQua();
    } else if (value !== undefined) {
        themKyTu(value);
    }
});

document.addEventListener('keydown', function (event) {
    const k = event.key;
    if (/[0-9.]/.test(k)) {
        themKyTu(k);
    } else if (k === '+') {
        themKyTu('+');
    } else if (k === '-') {
        themKyTu('−');
    } else if (k === '*') {
        themKyTu('×');
    } else if (k === '/') {
        event.preventDefault();
        themKyTu('÷');
    } else if (k === '%') {
        themKyTu('%');
    } else if (k === '(' || k === ')') {
        if (daTinhXong) {
            bieuThuc = '';
            daTinhXong = false;
        }
        bieuThuc += k;
        capNhatManHinh();
    } else if (k === 'Enter' || k === '=') {
        event.preventDefault();
        tinhKetQua();
    } else if (k === 'Escape' || k.toLowerCase() === 'c') {
        xoaTatCa();
    } else if (k === 'Backspace') {
        bieuThuc = bieuThuc.slice(0, -1);
        daTinhXong = false;
        capNhatManHinh();
    }
});
