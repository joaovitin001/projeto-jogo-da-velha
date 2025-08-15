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
        // Detecta se há ganhador e qual linha/coluna/diagonal venceu
        let ganhador = this.isGameOver();
        let destaque = { tipo: null, idx: null };

        // Verifica linhas
        for (let i = 0; i < 3; i++) {
            if (this.field[i][0] && this.field[i][0] === this.field[i][1] && this.field[i][1] === this.field[i][2]) {
                destaque = { tipo: 'linha', idx: i };
            }
        }
        // Verifica colunas
        for (let i = 0; i < 3; i++) {
            if (this.field[0][i] && this.field[0][i] === this.field[1][i] && this.field[1][i] === this.field[2][i]) {
                destaque = { tipo: 'coluna', idx: i };
            }
        }
        // Verifica diagonal principal
        if (this.field[0][0] && this.field[0][0] === this.field[1][1] && this.field[1][1] === this.field[2][2]) {
            destaque = { tipo: 'diagonal1' };
        }
        // Verifica diagonal secundária
        if (this.field[0][2] && this.field[0][2] === this.field[1][1] && this.field[1][1] === this.field[2][0]) {
            destaque = { tipo: 'diagonal2' };
        }

        divElemento.textContent = ganhador ? (ganhador === 'Deu velha, malandro!' ? 'Deu velha!' : `Ganhador: ${ganhador}`) : `Jogador Atual: ${this.currentPlayer}`;

        if (ganhador) {
            this.isFinished = true;
        }

        let template = '';
        this.field.forEach((linha, linhaIndex) => {
            template += "<tr>";
            linha.forEach((coluna, colunaIndex) => {
                let classe = '';
                if (ganhador && destaque.tipo === 'linha' && destaque.idx === linhaIndex) classe = 'destaque';
                if (ganhador && destaque.tipo === 'coluna' && destaque.idx === colunaIndex) classe = 'destaque';
                if (ganhador && destaque.tipo === 'diagonal1' && linhaIndex === colunaIndex) classe = 'destaque';
                if (ganhador && destaque.tipo === 'diagonal2' && linhaIndex + colunaIndex === 2) classe = 'destaque';
                template += `<td class="${classe}" onclick=\"Game.selfField(${linhaIndex},${colunaIndex})\">${coluna}</td>`;
            });
            template += "</tr>";
        });
        tabelaElemento.innerHTML = template;
    }
};

Game.start();

