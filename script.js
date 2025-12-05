const urlInput = document.getElementById('url');
const generateBtn = document.getElementById('generate');
const qrcodeContainer = document.getElementById('qrcode');
const downloadLink = document.getElementById('download');
let qrcodeInstance = null;

function clearQRCode(){
  qrcodeContainer.innerHTML = '';
  downloadLink.removeAttribute('href');
  downloadLink.classList.add('disabled');
}

function getRenderedImageDataURL(container){
  // qrcodejs may render an <img> or a <canvas> inside the container
  const img = container.querySelector('img');
  if(img && img.src){
    return img.src;
  }
  const canvas = container.querySelector('canvas');
  if(canvas){
    return canvas.toDataURL('image/png');
  }
  // fallback: if SVG present, serialize it
  const svg = container.querySelector('svg');
  if(svg){
    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([svgData], {type: 'image/svg+xml;charset=utf-8'});
    return URL.createObjectURL(svgBlob);
  }
  return null;
}

function generateQRCode(){
  const url = urlInput.value.trim();
  if(!url){
    alert('Please enter a URL to generate a QR code.');
    return;
  }

  clearQRCode();

  // Create the QR code (uses qrcodejs library loaded in index.html)
  qrcodeInstance = new QRCode(qrcodeContainer, {
    text: url,
    width: 320,
    height: 320,
    correctLevel: QRCode.CorrectLevel.H
  });

  // Give the library a moment to render, then attach download
  setTimeout(() => {
    const dataUrl = getRenderedImageDataURL(qrcodeContainer);
    if(dataUrl){
      downloadLink.href = dataUrl;
      downloadLink.classList.remove('disabled');
    }
  }, 100);
}

generateBtn.addEventListener('click', generateQRCode);
urlInput.addEventListener('keydown', (e) => { if(e.key === 'Enter') generateQRCode(); });