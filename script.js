document.addEventListener('DOMContentLoaded', () => {
    const targetPolynomialEl = document.getElementById('target-polynomial');
    const currentCardEl = document.getElementById('current-card');
    const drawCardBtn = document.getElementById('draw-card');
    const newGameBtn = document.getElementById('new-game');

    const cardDeck = ['x', '2x+1', '2x-1', 'x-2', 'x+2', '1', '2'];
    let targetPolynomial;
    let currentCard;

    function getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function generatePolynomial() {
        // Ensure it's a quadratic polynomial by making sure 'a' is not 0.
        let a = getRandomInt(-5, 5);
        while (a === 0) {
            a = getRandomInt(-5, 5);
        }
        const b = getRandomInt(-5, 5);
        const c = getRandomInt(-5, 5);

        let polynomialString = '';

        // Coefficient 'a' for x^2
        if (a === 1) {
            polynomialString += 'x^2';
        } else if (a === -1) {
            polynomialString += '-x^2';
        } else {
            polynomialString += `${a}x^2`;
        }

        // Coefficient 'b' for x
        if (b !== 0) {
            if (b > 0) {
                polynomialString += ' + ';
            } else {
                polynomialString += ' - ';
            }
            const absB = Math.abs(b);
            if (absB !== 1) {
                polynomialString += `${absB}x`;
            } else {
                polynomialString += 'x';
            }
        }

        // Coefficient 'c'
        if (c !== 0) {
            if (c > 0) {
                polynomialString += ' + ';
            } else {
                polynomialString += ' - ';
            }
            polynomialString += Math.abs(c);
        }

        return `$$${polynomialString}$$`;
    }

    function drawCard() {
        const randomIndex = Math.floor(Math.random() * cardDeck.length);
        return cardDeck[randomIndex];
    }

    function newGame() {
        targetPolynomial = generatePolynomial();
        targetPolynomialEl.textContent = targetPolynomial;
        currentCard = drawCard();
        currentCardEl.textContent = `$$${currentCard}$$`;
        if (window.MathJax) {
            MathJax.typesetPromise();
        }
    }

    drawCardBtn.addEventListener('click', () => {
        currentCard = drawCard();
        currentCardEl.textContent = `$$${currentCard}$$`;
        if (window.MathJax) {
            MathJax.typesetPromise();
        }
    });

    newGameBtn.addEventListener('click', newGame);

    newGame();
});