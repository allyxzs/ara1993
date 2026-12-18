# ara1993 · Air Fryer Conversion Lab

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Recetas de horno traducidas para la cesta de la freidora de aire — menos temperatura, menos tiempo, sacudir a mitad.**

## Qué hace

Convierte temperatura y tiempo del horno a la freidora de aire (unos 20 °C menos y 20% menos tiempo), ajusta para congelados y grosor y dice cuándo sacudir o voltear.

## Demo (determinista, sin conexión)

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

![Captura de la interfaz](assets/print.png)

Gráfico generado por la propia herramienta (`./bin/ara1993 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1993 serve        # http://127.0.0.1:19930
./bin/ara1993 --version
make check
```

Luego abre la dirección impresa (solo 127.0.0.1). La interfaz es trilingüe: inglés por defecto, con selector PT/ES y preferencia guardada.

## API local

| Endpoint | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1993","porta":19930}` |
| `GET /api/demo` | resultado de la demo determinista |
| `POST /api/convert` | cálculo principal, cuerpo JSON como `exemplo/convert.json` |

Todos los endpoints son JSON local; nada sale de tu máquina.

## Pruebas

```bash
make check
```

Las pruebas cubren los cálculos del núcleo, la validación, el determinismo del gráfico, la página trilingüe (mismas claves i18n en EN/PT/ES) y los tres README.

## Privacidad

Local y privado: escucha solo en 127.0.0.1, cero dependencias, sin CDN, sin telemetría, sin red externa.

## Límites honestos

Un laboratorio de conversión, no una garantía: el tamaño de la cesta, la potencia del ventilador y la carga cambian todo, así que revisa temprano y seguido la primera vez. El manual del fabricante gana en temperatura máxima, accesorios y limpieza. Nunca sobrellenes la cesta, mantén las salidas de aire libres, usa guantes de horno (la cesta se calienta) y verifica temperaturas internas seguras de carnes y aves con termómetro.

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA (19xx — Comida, Sabor y Orígenes).
