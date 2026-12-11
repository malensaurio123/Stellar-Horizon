# TCD | Horizonte Estelar — 1.0.0
**Autor:** Tostada-Chan  
**Objetivo:** revisión local de la biblioteca y las fichas. **No es todavía una versión jugable completa.**  
**Foundry:** mínimo declarado V12, verified declarado V14 por indicación del autor, sin máximo. Adaptación de API para V12 y V13/V14 con ApplicationV2. No se ha ejecutado con una instalación real de Foundry en este entorno; la verificación de ejecución aún está pendiente, incluso en V14. V15/V16 y posteriores no se bloquean por manifiesto, pero no se garantiza su funcionamiento.

## Instalación manual (Windows)
1. Cierra Foundry VTT. Haz copia de seguridad si ya existe una versión de Horizonte Estelar.
2. Abre tu carpeta de datos de usuario de Foundry (desde Setup → configuración, o la ubicación que hayas configurado). Por defecto suele ser `%LOCALAPPDATA%\FoundryVTT\Data\systems`.
3. Si tienes una versión anterior, mueve su carpeta completa fuera de Data/systems antes de instalar (no la dejes como segunda copia dentro de systems). No borres Data/worlds. Descomprime este ZIP dentro de `Data/systems`, de modo que quede `Data/systems/horizonte-estelar/system.json`. No lo instales en `modules` ni dejes dos carpetas horizonte-estelar anidadas.
4. Inicia Foundry. En Sistemas de juego debería aparecer **TCD | Horizonte Estelar**. Crea un mundo de prueba nuevo seleccionando ese sistema.
5. Entra como director. Abre la pestaña nativa Compendios y despliega **Horizonte Estelar**. El inicializador comprueba los registros, reimporta solo los faltantes y no sobrescribe registros con el mismo ID.
6. Abre el Bestiario, Nexo XR-7, una nave, una raza y el manual. Para editar fichas o utilizar contenido en la campaña, importa los documentos al mundo (clic derecho → importar). Los diarios del manual y de los registros pueden importarse al Diario nativo de Foundry.

## Novedades de 1.0.0
Versión de trabajo fijada en 1.0.0 hasta la publicación. 16 nuevos retratos individuales del bestiario (32 en total); el catálogo artístico aún está incompleto. Las imágenes originales y las mecánicas permanecen intactas.

## Novedades de 0.1.68
Fichas y diálogos compactos, guía de actor/objeto en el Anexo A, atlas y catálogo en el Anexo B. 24 compendios, 582 Items, 183 actores y 86 diarios. El compendio Pruebas desaparece; los datos de mundos existentes no se eliminan. Nuevas ilustraciones esquemáticas de catálogo. Requiere validación visual en Foundry y calibración de las entradas nuevas.

## Novedades de 0.1.66
Técnica: perfil, ejecución ofensiva o no ofensiva, costes separados de Psy/Ki/Percepción, módulos de diseño, aprendizaje y consecuencias. Los módulos, requisitos físicos, mantenimiento y efectos especiales se resuelven en mesa; no se seleccionan ni se consumen automáticamente. Receta deja de ser un tipo de Item; las dos entradas del catálogo se convierten a Plano conservando ID y ruta del compendio. Si ya importaste recetas a un mundo, conserva una copia de seguridad y conviértelas a planos antes de actualizar: la migración de documentos de mundos existentes no está probada.

## Novedades de 0.1.65
Bonificadores raciales aditivos vinculados al avatar; base, bono y total visibles. Máximo efectivo 10; XP según base. Selección, cambio y retirada sin acumular puntos; sincronización de razas enlazadas por el GM activo. Pruebas sin ejecución real de Foundry.

## Novedades de 0.1.64
Raza: edición de atributos iniciales y acceso especial, valores 0–10; cero como regla predeterminada. Valores no nulos son excepciones de diseño; no se aplican automáticamente al avatar.

## Novedades de 0.1.63
Raza: perfil, idiomas, acceso especial, biología y ambiente, rasgos y tolerancia a exposición (capítulo IV). Lectura compatible con las 40 razas originales y sus copias de mundo, edición independiente de cada sección. No cambia accesos, daño, estados ni atributos del avatar automáticamente. La exposición tiene fórmula de consulta validada, no integración de combate.

## Novedades de 0.1.62
Profesión: perfil, disciplinas abiertas editables, formación, referencias de repertorio por disciplina y oportunidades laborales. Conserva los 26 registros y sus 260 disciplinas. Las nuevas referencias son de consulta, no otorgan aprendizaje ni alteran bonificaciones previas. No se implementan contratos ni salarios automáticos.

