# Las teclas del portfolio

Las dos figuras, sus símbolos, los guantes y la chispa se construyen por código. No hay ficheros nativos de Blender, texturas externas ni fuentes que instalar. La página recibe dos archivos estáticos. Las herramientas de este directorio solo intervienen al cambiar la pieza.

## Regenerar desde la raíz del proyecto

Usa Python 3.11 y FFmpeg con `libx264`. La exportación original se hizo con FFmpeg 9.0.1. El paquete `bpy` ejecuta Blender y Cycles localmente.

```sh
python3.11 -m venv mockups/teclas/.venv
. mockups/teclas/.venv/bin/activate
python -m pip install -r herramientas/teclas/requirements.txt
python -B herramientas/teclas/accion.py
python -B herramientas/teclas/exportar.py
```

La primera orden de Python tras la instalación crea los 54 PNG RGBA de 960 × 480 en `mockups/teclas/render/`. Usa CPU de forma predeterminada. En un Mac compatible, añade `--metal` a `accion.py` para usar la GPU. El ruido residual del trazado de rayos puede variar ligeramente entre ejecuciones.

Para revisar solo unas poses antes de lanzar el render completo, escribe los números de fotograma al final. Usa otra carpeta para no mezclar los borradores con la secuencia final.

```sh
python -B herramientas/teclas/accion.py --salida mockups/teclas/borrador --ancho 640 --muestras 8 0 7 13 19 24 28 39 43
```

## Editar la escena

- `taller.py` construye los perfiles biselados y cóncavos, las caras, el calzado, los guantes y la estrella. También fija los materiales, las luces y la cámara ortográfica.
- `accion.py` interpola las poses de cada cuerpo y cada mano en el espacio de la escena. El encuentro de las palmas ocupa los fotogramas 19 y 20. Las trayectorias de los pies determinan las sombras proyectadas y su intensidad al despegar. El 53 vuelve a la pose del 0.
- `exportar.py` escribe `public/media/teclas/reposo.webp` y `public/media/teclas/choque.mp4`. Los PNG de trabajo y el entorno de Python quedan fuera de Git.

## Cómo se reproduce

El padre da la anchura a `<Teclas locale={locale} />`. La portada reserva una caja de proporción 2:1 junto a la foto. El cartel de 480 × 240 se mantiene si se reduce el movimiento, falta JavaScript o falla el vídeo. Si solo falla el cartel, al terminar se conserva el último fotograma dibujado.

La secuencia de 2,25 s va a 24 fotogramas por segundo y carece de audio. El MP4 cuadrado sincroniza dos mitades de 480 × 240. Arriba va el color compuesto sobre `#FAF5E8` para comprimir mejor los bordes. Abajo va el canal alfa como imagen gris. `src/scripts/teclas.ts` retira el fondo de los píxeles semitransparentes en cada fotograma y dibuja solo el resultado RGBA. Si cambias el tamaño o el color de composición, ajusta también el lienzo en `Teclas.astro` y la función `componer`.

El saludo se reproduce una vez al entrar en pantalla. El botón nativo permite repetir el gesto con un toque, un clic, Intro o Espacio. Si el navegador pide ahorrar datos se espera a la primera pulsación antes de cargar el vídeo.

[Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/#range-requests) sirve el MP4 completo. La escena lo pide una sola vez y reproduce el archivo desde una URL local. Así WebKit puede reiniciar el gesto sin depender de peticiones por rangos. Al salir de la portada o activar el movimiento reducido se cancela la descarga pendiente o se libera esa URL.

Al pulsar se importa `src/scripts/chispa.ts`. En el fotograma 39, a los 1,625 segundos, la estrella empieza a salir de las manos. El vuelo sigue una curva hasta el portátil de `Firma.astro`. El origen está al 50 % del ancho y el 37 % de la altura de la caja. Si cambia el momento de la entrega, actualiza `ENTREGA` en `exportar.py`, vuelve a exportar el vídeo y revisa la posición de partida de `trazarVuelo`.

En Firefox, después de una pausa o una tarea larga, el reloj del vídeo puede ir por detrás de la imagen que recibe el lienzo. Para sincronizar la salida con la pose dibujada, el exportador pinta de azul los primeros 16 × 16 píxeles de la mitad de color durante los fotogramas 39 a 43. Esa esquina tiene opacidad cero en toda la secuencia. El exportador descodifica el MP4 y comprueba la señal y su transparencia en las 54 poses. Al dibujar, `teclas.ts` lee el centro de la esquina de los mismos píxeles que ya tiene que procesar. La primera pose azul lanza la estrella una sola vez. Si se saltan las cinco poses, el choque acaba sin vuelo.

Al revisar, comprueba los dos idiomas, el foco por teclado y el fondo crema en ambos temas. Verifica que la animación se pause al salir de pantalla, que al terminar se pueda repetir sin bucle y que la navegación de Astro desmonte la instancia anterior. Prueba que se pueda interrumpir el vuelo al desplazar la página, cambiar de tamaño o elegir movimiento reducido.

## Pruebas de la entrega de la estrella

- En Firefox, compara la pose del lienzo con el vídeo cuando aparece la estrella en el DOM. El navegador puede anunciar el fotograma 39 mientras aún pinta el 30, o el 44 mientras pinta el 36. Ambos avisos deben dejar el vuelo pendiente hasta que las manos entreguen la estrella. Debe salir una sola vez.
- Si una tarea bloquea la página durante 280 ms en el fotograma 38 y el vídeo ya ha pasado del 43, la estrella debe quedarse en el vídeo. Una pausa real al salir de pantalla sí conserva el tiempo que le quedaba al gesto. Repite la prueba tras reanudar, con bloqueos de 180, 208 y 215 ms. Si aparece el vuelo, verifica que la pose del lienzo siga entre la 39 y la 43.
- A 280 y 304 px, y a 390 px con letra de 22 px, la foto baja debajo de las teclas. La estrella tiene que bordear la frase por la izquierda. Prueba también el texto inglés a 589 y 593 px y el espaciado de lectura ampliado. Al enfocar el botón con Tab se oculta la pista y se conserva el contorno.
- Con zoom táctil, deja visible solo una de las dos puntas del recorrido y pulsa la parte visible del botón. Se reproduce el choque de manos y la estrella se apaga en el vídeo. Cuando vuelvan a verse ambos extremos, una nueva pulsación debe recuperar el vuelo.
- En WebKit, pulsa varias veces seguidas durante el saludo, con unos 200 ms entre pulsaciones. Las teclas tienen que terminar el gesto y lanzar una sola estrella. Comprueba en la red que cada repetición reutilice la descarga de la misma escena.
