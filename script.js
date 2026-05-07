function generateQR() {
    const input = document.getElementById('qrInput').value;
    const size = document.getElementById('qrSize').value;
    const qrCodeDiv = document.getElementById('qrCode');
    
    if (!input) {
        alert('يرجى إدخال نص أو رابط');
        return;
    }
    
    qrCodeDiv.innerHTML = 'جاري الإنشاء...';
    
    QRCode.toCanvas(document.createElement('canvas'), input, {
        width: size,
        margin: 2,
        color: {
            dark: '#000000',
            light: '#FFFFFF'
        }
    }, function (error, canvas) {
        if (error) {
            qrCodeDiv.innerHTML = 'خطأ في الإنشاء';
            return;
        }
        qrCodeDiv.innerHTML = '';
        qrCodeDiv.appendChild(canvas);
        
        // إضافة زر تحميل SVG
        QRCode.toString(input, {type: 'svg'}, function (error, svg) {
            if (!error) {
                const blob = new Blob([svg], {type: 'image/svg+xml'});
                const url = URL.createObjectURL(blob);
                const link = document.getElementById('downloadLink');
                link.href = url;
                link.download = 'qr-code.svg';
                link.style.display = 'inline-block';
            }
        });
    });
}

function downloadQR() {
    const canvas = document.querySelector('#qrCode canvas');
    if (canvas) {
        const link = document.createElement('a');
        link.download = 'qr-code.png';
        link.href = canvas.toDataURL();
        link.click();
    }
}

// إنشاء QR تلقائي عند الضغط Enter
document.getElementById('qrInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        generateQR();
    }
});

