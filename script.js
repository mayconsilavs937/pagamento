document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const stepAmount = document.getElementById('step-amount');
    const stepFront = document.getElementById('step-front');
    const stepBack = document.getElementById('step-back');
    const stepSuccess = document.getElementById('step-success');

    const amountInput = document.getElementById('amount-input');
    const btnNextToFront = document.getElementById('btn-next-to-front');
    const btnCaptureFront = document.getElementById('btn-capture-front');
    const btnCaptureBack = document.getElementById('btn-capture-back');

    const videoFront = document.getElementById('video-front');
    const videoBack = document.getElementById('video-back');
    const canvasFront = document.getElementById('canvas-front');
    const canvasBack = document.getElementById('canvas-back');

    const summaryAmount = document.getElementById('summary-amount');

    let stream = null;
    let amountValue = '';

    // Step 1 -> Step 2: Amount to Front Capture
    btnNextToFront.addEventListener('click', () => {
        amountValue = amountInput.value;
        if (!amountValue || amountValue <= 0) {
            alert('Por favor, insira um valor válido para continuar.');
            return;
        }

        switchStep(stepAmount, stepFront);
        startCamera(videoFront);
    });

    // Step 2 -> Step 3: Front Capture to Back Capture
    btnCaptureFront.addEventListener('click', () => {
        capturePhoto(videoFront, canvasFront);
        switchStep(stepFront, stepBack);
        startCamera(videoBack);
    });

    // Step 3 -> Step 4: Back Capture to Success
    btnCaptureBack.addEventListener('click', () => {
        capturePhoto(videoBack, canvasBack);
        stopCamera();
        
        // Final Summary
        summaryAmount.innerText = `R$ ${parseFloat(amountValue).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
        
        switchStep(stepBack, stepSuccess);
    });

    // Helper: Switch steps with animation
    function switchStep(from, to) {
        from.classList.remove('active');
        to.classList.add('active');
    }

    // Helper: Start camera stream
    async function startCamera(videoElement) {
        if (stream) {
            stopCamera();
        }

        try {
            stream = await navigator.mediaDevices.getUserMedia({ 
                video: { facingMode: 'environment' }, // Prefer back camera on mobile
                audio: false 
            });
            videoElement.srcObject = stream;
        } catch (err) {
            console.error("Erro ao acessar a câmera: ", err);
            alert("Não foi possível acessar sua câmera. Verifique as permissões do seu navegador.");
        }
    }

    // Helper: Stop camera stream
    function stopCamera() {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            stream = null;
        }
    }

    // Helper: Capture photo from video stream
    function capturePhoto(video, canvas) {
        const context = canvas.getContext('2d');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Simulating "saving" the photo
        const dataUrl = canvas.toDataURL('image/png');
        console.log('Foto capturada e salva internamente.');
        // In a real app, you would upload dataUrl to a server here
    }
});
