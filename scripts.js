let divElemento = document.querySelector("div");
let tabelaElemento = document.querySelector("table");

let Game = {
    start() {
        this.field = [
            ['', '', ''],
            ['', '', ''],
            ['', '', '']
        ];
        this.currentPlayer = 'X';
        this.isFinished = false;
        this.round = 0;
        this.render();
    },

    nextPlayer() {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    },

    selfField(linha, coluna) {
        if (!this.isFinished && this.field[linha][coluna] === '') {
            this.field[linha][coluna] = this.currentPlayer;
            this.round++;
            this.render();
            // Só muda o jogador se o jogo não acabou
            if (!this.isFinished) {
                this.nextPlayer();
            }
        }
    },

    isGameOver() {
        const f = this.field;

        // Verifica linhas e colunas
        for (let i = 0; i < 3; i++) {
            // Linhas
            if (f[i][0] && f[i][0] === f[i][1] && f[i][1] === f[i][2]) {
                return f[i][0];
            }
            // Colunas
            if (f[0][i] && f[0][i] === f[1][i] && f[1][i] === f[2][i]) {
                return f[0][i];
            }
        }

        // Diagonal principal
        if (f[0][0] && f[0][0] === f[1][1] && f[1][1] === f[2][2]) {
            return f[0][0];
        }

        // Diagonal secundária
        if (f[0][2] && f[0][2] === f[1][1] && f[1][1] === f[2][0]) {
            return f[0][2];
        }

        // Empate
        if (this.round === 9) {
            return "Deu velha, malandro!";
        }

        return null;
    },

    render() {
        const ganhador = this.isGameOver();
        divElemento.textContent = ganhador ? (ganhador === 'Deu velha, malandro!' ? 'Deu velha!' : `Ganhador: ${ganhador}`) : `Jogador Atual: ${this.currentPlayer}`;

        if (ganhador) {
            this.isFinished = true;
        }

        let template = '';
        this.field.forEach((linha, linhaIndex) => {
            template += "<tr>";
            linha.forEach((coluna, colunaIndex) => {
                template += `<td onclick=\"Game.selfField(${linhaIndex},${colunaIndex})\">${coluna}</td>`;
            });
            template += "</tr>";
        });
        tabelaElemento.innerHTML = template;
    }
};

Game.start();

