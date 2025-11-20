class AnalizadorTexto {
    
    // 1. Contar el número total de palabras
    contarPalabras(texto) {
        let contador = 0;
        let enPalabra = false;
        
        for (let i = 0; i < texto.length; i++) {
            let char = texto[i];
            
            if (char !== ' ' && char !== '\n' && char !== '\r' && char !== '\t') {
                if (!enPalabra) {
                    contador++;
                    enPalabra = true;
                }
            } else {
                enPalabra = false;
            }
        }
        
        return contador;
    }

    // 2. Contar los signos de puntuación
    contarSignosPuntuacion(texto) {
        let contador = 0;
        let signos = ".,;:!?¿¡\"";
        
        for (let i = 0; i < texto.length; i++) {
            for (let j = 0; j < signos.length; j++) {
                if (texto[i] === signos[j]) {
                    contador++;
                    break;
                }
            }
        }
        
        return contador;
    }

    // 3. Contar las vocales
    contarVocales(texto) {
        let contador = 0;
        let vocales = "aeiouAEIOUáéíóúÁÉÍÓÚ";
        
        for (let i = 0; i < texto.length; i++) {
            for (let j = 0; j < vocales.length; j++) {
                if (texto[i] === vocales[j]) {
                    contador++;
                    break;
                }
            }
        }
        
        return contador;
    }

    // 4. Contar los consonantes
    contarConsonantes(texto) {
        let contador = 0;
        let vocales = "aeiouAEIOUáéíóúÁÉÍÓÚ";
        
        for (let i = 0; i < texto.length; i++) {
            let char = texto[i];
            let esLetra = false;
            let esVocal = false;
            
            // Verificar si es letra
            if ((char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z')) {
                esLetra = true;
            }
            
            // Verificar si es vocal
            if (esLetra) {
                for (let j = 0; j < vocales.length; j++) {
                    if (char === vocales[j]) {
                        esVocal = true;
                        break;
                    }
                }
            }
            
            if (esLetra && !esVocal) {
                contador++;
            }
        }
        
        return contador;
    }

    // 5. Contar los dígitos
    contarDigitos(texto) {
        let contador = 0;
        
        for (let i = 0; i < texto.length; i++) {
            let char = texto[i];
            if (char >= '0' && char <= '9') {
                contador++;
            }
        }
        
        return contador;
    }

    // 6. Contar palabras que empiezan en mayúscula
    contarPalabrasMayuscula(texto) {
        let contador = 0;
        let inicioPalabra = true;
        
        for (let i = 0; i < texto.length; i++) {
            let char = texto[i];
            
            if (char !== ' ' && char !== '\n' && char !== '\r' && char !== '\t') {
                if (inicioPalabra) {
                    if (char >= 'A' && char <= 'Z') {
                        contador++;
                    }
                    inicioPalabra = false;
                }
            } else {
                inicioPalabra = true;
            }
        }
        
        return contador;
    }

    // 7. Contar palabras que empiezan en minúscula
    contarPalabrasMinuscula(texto) {
        let contador = 0;
        let inicioPalabra = true;
        
        for (let i = 0; i < texto.length; i++) {
            let char = texto[i];
            
            if (char !== ' ' && char !== '\n' && char !== '\r' && char !== '\t') {
                if (inicioPalabra) {
                    if (char >= 'a' && char <= 'z') {
                        contador++;
                    }
                    inicioPalabra = false;
                }
            } else {
                inicioPalabra = true;
            }
        }
        
        return contador;
    }

    // 8. Contar párrafos
    contarParrafos(texto) {
        let contador = 1;
        
        for (let i = 0; i < texto.length; i++) {
            if (texto[i] === '\n') {
                contador++;
            }
        }
        
        return contador;
    }

    // 9. Invertir el texto completo
    invertirTexto(texto) {
        let invertido = "";
        
        for (let i = texto.length - 1; i >= 0; i--) {
            invertido += texto[i];
        }
        
        return invertido;
    }

    // 10. Contar todos los caracteres
    contarTodosCaracteres(texto) {
        return texto.length;
    }

    // 11. Buscar una palabra en el texto
    buscarPalabra(texto, palabra) {
        let encontrada = false;
        let palabraActual = "";
        
        for (let i = 0; i <= texto.length; i++) {
            let char = i < texto.length ? texto[i] : ' ';
            
            if (char !== ' ' && char !== '\n' && char !== '\r' && char !== '\t' && i < texto.length) {
                palabraActual += char;
            } else {
                if (palabraActual === palabra) {
                    encontrada = true;
                    break;
                }
                palabraActual = "";
            }
        }
        
        return encontrada;
    }

    // 12. Contar un carácter en el texto
    contarCaracter(texto, caracter) {
        let contador = 0;
        
        for (let i = 0; i < texto.length; i++) {
            if (texto[i] === caracter) {
                contador++;
            }
        }
        
        return contador;
    }

    // 13. Contar caracteres en posiciones pares
    contarPosicionesPares(texto) {
        let contador = 0;
        
        for (let i = 0; i < texto.length; i++) {
            if (i % 2 === 0) {
                contador++;
            }
        }
        
        return contador;
    }

    // 14. Contar caracteres en posiciones impares
    contarPosicionesImpares(texto) {
        let contador = 0;
        
        for (let i = 0; i < texto.length; i++) {
            if (i % 2 !== 0) {
                contador++;
            }
        }
        
        return contador;
    }

    // 15. Añadir un texto al inicio o al final
    anadirTexto(texto, fragmento) {
        let alInicio = fragmento + " " + texto;
        let alFinal = texto + " " + fragmento;
        
        return { alInicio: alInicio, alFinal: alFinal };
    }

    // Método para analizar todo
    analizarTodo() {
        let texto = document.getElementById('textoEntrada').value;
        
        if (texto === "") {
            alert("Por favor, escribe algo en el área de texto.");
            return;
        }
        
        let palabraBuscar = document.getElementById('palabraBuscar').value;
        let caracterContar = document.getElementById('caracterContar').value;
        let textoAnadir = document.getElementById('textoAnadir').value;
        
        let resultadosHTML = "";
        
        // Ejercicios 1-10
        resultadosHTML += `<div class="resultado-item"><strong>1. Palabras:</strong> ${this.contarPalabras(texto)}</div>`;
        resultadosHTML += `<div class="resultado-item"><strong>2. Signos de puntuación:</strong> ${this.contarSignosPuntuacion(texto)}</div>`;
        resultadosHTML += `<div class="resultado-item"><strong>3. Vocales:</strong> ${this.contarVocales(texto)}</div>`;
        resultadosHTML += `<div class="resultado-item"><strong>4. Consonantes:</strong> ${this.contarConsonantes(texto)}</div>`;
        resultadosHTML += `<div class="resultado-item"><strong>5. Dígitos:</strong> ${this.contarDigitos(texto)}</div>`;
        resultadosHTML += `<div class="resultado-item"><strong>6. Palabras con mayúscula inicial:</strong> ${this.contarPalabrasMayuscula(texto)}</div>`;
        resultadosHTML += `<div class="resultado-item"><strong>7. Palabras con minúscula inicial:</strong> ${this.contarPalabrasMinuscula(texto)}</div>`;
        resultadosHTML += `<div class="resultado-item"><strong>8. Párrafos:</strong> ${this.contarParrafos(texto)}</div>`;
        resultadosHTML += `<div class="resultado-item"><strong>9. Texto invertido:</strong><div class="texto-invertido">${this.invertirTexto(texto)}</div></div>`;
        resultadosHTML += `<div class="resultado-item"><strong>10. Total de caracteres:</strong> ${this.contarTodosCaracteres(texto)}</div>`;
        
        // Ejercicio 11
        if (palabraBuscar !== "") {
            let encontrada = this.buscarPalabra(texto, palabraBuscar);
            resultadosHTML += `<div class="resultado-item"><strong>11. Buscar palabra "${palabraBuscar}":</strong> ${encontrada ? "Sí se encuentra en el texto" : "No se encuentra en el texto"}</div>`;
        } else {
            resultadosHTML += `<div class="resultado-item"><strong>11. Buscar palabra:</strong> (No se ingresó ninguna palabra)</div>`;
        }
        
        // Ejercicio 12
        if (caracterContar !== "") {
            let cantidad = this.contarCaracter(texto, caracterContar);
            resultadosHTML += `<div class="resultado-item"><strong>12. Carácter "${caracterContar}" aparece:</strong> ${cantidad} veces</div>`;
        } else {
            resultadosHTML += `<div class="resultado-item"><strong>12. Contar carácter:</strong> (No se ingresó ningún carácter)</div>`;
        }
        
        // Ejercicios 13 y 14
        resultadosHTML += `<div class="resultado-item"><strong>13. Caracteres en posiciones pares:</strong> ${this.contarPosicionesPares(texto)}</div>`;
        resultadosHTML += `<div class="resultado-item"><strong>14. Caracteres en posiciones impares:</strong> ${this.contarPosicionesImpares(texto)}</div>`;
        
        // Ejercicio 15
        if (textoAnadir !== "") {
            let resultado = this.anadirTexto(texto, textoAnadir);
            resultadosHTML += `<div class="resultado-item"><strong>15a. Texto al inicio:</strong><div class="texto-invertido">${resultado.alInicio}</div></div>`;
            resultadosHTML += `<div class="resultado-item"><strong>15b. Texto al final:</strong><div class="texto-invertido">${resultado.alFinal}</div></div>`;
        } else {
            resultadosHTML += `<div class="resultado-item"><strong>15. Añadir texto:</strong> (No se ingresó ningún texto)</div>`;
        }
        
        document.getElementById('resultados').innerHTML = resultadosHTML;
        document.getElementById('resultadosContainer').classList.remove('oculto');
    }
}

const analizador = new AnalizadorTexto();