## Novedades de 0.1.61
Plano: perfil, requisitos permanentes, materiales por producto, calidad, presupuesto por lote y etapas configurables con referencia opcional a plantillas. Se preservan datos históricos. No se implementan proyectos, reservas ni fabricación automática. Recetas y objetos genéricos sin cambios.

## Novedades de 0.1.60
Munición: perfil de identidad y capacidad solo en Principal; modificadores, carga especial, imbuición, condiciones y conservación en Uso y efectos. Subtipo y procedencia libres. Bonificador fijo o fórmula de daño sustitutiva, con tipo opcional. Recuperación y reutilización descriptivas. Un solo tipo de daño por ataque; los efectos especiales se resuelven en mesa.

## Novedades de 0.1.59
Munición: perfiles editables, apilamiento y consumo desde el inventario compatible, daño/impacto y efectos en chat. Para activar el consumo de inventario, configura el arma con familia compatible, capacidad interna y disponible en 0, y consumo positivo. Modificaciones pasa a Componentes; las instancias antiguas conservan compatibilidad.

## Novedades de 0.1.58
Materiales: propiedades 0–5 y pureza opcional, procedencia y compatibilidad, valores comerciales independientes, cantidad por unidad comercial, apilamiento de lotes idénticos y separación. Configura masa/dimensiones cuando el catálogo no las define. Los materiales medidos admiten hasta tres decimales; las dosis, cargas y unidades son enteras. Sin bonificaciones automáticas ni consumo por fabricación todavía.

## Novedades de 0.1.57
Libros y manuales: Contenido legible y editable, lectura libre o comprensión y estudio 3d8, requisitos permanentes y condiciones, progreso personal persistente, referencias a enseñanzas y descubrimiento de entradas estructuradas sin otorgar dominio.

## Novedades de 0.1.56
Herramientas: métodos profesionales configurables en Propiedades y ejecución con Trabajar desde el inventario. Confirma requisitos y tiempo; resolución rutinaria o 3d8, registro de resultado y complicación. No crea recursos ni aplica reparaciones automáticamente.

## Novedades de 0.1.55
Equipo y herramientas: perfil configurable, módulos, comercio, uso directo o prueba de atributo, energía y desgaste opcionales. Las unidades idénticas se apilan al importar; en edición puedes separar una unidad para usarla o modificarla. No se consume un equipo reutilizable al usarlo.

## Novedades de 0.1.54
En modo edición, abre Contenido de un contenedor, arrastra objetos desde el directorio o compendio y define cantidad y dimensiones. Al arrastrar el contenedor preparado al inventario de un actor se crean sus objetos reales. En contenedores de actores también puedes seleccionar objetos existentes y moverlos sin duplicar. Consulta `CHANGELOG.md`.

## Novedades de 0.1.34
Las criaturas tienen Vida, ocho atributos, defensas enfrentadas y ataques/habilidades configurables. El VD aporta a su defensa pasiva; los ataques en área se resuelven individualmente sobre los objetivos marcados. Los efectos se publican en chat y requieren resolución manual. Consulta `CHANGELOG.md`.

## Novedades de 0.1.33
La ficha real se organiza en Principal, Inventario y Notas; incluye ocupación y estatus socioeconómico narrativos, ocho atributos hasta 5 y Vida ajustable. El avatar conserva sus cinco pestañas, sin el campo visible de historia. Consulta `CHANGELOG.md` para el historial unificado.

## Qué contiene (descripción histórica de la alfa inicial)
- 22 paquetes nativos, 460 documentos principales: 13 capítulos del manual (163 páginas), 45 registros del universo, 27 diarios de trabajos (incluye 26 profesiones), 40 razas, 26 profesiones y sus 260 disciplinas descritas, 16 trasfondos, 26 aptitudes, 11 técnicas, 32 materiales, 16 armas, 14 protecciones, 16 consumibles/municiones/cartuchos, 17 equipos y herramientas, 10 contenedores, 12 componentes/modificaciones, 7 recetas/planos, 100 criaturas, 12 vehículos, 10 asistentes IA/robots, 5 actores de ejemplo, 4 planetas y 1 diario de capacidades reservadas (40 páginas).
- Fichas Actor e Item con ApplicationV2, índices verticales, hasta cinco pestañas, colores cian y azul oscuro, cabecera y recursos. Datos básicos editables al importar; propiedades ampliadas legibles y editables como JSON desde Notas/Descripción. No es todavía el editor completo de selectores.
- Motor inicial de 3d8, DC y modificador, derivados, Vida, capacidad de carga, coste de XP y cálculo máximo de Éter. Tiradas de atributos/derivados por botón; no aplica daño ni gasta recursos por sí mismo. Inventario básico con peso, equipar/desequipar y abrir Items.
- Imágenes WebP locales: cinco diseños conceptuales generados, recortes de algunas ilustraciones, y tarjetas esquemáticas generadas mediante dibujo vectorial/raster para el resto. No son 100 ilustraciones naturalistas originales. Los números que aparecen en los conceptos visuales no son reglas del juego.
- **Brazalete Nexo XR-7:** comunicador, traductor adaptativo, escáner, monedero/tarjeta y cambio entre monedas virtuales admitidas por el Banco Universal. El módulo cinético es opcional; no concede AC sin módulo/cartucho. Precio provisional 650 X; el dinero terrestre y las operaciones bancarias son ficticios. Sus funciones están documentadas, no automatizadas.

