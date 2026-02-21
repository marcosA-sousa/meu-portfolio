// 1. Efeito Máquina de Escrever
        const textElement = document.getElementById('typing-text');
        const message = "Transformando dados em soluções.";
        let charIndex = 0;

        function type() {
            if (charIndex < message.length) {
                textElement.textContent += message.charAt(charIndex);
                charIndex++;
                setTimeout(type, 80);
            }
        }