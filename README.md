# ArabKuest

Academia web estática en español para árabe estándar. Basada en los identificadores y datos de las 12 lecciones de Al-Miftah. Contenido añadido original, sin recursos de terceros en tiempo de ejecución, música, publicidad, pagos o cuentas.

## Publicación en Cloudflare Pages
Subir el contenido de esta carpeta como proyecto nuevo mediante Workers & Pages → Create → Pages → Direct Upload (o un repositorio ArabKuest independiente, sin build command y directorio de salida raíz). No conectar ni modificar proyectos GeoKuest o LatinKuest. El proyecto funciona con archivos estáticos.

La URL definitiva depende de la disponibilidad del nombre y de la cuenta autenticada. Una vez confirmada, añadir una etiqueta canonical al index.html y configurar sitemap.xml y robots.txt con la URL real. No se asigna un dominio aún no confirmado. La aplicación ya incluye título, descripción, Open Graph, datos estructurados y HTML inicial indexable. Las vistas interactivas usan fragmentos de URL.

## Progreso
ArabKuest usa arabkuest_state_v1. Si existe almiftah_state_v1 en el mismo origen, importa el progreso compatible automáticamente. Para otro origen, exportar el JSON de Al-Miftah (si no tiene función de exportación, consultar el archivo original y extraer su almacenamiento local con asistencia técnica) e importarlo desde Ajustes. Se conservan XP, gemas como monedas, IDs de lecciones, racha y preferencias compatibles. No se puede acceder a storage de otro origen. El almacenamiento es local, no sincronizado.

## Revisión
Referencias gramaticales: Ryding (Cambridge University Press, 2005), Modern Standard Arabic Grammar (JSTOR). Ocho lecturas didácticas originales y un fragmento breve del texto clásico al-Ājurrūmiyyah de Ibn Ājurrūm (m. 1323), con fuente y traducción propia. El vocabulario y ejercicios no han sido revisados por un especialista externo: esta es una primera edición. La síntesis de voz depende del dispositivo. El modo sin conexión requiere el primer acceso en HTTPS y caché del navegador.
