# ara1993 · Air Fryer Conversion Lab

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Receitas de forno traduzidas para a cesta da air fryer — temperatura menor, tempo menor, sacudir no meio.**

## O que faz

Converte temperatura e tempo do forno para a air fryer (cerca de 20 °C a menos e 20% menos tempo), ajusta para congelados e espessura e diz quando sacudir ou virar.

## Demo (determinística, offline)

```bash
./bin/ara1993 demo
./bin/ara1993 convert exemplo/convert.json
```

```json
{
  "food": "fries",
  "oven_c": 220,
  "oven_minutes": 25,
  "air_fryer_c": 200,
  "air_fryer_f": 392,
  "minutes": 20,
  "shake_at_minute": 10,
  "preheat_minutes": 3,
  "notes": [
    "single layer with space around each piece crisps best"
  ],
  "warnings": []
}
```

![Print da interface](assets/print.png)

Gráfico gerado pela própria ferramenta (`./bin/ara1993 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1993 serve        # http://127.0.0.1:19930
./bin/ara1993 --version
make check
```

Depois abra o endereço impresso (só 127.0.0.1). A interface é trilíngue: inglês por padrão, com seletor PT/ES e preferência salva.

## API local

| Endpoint | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1993","porta":19930}` |
| `GET /api/demo` | resultado da demo determinística |
| `POST /api/convert` | cálculo principal, corpo JSON como `exemplo/convert.json` |

Todos os endpoints são JSON local; nada sai da sua máquina.

## Testes

```bash
make check
```

Os testes cobrem os cálculos do núcleo, validação, determinismo do gráfico, a página trilíngue (mesmas chaves i18n em EN/PT/ES) e os três READMEs.

## Privacidade

Local e privado: escuta só em 127.0.0.1, zero dependências, sem CDN, sem telemetria, sem rede externa.

## Limites honestos

Um laboratório de conversão, não garantia: tamanho da cesta, potência do ventilador e carga mudam tudo, então confira cedo e com frequência na primeira vez. O manual do fabricante vence em temperatura máxima, acessórios e limpeza. Nunca encha demais a cesta, mantenha as saídas de ar livres, use luvas de forno (a cesta esquenta) e verifique temperaturas internas seguras de carnes e aves com termômetro.

## Licença

MIT © 2026 allyxzs. Parte da família ARA (19xx — Comida, Sabor & Origens).