## Si un compendio aparece vacío
La distribución incluye bases LevelDB nativas en formato de registro WAL/manifest (el motor LevelDB las recupera al abrir), construidas sin la CLI oficial porque npm no estuvo accesible. Se verificaron las claves, CRC, contenidos y relaciones de páginas con un lector propio, pero no se pudo abrir Foundry ni ClassicLevel aquí. También se incluye el JSON original y un inicializador mediante la API de Foundry.
- En un mundo de prueba, como GM, abre F12 → Consola y ejecuta:
  `await game.horizonteEstelar.seed()`
- Si el sistema carga pero los compendios de sistema no aceptan la importación, como alternativa explícita puedes crear copias nativas de mundo:
  `await game.horizonteEstelar.seed({worldFallback:true})`
  Esto crea paquetes `world.he-*`; no borra los paquetes del sistema. No ejecutar ambas opciones innecesariamente. Si el mundo ni siquiera abre, conserva los archivos y el error de F12/registro de Foundry para diagnóstico.
- Las capacidades reservadas se encuentran en un paquete configurado como GM/ayudante de GM al inicializar. Como contenido distribuido en un sistema, su fuente JSON no es confidencial ante alguien que inspeccione los archivos. Los secretos de campaña reales deberán almacenarse en diarios del mundo con permisos adecuados, no en el paquete distribuido.

## Estructura para aprender y mantener
```
horizonte-estelar/
  system.json          # manifiesto, tipos y carpetas de compendios
  scripts/main-013.mjs      # registro y arranque
  scripts/models.mjs    # esquemas Actor e Item
  scripts/rules.mjs     # fórmulas puras
  scripts/sheets.mjs    # contexto, pestañas y acciones de ficha
  scripts/seed.mjs      # comprobación/importación idempotente
  templates/*.hbs      # HTML de las fichas
  styles/holograma-013.css # estilos aislados del resto de Foundry
  data/*.json          # fuentes de contenido por paquete
  packs/*              # LevelDB preparado para recuperación
  assets/              # imágenes locales
  docs/                # manual y catálogos completos en Markdown
  tools/               # empaquetador y utilidades
  tests/               # informes de comprobación local
```
Para modificar un objeto de prueba dentro de Foundry, impórtalo primero al mundo. Para modificar la distribución, edita la fuente JSON correspondiente y vuelve a compilar en una copia de desarrollo; no ejecutes el empaquetador sobre una base de un mundo abierto. Herramienta oficial para el empaquetado futuro: https://github.com/foundryvtt/foundryvtt-cli . Documentación de ApplicationV2: https://foundryvtt.com/api/v14/modules/foundry.applications.sheets.html .

## Limitaciones y siguiente paso
Los perfiles de bestiario, armas, precios, vehículos, aptitudes, recetas y capacidades de ejemplo son semillas de revisión, no resultados de playtest. Los ataques de criatura y sus capacidades especiales son perfiles consultables; algunos requieren que el director precise su efecto. Los recursos extraíbles propios de las criaturas figuran en la ficha, no todos existen como Item independiente. Los 260 nombres de disciplinas se incorporan a las profesiones y diarios, no 260 poderes balanceados. Algunos materiales por unidad distinta de kg tienen masa pendiente de configuración.
Faltan automatización de acciones/reacciones, daño localizado, condiciones, consumo de Éter, aprendizaje, requisitos, XP, banca, comercio/Karma, fabricación, rutas, calendario, vehículos e IA, permisos completos, editor de propiedades y asistentes, y pruebas de juego. Los campos básicos ya se pueden editar y consultar, pero no deben interpretarse como todos los sistemas implementados. No hay cobros ni servicios monetarios reales.

