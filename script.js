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

        // 2. Scroll Suave para Links Internos
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // 3. Animação de Entrada (Intersection Observer)
        const observerOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // Para a animação rodar só uma vez
                }
            });
        }, observerOptions);

        // Observa todos os cards de projeto
        document.querySelectorAll('.card').forEach(card => {
            observer.observe(card);
        });

        // Iniciar funções ao carregar
        window.onload = () => {
            type();
            document.querySelectorAll('.card').forEach(card => observer.observe(card));
        };