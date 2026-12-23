# إقرأ

Una app para aprender árabe en español. Tiene 28 letras, 80 tarjetas de vocabulario en cuatro temas y ocho juegos con dos niveles. La sección Practicar tiene fichas interactivas para unir, rodear, completar, ordenar, repasar con el dedo y hacer un mini test. Incluye fichas A4 de caligrafía, números, vocabulario, un mini examen y su hoja de soluciones, y 28 fichas ilustradas, una por letra. El PDF reúne 35 páginas A4, una por ficha. Al elegir una ficha se abre su PDF de una sola hoja A4, listo para imprimir desde el visor del navegador. No pide cuenta ni incorpora anuncios ni analítica.

- Prueba local: `python -m http.server 8000` desde esta carpeta y abre `http://localhost:8000/`.
- Publicación: sirve esta carpeta desde HTTPS como sitio estático. Las rutas del manifiesto y el service worker son relativas para admitir subcarpetas.
- El service worker guarda la app al abrirla por primera vez con conexión. Al cambiar archivos de la app, incrementa la versión en `sw.js`.
- El audio usa `speechSynthesis` con una voz en árabe, si el navegador la ofrece. Se prefiere una voz local para que pueda funcionar sin conexión. Si no hay voz, aún se pueden ver todas las letras y palabras y usar los juegos.
- Los nombres de las letras en caracteres latinos son ayudas de lectura, no una transcripción fonética. Las palabras son formas de cita, sin desinencias de caso y con vocales breves cuando ayudan a leerlas.

## Referencias de contenido

- [The Open University: Arabic alphabet](https://www.open.edu/openlearn/mod/oucontent/view.php?id=144236&section=3)
- [ArabicPod101: Arabic Words for Beginners](https://www.arabicpod101.com/blog/2021/09/23/arabic-beginner-words/)
- [Master Arabic: Vocabulary by topic](https://masterarabic.org/arabic-vocabulary)

La app incluye un subconjunto de Noto Sans Arabic. Véase `FONT-LICENSE.txt`.