**Revisión recomendada:** comprobar apertura, lectura y edición tras importar, tiradas 3d8, integridad de páginas, representación de imágenes, comportamiento al redimensionar, y que no haya errores de consola. Esta es una alfa para aprobar la biblioteca y estética antes de desarrollar las automatizaciones.

## Historial de versiones

Consulta [CHANGELOG.md](CHANGELOG.md) para el historial completo, incluidas las entradas recuperadas de las versiones anteriores. La descripción inicial de contenido y limitaciones de este README corresponde a la etapa de alfa de compendios; las mejoras posteriores están registradas en el historial.

### Prueba de vehículos (0.1.41)

1. Importa dos vehículos desde el compendio. Abre uno en modo edición y asigna un operador a una estación de Piloto o Artillero en Operaciones. Registra sus atributos y autoriza la familiarización, o valídala con una prueba en modo bloqueado.
2. En Combate, pulsa + y crea un ataque manual o asistido, asociándolo al nombre exacto de la estación. Configura una fórmula como `2d6`, precisión, alcance y recurso. No se crean armas gratis al importar un chasis.
3. Bloquea la ficha, marca un token objetivo, pulsa el lanzador de dados del ataque, elige casco o módulo accesible y confirma los requisitos. Si acierta, el DJ puede aplicar daño con los multiplicadores del chat.
4. Para reparar, crea un registro de reparación asociado al nombre exacto de una parte, con etapas, dificultad, restauración y requisitos. En modo bloqueado resuelve cada etapa después de confirmar los materiales y tiempo. Una pieza destruida requiere reemplazo/reconstrucción autorizados en edición.

La implementación es una base de pruebas del capítulo IX. El director controla economía de acciones, alcance, condiciones, contratos y suministros de reparación; las referencias importadas no transfieren propiedad ni modifican el compendio.

### Prueba de combate vehicular (0.1.42)

1. Importa dos vehículos y coloca sus tokens. En Operaciones asigna y autoriza estaciones de Piloto, Artillero y Sensores con sus atributos.
2. En Combate, modo edición, crea un perfil de ataque manual/asistido y uno de intercepción. Configura estación, precisión, daño, alcance, munición/energía y, para la amenaza interceptable, guiado. Los perfiles sugeridos son ejemplos editables, no armas instaladas automáticamente.
3. Bloquea la ficha, marca el objetivo con T. Usa detección/fijación y luego un ataque asistido. Selecciona casco o componente y cobertura.
4. Como DJ, abre el vehículo atacado y pulsa Evasión o ejecuta la intercepción. Selecciona el ataque pendiente. Si la defensa tiene éxito, el mensaje original queda anulado; si falla, aplica daño desde el mensaje original.
5. En combate iniciado con el vehículo incluido, se registran acción por estación/operador, reacciones, movimiento compartido y cadencia. Fuera de combate se valida manualmente. Para recargar escudos configura generador, coste y estación de Ingeniería.

Los ataques de fichas personales contra vehículos siguen resolviéndose mediante daño externo. Los operadores son registros con atributos propios; la asignación no sincroniza automáticamente acciones con otras fichas. El DJ confirma alcance, escala, requisitos y adjudicación de circunstancias.

### Correcciones de configuración (0.1.43)

En Operaciones asigna un operador a una estación, con su función y atributos. Autoriza si el director confirma conocimiento previo, o usa Comprensión en modo bloqueado. En Combate, desbloquea y pulsa una maniobra para seleccionar la estación y su DC libre; un arma sin estación explícita busca un artillero autorizado. Los perfiles usan selectores de estación, módulo y tipo de daño. En modo bloqueado, una maniobra o arma sin operador autorizado abre una guía con acceso a Operaciones. Evasión sin ataque pendiente permite una prueba libre, que no anula impactos; con ataque pendiente sigue usando la defensa activa del manual.

### Blindaje y configuración simplificada (0.1.44)

En Combate, activa modo edición y pulsa Umbral efectivo. Define el umbral base, la durabilidad máxima y actual del casco; usa la casilla de rellenar únicamente si instalas o reparas el blindaje. El umbral efectivo se calcula automáticamente según el desgaste (9.7 del manual). Los escudos y otros ajustes se encuentran bajo Escudos y ajustes avanzados. Los formularios de armas, estaciones y componentes conservan los campos anteriores en Configuración avanzada.

## 0.1.67 — Trasfondos
Ficha independiente según manual V: perfil, beneficios, contactos y recursos, descripción; referencias opcionales de aprendizaje. Conserva los 16 trasfondos originales sin otorgar atributos, dinero o capacidades automáticamente.
