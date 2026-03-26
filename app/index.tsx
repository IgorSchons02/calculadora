import React, { useEffect, useState } from "react";
import { Button, StyleSheet, TextInput, View } from "react-native";

export default function App() {
  // conta guarda o que aparece no visor ex: 10+5*2
  const [conta, setconta] = useState("");
  // mandouCalcular serve como um interruptor para o useEffect
  const [mandouCalcular, setMandouCalcular] = useState(false);

  // useEffect vigia o mandouCalcular.
  // se vira true executa o cálculo e desliga o interruptor.
  useEffect(() => {
    if (mandouCalcular === true) {
      let resultadoFinal = fazerCalculo();
      setconta(String(resultadoFinal)); // manda o resultado para o visor
      setMandouCalcular(false); // passa o false dnv
    }
  }, [mandouCalcular]);

  function fazerCalculo() {
    let partes = conta.split(/([+\-*/])/);

    // multiplicação e divisao
    for (let i = 0; i < partes.length; i++) {
      if (partes[i] === "*" || partes[i] === "/") {
        let numero1 = parseFloat(partes[i - 1]);
        let numero2 = parseFloat(partes[i + 1]);
        let resultado =
          partes[i] === "*" ? numero1 * numero2 : numero1 / numero2;

        // manda o valor da conta no luagar dos numeros
        partes.splice(i - 1, 3, resultado);
        i--; //  o índice para não pular outra conta
      }
    }

    // soma e subtração
    for (let i = 0; i < partes.length; i++) {
      if (partes[i] === "+" || partes[i] === "-") {
        let numero1 = parseFloat(partes[i - 1]);
        let numero2 = parseFloat(partes[i + 1]);
        let resultado =
          partes[i] === "+" ? numero1 + numero2 : numero1 - numero2;

        partes.splice(i - 1, 3, resultado);
        i--;
      }
    }
    return partes[0];
  }

  function quandoClica(valorApertado) {
    if (valorApertado === "C") {
      setconta(""); // manda uma string vazia pro visor
    } else if (valorApertado === "=") {
      setMandouCalcular(true); // passa o true para o useEffect calcular
    } else {
      // concatena a string
      setconta(conta + valorApertado);
    }
  }

  const meusBotoes = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "C",
    "0",
    "=",
    "+",
  ];

  return (
    <View style={styles.tela}>
      <TextInput style={styles.visor} value={conta} editable={false} />

      <View style={styles.teclado}>
        {meusBotoes.map((botao) => (
          <View key={botao} style={styles.containerBotao}>
            <Button
              title={botao}
              onPress={() => quandoClica(botao)}
              color={botao === "=" || botao === "C" ? "orange" : "blue"}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, paddingTop: 50, backgroundColor: "white" },
  visor: {
    fontSize: 40,
    marginBottom: 20,
    textAlign: "right",
    color: "black",
    paddingRight: 20,
  },
  teclado: { flexDirection: "row", flexWrap: "wrap" },
  containerBotao: {
    width: "25%", // Garante 4 botões por linha
    padding: 5, // Dá um espaçamento entre os botões
  },
  textoBotao: { fontSize: 30, color: "black" },
});
