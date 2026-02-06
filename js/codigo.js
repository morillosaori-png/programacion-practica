function aleatorio(min, max) {
        return Math.floor(Math.random() * (max - min + 1) + min)
      }

      function eleccion(jugada) {
        if (jugada === 1) return "Piedra 🪨"
        if (jugada === 2) return "Papel 📃"
        if (jugada === 3) return "Tijera ✂️"
        return "MAL ELEGIDO"
      }

      // 1 es piedra, 2 es papel, 3 es tijera
      function iniciarJuego() {
        let jugador = 0
        let pc = 0
        let triunfos = 0
        let perdidas = 0

        while (triunfos < 3 && perdidas < 3) {
            pc = aleatorio(1, 3)
            const entrada = prompt(
                "Elige: 1 para piedra, 2 para papel, 3 para tijera (o cancelar para salir)"
            )

            // Si el usuario pulsa cancelar
            if (entrada === null) {
                alert("Juego cancelado.")
                return
            }

            jugador = parseInt(entrada, 10)
            if (Number.isNaN(jugador) || jugador < 1 || jugador > 3) {
                alert("Entrada inválida. Por favor elige 1, 2 o 3.")
                continue
            }

            alert("PC elige " + eleccion(pc))
            alert("Tú eliges " + eleccion(jugador))

            // COMBATE
            if (pc === jugador) {
                alert("EMPATE")
            } else if (
                (jugador === 1 && pc === 3) ||
                (jugador === 2 && pc === 1) ||
                (jugador === 3 && pc === 2)
            ) {
                alert("GANASTE")
                triunfos = triunfos + 1
            } else {
                alert("PERDISTE")
                perdidas = perdidas + 1
            }
        }

        alert(
          "Resultado final: Ganaste " + triunfos + " veces. Perdiste " + perdidas + " veces."
        )
      }