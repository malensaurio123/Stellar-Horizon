## 1.0.0
- Fixed localization of dynamic sheet labels, attributes, resources, tabs and identity prompts.
- Fixed localization of combat zones, chat headings and several dialog controls.
- Preserved stored names, mechanical identifiers and all compendium data.

- Weapons in inventory are displayed in Combat, including unequipped, stored and broken weapons.
- Versión fija de trabajo previa a publicación.
- 16 retratos nuevos del bestiario y actualización de las rutas de retrato y prototipo.
- Conservación de ilustraciones existentes. Catálogo artístico incompleto.

## 0.1.69
- Retirada de la carpeta residual Pruebas de los compendios del mundo.
- 16 ilustraciones individuales de criaturas; iconos de Foundry en las entradas sin ilustración individual.
- Conservación de ilustraciones originales y de las fichas.

## 0.1.68
- Fichas y ventanas compactas; reglas y fórmulas en el manual.
- Catálogo ampliado y perfiles estructurados; 40 planetas, libros y objetos genéricos.
- Eliminado el compendio Pruebas.
- Manual de 13 capítulos con guía de uso y atlas.
- Se conserva el arte original y los identificadores de las entradas no experimentales.

# Historial de cambios — TCD | Stellar Horizon

---

Autor: Tostada-Chan.

Historial unificado de la alfa 0.1.0–0.1.67, del más reciente al más antiguo. Las 22 entradas originales se conservan completas (solo se normaliza el nivel del encabezado). Otras tres proceden del README de su versión y ocho son resúmenes recuperados de distribuciones históricas, identificados como tales. Las reglas y limitaciones antiguas describen su versión, no necesariamente la vigente.

---

## 0.1.67 — Trasfondos
- Ficha independiente editable, con datos históricos conservados y referencias de aprendizaje sin otorgamiento automático.
- Sin modificación de compendios, imágenes ni demás plantillas.

## 0.1.66 — Técnicas y unificación de planos
- Ficha independiente de Técnica; costes mixtos validados antes de gastar, tiradas opcionales, requisitos y efectos, módulos de diseño y aprendizaje.
- Eliminado tipo Receta; dos entradas convertidas en Plano con los mismos ID y recursos. Migración de copias de mundos no verificada.

## 0.1.65 — Bonificadores raciales del avatar

- Los valores raciales se suman al atributo base, máximo efectivo 10. XP y compras siguen usando el valor base. La selección, sustitución y retirada actualizan una única fuente de bono. El GM activo sincroniza las definiciones vinculadas y los accesos configurados.

## 0.1.64 — Configuración de atributos raciales

- Atributos fundamentales y especiales editables en Principal; acceso especial en el mismo diálogo. Validación 0–10, cero en especiales no habilitados. Cero predeterminado conforme al manual; valores distintos identificados como excepciones. No hay aplicación automática al avatar.

## 0.1.63 — Razas (capítulo IV)

- Perfil, idiomas, biología, rasgos fijos/escalables, derivados, dominio y exposición. Ocho tolerancias originales reconocidas con umbrales 15/20/25/30 %.
- Los catálogos y compendios quedan intactos; edición por sección y consulta actualizada. Sin integración automática al motor de daño ni cambios de acceso del avatar.

## 0.1.62 — Profesiones (capítulo V)

- Perfil, disciplinas abiertas, formación, repertorio referenciado y oportunidades laborales. Lectura compatible con las semillas históricas y edición independiente.
- Las nuevas referencias no conceden capacidades. No se modifica el motor de aprendizaje ni los bonos heredados. Contratos, salarios y prueba visual pendientes.

## 0.1.61 — Ficha de plano (capítulo VIII)

- Perfil, requisitos, atributos permanentes, materiales, costes, calidad, etapas y complicaciones. Referencias opcionales por UUID.
- Conservación de registros antiguos, sin sobrescribir compendios. Plano no físico y separado del proyecto. Recetas y objeto genérico intactos.
- Pendiente de ejecución en Foundry y motor de proyectos.

## 0.1.60 — Ficha de munición separada

- Principal: perfil único, identificación, subtipo libre, procedencia y capacidad. Uso y efectos: modificadores, imbuición, relleno, condiciones y conservación. Diálogos independientes; mantienen los datos de las otras secciones.
- Daño fijo adicional o fórmula sustitutiva validada; cambio opcional de tipo de daño. Los perfiles anteriores conservan el modo de bonificador fijo. Recuperación y reutilización descriptivas.
- Sin cambios en los compendios ni migración destructiva. El daño de varios tipos y la aplicación automática de condiciones siguen pendientes; prueba visual en Foundry pendiente.

## 0.1.59 — Municiones y unificación de mejoras

- Perfil editable de munición: familia, formato ficticio, fabricante, modelo, material, relleno, imbuición, efecto, condición, duración, daño e impacto adicionales, tipo de daño opcional, cargas por unidad, fragilidad y conservación. Fabricación descriptiva.
- Apilamiento de lotes completos idénticos; selección de pila transportada compatible al atacar, consumo de unidades/cargas al confirmar, eliminación al agotarse y efectos en chat. Modo de inventario opcional separado del contador interno legado.
- Las tres modificaciones del catálogo pasan a Componentes conservando IDs y datos; el tipo antiguo permanece registrado por compatibilidad de mundos, con ficha de componente y creación nueva deshabilitada. Manual actualizado. No hay conversión destructiva de objetos ya importados.
- Seis armas a distancia del catálogo preconfiguradas; perfiles anteriores ya importados no se sobrescriben. Efectos especiales, fabricación y recarga física se resuelven en mesa. Pruebas simuladas: 32 archivos superados, 19 fallos históricos sin cambios. Prueba visual en Foundry pendiente.

## 0.1.58 — Materiales

- Principal, Propiedades, Comercio y Descripción: familia y unidad comercial, pureza opcional, origen, presentación, compatibilidad, aplicaciones, limitaciones, conservación y propiedades estándar/personalizadas 0–5. Datos físicos adicionales opcionales; ausencia de propiedad distinta de cero.
- Los 32 materiales conservan las propiedades y rangos comerciales de su catálogo sin migración destructiva. Referencia y bandas locales y Ashlarot X, USD ficticios independientes, valoración de lote y factor de calidad orientativo; sin intercambio automático ni ajuste universal por pureza.
- Apilamiento de lotes idénticos desde el inventario y al incorporar materiales en contenedores de actor; separación de cantidades en modo edición. Cantidades fraccionarias hasta tres decimales para medidas, enteras para unidades, cargas y dosis. Peso y capacidad se calculan por unidad comercial. No se copian existencias de otros actores.
- Extracción, consumo por recetas, masa no definida en el catálogo, dimensiones y requisitos de fabricación siguen pendientes de configuración o resolución manual. No hay bonificaciones automáticas por propiedades. Pruebas simuladas: 31 archivos superados, los mismos 19 fallos históricos. Compendios intactos; prueba visual en Foundry pendiente.

## 0.1.57 — Libros y manuales

- Tres pestañas: Principal, Contenido y Descripción. Contenido legible, autor, idioma, tema, lectura libre o estudio, requisitos permanentes, dificultades y bloque de tiempo configurables.
- Comprensión y desarrollo mediante tiradas nativas 3d8, progreso por lector y fuente, una marca por éxito de desarrollo; fallos conservan progreso. Sin adquisición automática, sin repetir bloques mediante Inspiración.
- Referencias existentes conservadas, edición mediante selector o arrastre; descubrimiento de aptitudes/técnicas estructuradas en Formación sin adquirir grado ni marcas. Idiomas, condiciones y tiempo se confirman manualmente.
- Compendios sin modificar. Prueba visual en Foundry pendiente.

## 0.1.56 — Herramientas profesionales

- Perfil específico de métodos de trabajo editable: actividad, complejidad, método, objetivo, tiempo, requisitos, instalación, insumos, calidad máxima, resolución rutinaria o prueba de atributo, dificultad sugerida, resultado y complicación.
- Ejecución desde el inventario mediante Trabajar, con confirmación de requisitos, tirada nativa y registro de resultado en chat. Conserva energía y desgaste por unidad, apilamiento y separación de la versión anterior.
- Los siete modelos de herramientas del catálogo presentan métodos iniciales derivados de su descripción, sin alterar los compendios ni imponer rendimientos o DC universales. Los resultados, existencias, etapas y reparaciones se validan manualmente.

## 0.1.55 — Equipo y herramientas

- Perfil de función, tecnología, requisitos, compatibilidad, efectos, uso directo o prueba 3d8 de atributo fundamental, energía y desgaste opcionales; resultados en el chat nativo.
- Composición, ranuras, módulos registrados y comercio editables desde cero, manteniendo registros antiguos y configuración cinética. Los efectos especiales y la instalación profesional siguen bajo resolución del director.
- Apilamiento de unidades equivalentes al importar al inventario o añadir desde catálogo a un contenedor real. No se mezclan estados, cargas, durabilidad, modificaciones, ubicaciones ni equipamiento distintos. Separación de unidades en modo edición; uso con desgaste/energía y equipamiento anatómico o cinético requieren una unidad individual. Uso reutilizable no elimina unidades.
- Pruebas con simulaciones; presentación y ejecución en Foundry pendientes de prueba local.

## 0.1.54 — Contenido inicial editable de contenedores

- La pestaña Contenido muestra capacidad, masa y unidades también para definiciones independientes. Permite añadir objetos físicos desde el directorio/compendio, editar cantidad y dimensiones, retirar entradas y preparar contenedores anidados.
- Al incorporar un contenedor preparado al inventario mediante la ficha, se crean instancias reales con identificadores nuevos y referencias de almacenamiento; el perfil inicial no se conserva en la instancia. Las definiciones originales permanecen intactas.
- Los contenedores de actores permiten seleccionar objetos del inventario y moverlos, o incorporar definiciones físicas directamente. Se mantienen límites de volumen, dimensiones, masa, compatibilidad, unidades y protección.
- La transferencia entre actores continúa pendiente. La creación de contenido inicial se realiza mediante las rutas de incorporación de la ficha del sistema; la ejecución en Foundry queda pendiente de prueba local.

## 0.1.53 — Contenedores y almacenamiento físico

- Perfil editable de volumen útil, carga estructural, límites dimensionales, unidades, compatibilidad, acceso, compartimentos y protección de fragilidad.
- Dimensiones exteriores por unidad configurables en todos los objetos físicos.
- Contenido vinculado a instancias del mismo actor; movimiento de pilas completas, retirada, anidación sin ciclos y carga computada una sola vez. Equipar el contenedor transporta su contenido; guardarlo no equipa sus armas o armaduras.
- Uso de consumibles guardados en contenedores transportados y protección de fragilidad sugerida automáticamente (mayor protección intacta, no acumulativa). Cero protección del contenedor roto.
- Los valores no medidos se dejan en cero; para guardar se requiere volumen y, si el destino tiene límites dimensionales, medidas exteriores. Acceso en combate, compartimentos, conservación y transferencias se arbitran manualmente.

## 0.1.52 — Consumo de pilas

- El uso confirmado descuenta una dosis del objeto incrustado y elimina la pila al agotar la última unidad.
- Se conserva la unidad abierta hasta agotar sus dosis; se refresca el inventario y se muestran unidades y dosis restantes en chat.
- Se valida el estado de la pila al ejecutar, sin consumir al cancelar ni al repetir con Inspiración.

## 0.1.51 — Consumibles

- Ficha de uso, dosis, recuperación, ataque, efectos, fragilidad y conservación; receta editable y materiales por unidad.
- Apilamiento de consumibles idénticos al incorporarlos al inventario, respetando estado, equipamiento y propiedades. Las unidades abiertas no se fusionan automáticamente.
- Uso desde inventario equipado, consumo de una dosis, curación propia y Éter limitados a la reserva, ataques con el flujo de daño existente. Incidentes de envase bajo confirmación del director.
- No se automatizan caducidad, condiciones, resurrección, fabricación ni presupuesto de acciones personales. No se modifican munición ni cartuchos.

## 0.1.50 — Componentes

- Ficha editable: propiedades, función, compatibilidad, durabilidad, ajustes explícitos, fabricación, reparación y comercio.
- Materiales por unidad con cantidades y unidades, coste directo estimado y sustituciones. Registro de requisitos profesionales, taller, etapas, atributo, acceso especial y tiempo.
- Importación de definiciones en composición de armas y armaduras (copia de perfil, no transferencia de inventario), respetando ranuras; partes vehiculares heredan configuración y durabilidad.
- Los bonos adicionales se aplican mediante los mecanismos existentes. No se automatizan producción, reservas, desmontaje ni dependencias narrativas.

## 0.1.49 — Cartuchos cinéticos

- Ficha de cartucho: capacidad, carga restante, familia, fragilidad, conservación y fabricación.
- Dispositivo cinético configurable en equipamiento; reconocimiento de los MK-I/MK-II existentes.
- Instalación y retirada desde inventario, una fuente activa, separación de unidades de un lote, conservación de carga restante y límite del dispositivo. Sin recuperación por descanso.
- La reserva cinética instalada utiliza el daño existente; la recarga manual positiva se bloquea. Acción principal y compatibilidad de vestimenta bajo supervisión del director.

## 0.1.48 — Armaduras

- Propiedades, composición y comercio con formularios disponibles incluso en fichas nuevas y resúmenes en consulta.
- Absorción porcentual configurable (80 % por defecto para conservar la resolución anterior); excepciones por tipo de daño y ajustes de piezas. Se escala por durabilidad restante tras la protección cinética.
- Durabilidad, bloqueo, zona corporal y mejoras configurables. La zona explícita limita el equipamiento por arrastre; los registros antiguos conservan compatibilidad. Los requisitos y efectos especiales siguen siendo narrativos.

## 0.1.47 — Armas y registros editables

- Configuración de daño, alcance, perfil de impacto, munición opcional y desgaste. Piezas y mejoras con ajustes explícitos, ranuras y efectos en chat.
- Comercio y composición configurables desde armas nuevas; registros vacíos de otros objetos admiten campos personalizados sin JSON.
- No se modifican los compendios; requisitos, alcance e instalación se validan en mesa.

## 0.1.46 — Objetos y aptitudes

- Retirada de ruta de imagen y editor JSON de la ficha compartida de objetos. Imagen mediante selector en el retrato.
- Configuración de aptitudes, categoría, origen, fuentes, ámbitos, grados, requisitos y acciones opcionales.
- Ataques y efectos ejecutables desde Formación y Combate del avatar, con resolución de daño existente y consumo de Éter cuando corresponda. Efectos y materiales sujetos a resolución del director.
- Se preservan los catálogos y registros anteriores.

## 0.1.45 — Ajuste global de ventanas emergentes

- Diálogos de configuración de 500 px, limitados al ancho de pantalla. Contenedores y campos aprovechan el ancho útil; etiquetas y controles alineados, con una columna en espacios estrechos.
- Corrección compartida para IA, estaciones, armas, componentes, reparaciones, recursos, tiradas y selección de identidades. Áreas de texto a ancho completo; se mantienen casillas, campos ocultos y secciones avanzadas.
- Sin cambios en mecánicas ni compendios.

## 0.1.44 — Blindaje configurable y ficha vehicular simplificada

- Umbral efectivo: tarjeta clickeable en Combate y modo edición; configura umbral base, durabilidad actual y máxima en un diálogo único. Rellenar al máximo es explícito; no repara automáticamente al cambiar el umbral. Barra de desgaste visible en ambos modos.
- Se mantienen las reglas del capítulo IX: mitigación fija por impacto residual, escalones de durabilidad, desgaste posterior y daño localizado. No cambia la fórmula ni las estadísticas originales.
- Formularios de armas, estaciones, componentes y reparación con campos avanzados plegados. Detalles largos de registros y ajustes de escudos, composición y autonomía plegables.
- La recarga de escudos reconoce referencias por ID de generador, además de nombres anteriores. No cambia costes ni permisos.
- Pruebas simuladas; pendiente comprobación dentro de Foundry.

## 0.1.43 — Configuración y ejecución de maniobras vehiculares

- Maniobras clickeables en edición (estación y dificultad libre) y modo bloqueado (ejecución o guía de preparación). Evasión libre 3d8 sin impacto pendiente, sin cancelar ataques; se conserva la defensa activa fija del manual cuando existe un ataque pendiente.
- Selectores de estación, módulo, tipo de daño y referencias de reparación; selección automática de artillero autorizado cuando un arma no tiene estación explícita. Referencias por ID, lectura de nombres antiguos y conservación de vínculos al renombrar registros.
- Estado visible de familiarización, botón Comprensión y acceso a Operaciones cuando no hay estación autorizada; no se omiten conocimientos, autorización ni costes. Botón Ejecutar con ancho suficiente y formularios vehiculares con etiquetas sobre los campos.
- Mantiene reglas de daño, fijación, intercepción y acciones por ronda; los valores de operadores continúan siendo registros, no sincronización en vivo. Pruebas simuladas, pendiente de Foundry real.

## 0.1.42 — Combate vehicular: lanzadores y defensas vinculadas

- Botones de evasión activa, maniobra precisa, conducción adversa, detección/fijación y tracción. Perfiles de ataque manual, asistido e intercepción configurables desde edición; no se conceden armas gratuitas a los vehículos.
- Ataque 3d8 con operador autorizado, precisión, objetivo marcado, zona +0/+2/+4, cobertura adicional, probabilidad dinámica, gasto de suministros y fijación +2 consumida. Tarjeta de chat con estación, operador y coste.
- Defensa activa fija 16 + evasión combinada y una intercepción enfrentada 3d8 + guiado contra 3d8 + INT/precisión combinados; empate favorece al defensor. El DJ selecciona el ataque pendiente y el resultado anula el impacto si procede. Una defensa fallida no admite una segunda defensa vinculada.
- Presupuesto por ronda para acciones de combate de estaciones, operadores, movimiento compartido y cadencia de módulos, cuando el vehículo figura en el combate activo. Recarga de escudos con operador de Ingeniería autorizado. Fuera de combate y para otras operaciones se mantienen confirmaciones manuales. No se sincroniza con acciones personales de un PJ en otro actor.
- Se corrige la zona de arrastre de registros de vehículo. Se conservan los 23 compendios sin cambios. Pruebas simuladas; no se ha ejecutado Foundry real. Sin automatización geométrica de alcance, persecución, rescate, redistribución de energía ni efectos ambientales; permisos y compatibilidad de escala siguen a cargo del DJ. Los operadores conservan estadísticas registradas, no sincronizadas en vivo.

## 0.1.41 — Vehículos: ficha operativa y combate estructural

- Cinco pestañas de vehículo: identidad, combate, componentes, operaciones y notas; integridad, escudos, combustible y energía ajustables; estadísticas POT/MAN/EST/SEN sin XP.
- Lectura compatible de los 12 modelos existentes, partes, estaciones, umbrales, masa, suministro y precios; registros editables para piezas, tripulación, IA, armamento, carga, reparaciones y contratos.
- Arrastre de referencias de componentes, carga, tripulantes e IA. Familiarización de estaciones con DC 10/14/18/22; tiradas 60/40 de operador/vehículo; fijación opcional y consumo de munición o suministro. Daño dirigido a casco o módulo con EE, U escalonado, desgaste y daño estructural, incluyendo daño externo autorizado por DJ.
- Reparaciones por etapas y restauración de piezas no destruidas al completar el proyecto; consumo por tramo y recarga con generador operativo. Se conservan los 23 compendios y la marca vectorial Ashlarot.
- Alcance, compatibilidad de escalas, cadencia, turnos, acciones, requisitos, dependencias y costes/materiales de reparación se validan manualmente; contratos, IA, rutas y proyectos son registros. Intercepción y evasión son tiradas contra total declarado, sin anulación automática de otros mensajes. Ataques entrantes desde fichas personales se resuelven mediante daño externo; no hay transferencia automática de carga, sincronización continua de tripulantes ni comercio.
- Pruebas Node con mocks, no ejecución de Foundry. Fórmula del ejemplo de §9.11 comprobada.

## 0.1.40 — Identidad visual Ashlarot

- Isotipo vectorial cian, transparente y compacto compartido por todas las fichas de actores y objetos; eliminada la captura del logo.
- Corrección del registro de Cartografía galáctica y de la tarjeta de transporte terrestre Ashlarot T-4; conservada una ruta de imagen histórica por compatibilidad.
- Sin cambios en las mecánicas, identificadores ni datos de personajes.

## 0.1.39 — NPC de interacción y Ashlarot Entertainment

- NPC con dos pestañas: Principal y Comercio y misiones; sin atributos, barras de recursos, combate ni formación. Los datos anteriores se conservan; NPC de interacción excluidos de la selección de objetivo de combate.
- Registros editables de venta, compra, servicios y misiones. Arrastrar un objeto físico registra una referencia con precio sugerido; no transfiere objetos ni monedas. Recompensas y transacciones se resuelven manualmente.
- Nueva marca Ashlarot Entertainment en fichas, chat y textos del catálogo/manual, conservando IDs y rutas internas. Se utiliza el logo de referencia suministrado por el creador.
- Consola y servicios de la empresa pasan provisionalmente a Ashlarot VRVisor y Ashlarot Community.

## 0.1.38 — Registro planetario

- Ficha planetaria de cinco pestañas: identidad y acceso, ecosistemas, recursos y mercados, sociedad y notas. Sin recursos de combate, XP ni atributos de personaje.
- Habitabilidad, estado de civilización, tecnología, descubrimiento, acceso, afiliación y dificultad de exploración configurables; los datos de sociedad quedan conservados si se marca sin civilización.
- Registros editables de peligros ambientales, depósitos, mercados y civilizaciones; dificultad ambiental independiente del VD de criaturas. No ejecutan efectos ni transacciones automáticamente.
- Se preservan los cuatro planetas de ejemplo y sus registros originales, con lectura de campos compatibles. Notas sin ruta de imagen, UUID ni JSON.
- Los secretos se mantienen en diarios con permisos adecuados; no se añade un sistema de permisos por campo.

## 0.1.37 — Identidad de criatura

- Eliminado el panel genérico de Identidad duplicado en criaturas. Se conserva el panel específico y todos sus campos.

## 0.1.36 — Afinidades de daño de criaturas

- Ecología y vínculo: selector por cada uno de los 15 tipos de daño del manual, con Normal, Resistencia, Inmunidad y Vulnerabilidad.
- El chat permite aplicar automáticamente la afinidad de la criatura objetivo, con redondeo hacia abajo, o utilizar los cuatro multiplicadores manuales como alternativa (sin acumular ambos).
- Los perfiles anteriores conservan sus referencias narrativas condicionales; no se convierten en resistencias incondicionales automáticamente.
- Las afinidades se aplican al daño, no a las condiciones ni al ambiente; el resto del combate permanece sin cambios.

## 0.1.35 — Criaturas: identidad, ecología y notas

- Principal de criatura ampliado con descripción visible, clasificación, tamaño, rol y procedencia.
- El Valor de desafío ahora también aporta Vida máxima a las criaturas (además de Vitalidad y multiplicador estructural).
- Nueva pestaña de Ecología y vínculo con campos de hábitat, climas favorables y adversos, resistencia por bioma, adaptaciones, dieta, temperamento, relaciones, domesticación y uso narrativo.
- La pestaña Notas de criaturas deja de mostrar campos técnicos como ruta de imagen, UUID y JSON, y pasa a usar bloques narrativos útiles para dirección y bestiario.

## 0.1.34 — Criaturas: defensas y habilidades

- Vida segmentada; sin armadura cinética, Éter ni atributos especiales en criaturas. Los datos históricos se conservan, pero no contribuyen al cálculo.
- Defensa pasiva de prueba: 10 + piso(Esquiva/2) + piso(VD/2), Esquiva limitada a 0–20. Defensas 70/20/10, sin defensa activa independiente.
- Ataques y habilidades configurables en el actor, con daño, alcance, efecto narrativo, perfil de impacto y área. En área se marca cada objetivo; una tirada y resolución de daño por token. Efectos no se automatizan.
- Se recuperan ataques y capacidades conocidas del bestiario sin modificar los compendios; las capacidades ambiguas se presentan como efectos configurables.
- Dados libres y defensas enfrentadas. Los campos generales antiguos de dificultad y modificador ya no aparecen en Combate de criatura.

## 0.1.33 — Personaje real y notas del avatar

- Personaje real: Principal, Inventario y Notas; ocupación libre y estatus socioeconómico narrativos en Principal.
- Ocho atributos, máximo 5, tiradas ordinarias y progresión de XP por atributo; Vida con barra segmentada y ajuste manual.
- Inventario personal sin slots corporales, armaduras ni cartuchos cinéticos; los objetos antiguos permanecen en los datos.
- El avatar no muestra Historia del personaje; conserva el texto anterior si existía. Las demás notas siguen disponibles.
- Compendios intactos. Sin cambios de reglas de combate del avatar.

---

## Consolidación documental (0.1.32)

Se unifican los archivos de historial en este documento y se actualiza su referencia en README. No cambia el manifiesto, el código, las reglas ni los compendios.

---

## 0.1.32 — Notas y presentación del catálogo

- Notas narrativas para avatar, personaje real y NPC: historia, apariencia, particularidades, objetivos, relaciones y notas importantes.
- Se reutilizan `system.description` y `system.notes`; los nuevos campos se guardan en `system.details.narrative`. Los datos técnicos existentes no se eliminan.
- Las fichas de raza y profesión presentan sus descripciones en bloques de lectura a ancho completo, con formato seguro para los textos Markdown existentes. El formato se aplica también en Formación y en el selector de identidad.
- No se cambian compendios, reglas, atributos, inventario ni combate.
- Pruebas: `node tests/narrative-039.test.mjs` y `node tests/trait-preview-038.test.mjs`. Las pruebas históricas de inventario, formación y técnica alcanzan su comprobación final de versión antigua. Pendiente prueba dentro de Foundry.

---

## 0.1.31
- Los selectores de rasgos muestran solo el nombre; la descripción completa aparece debajo al seleccionar una aptitud, con ajuste de línea.
- Aplicado a tiradas fundamentales, defensas, armas y técnicas. No se modifican los bonos ni la resolución.
- Pruebas de descripción y regresión del Golpe de Ki incluidas.

---

## 0.1.30 — Ejecución inicial de técnicas
- Golpe de Ki: ataque contra Defensa pasiva, 70 % Ki + 20 % Fuerza + 10 % Destreza (perfil provisional), daño 2d3 + 1 × Ki, coste 3 de Éter, tipo Fuerza.
- Descuento al lanzar, aunque falle; cancelación gratuita, Inspiración sin segundo consumo. Reserva Ki en automático, total en modo manual. Requiere acceso, Ki positivo, capacidad modular y reserva suficiente.
- Técnicas ofensivas configurables desde la ficha; las pendientes y las no configuradas solo se consultan.
- Reutiliza el mensaje de impacto, objetivo original y aplicación manual del daño con multiplicadores existentes. No se automatizan materiales, efectos sostenidos ni acciones todavía.
- Las copias anteriores de Golpe de Ki usan el perfil nuevo si no tienen configuración propia.
- Pruebas simuladas y validación estructural superadas; falta probar en Foundry. Algunas pruebas históricas mantienen versiones y expectativas de daño antiguas.

---

## 0.1.29
- Combate muestra todas las técnicas registradas en el avatar, incluso las que aún están en aprendizaje; indica estado, marcas y grado.
- Se conserva la misma entrada del actor en Formación y Combate, sin duplicar ni conceder automáticamente el aprendizaje.
- Las técnicas no estructuradas conservan el comportamiento anterior. Pulsar el nombre consulta su ficha; todavía no se automatiza su ejecución.
- Pruebas de contexto de ficha con API simulada, adquisición, requisitos, eliminación y regresiones de reglas y profesiones.

---

## 0.1.28 — Aptitudes iniciales de profesiones

- Los 26 trabajos del catálogo original exponen su aptitud inicial situacional en el selector pertinente. Seleccionar el trabajo representa haber completado la formación básica para esta entrada. Se obtiene el bono del texto original (+1), sin duplicar Items ni modificar atributos.
- Cazador: +1 Impacto a distancia contra presa previamente estudiada. Se ofrece en ataques con armas; el alcance y estudio de la presa son condiciones a validar en mesa (el taser de prueba sigue con su perfil ligero). No concede Asesino de lobos.
- Al cambiar o quitar el trabajo, la opción anterior deja de estar disponible. Se consulta el Item vinculado o el documento seleccionado del compendio para avatares existentes.
- Los repertorios estructurados de Pruebas conservan su aprendizaje y grados; no se añade un bono paralelo que duplique su aptitud.
- No se modifican los compendios ni el daño. La conversión a aptitudes individuales escalables queda pendiente. Pruebas locales, sin ejecución en Foundry.

---

## 0.1.27 — Formación (primera iteración)
Base 0.1.26. Manual integrado §§2.14, 5.2–5.20.
- Carpeta de compendios Pruebas con un paquete de diez documentos y referencias internas.
- Formación del avatar: identidad, repertorio, aptitudes, técnicas, trasfondos, profesiones adicionales y registros narrativos de idiomas, conocimientos y religión.
- Raza de prueba: su aptitud fija se incorpora al elegirla y se retira al quitar la raza. No modifica automáticamente acceso especial ni efectos ambientales.
- Repertorio profesional: registrar no equivale a adquirir. El director valida marcas y grados en modo edición; los requisitos de atributos, acceso y aptitud previa se verifican. Condiciones narrativas y materiales requieren validación manual. Los ejemplos estructurados de aptitud aportan bono al elegirlos en una tirada pertinente; los registros antiguos conservan su comportamiento.
- Técnicas de prueba: aparecen en Combate después de adquirirse. Ejecución, costes de materiales/Éter y efectos no automatizados.
- Ficha de profesión: descripción editable, disciplinas, formación y repertorio. Los catálogos de prueba son ilustrativos; las 26 profesiones originales no se reescriben.
- Manual y 22 paquetes originales conservados. Las imágenes de prueba reutilizan retratos del catálogo.
- Pruebas locales: sintaxis JS, estructura HBS, contenido, referencias, lógica de aprendizaje e inventario. No se ha ejecutado Foundry. Tests históricos de daño y apuntado ya fallaban en 0.1.26 por expectativas antiguas; otros fijan versiones anteriores.

---

## 0.1.26 — Inventario físico
- La carga suma exclusivamente objetos físicos equipados (masa por unidad × cantidad).
- Agrupación por tipo de Item, en orden de primera aparición, sin categorías vacías.
- Arrastrar a la lista en modo edición incorpora una copia sin equipar al final del orden; si la categoría ya existe se muestra dentro de ella. Arrastrar un objeto del mismo actor a su lista no lo duplica.
- Equipar/desequipar refresca la carga. El panel corporal y sus reglas de arrastre se conservan.
- Pruebas nuevas: `node tests/inventory-032.test.mjs` (Foundry simulado). Falta prueba en Foundry real.

---

## 0.1.25

- Panel corporal compacto: 12 slots de 44 × 44 px con icono y etiqueta abreviada.
- Distribución simétrica y silueta de 324 px de alto; escudo abajo a la derecha.
- Tooltip con zona, nombre y durabilidad; botones de creación y retirada en edición.
- Sin cambios en las reglas de equipamiento, daño, combate ni compendios.

---

## 0.1.24 — Multiplicadores y slots independientes

- Multiplicadores manuales de daño ×2, ×1, 1/2 y 1/4, aplicados antes de la resolución y redondeados hacia abajo.
- Separación de brazos, manos, piernas y pies por lado, con compatibilidad básica para ranuras anteriores.
- Retirada de la sección de protecciones equipadas de Combate; se gestionan en Inventario.

*Entrada recuperada: scripts/damage-chat.mjs, scripts/damage.mjs, scripts/sheets.mjs y templates/actor-030.hbs; resumen de la distribución histórica, no changelog original ni prueba de ejecución.*

---

## 0.1.23
- Ataques con arma: marca un objetivo con T antes de abrir la tirada. Se lee su defensa pasiva y se suma la zona. No hay dificultad manual en ataques. Se comprueba que el objetivo y su defensa no cambien mientras el diálogo está abierto.
- Nuevos avatares y personajes reales con prototipo de token vinculado. Migración no destructiva de prototipos existentes; los tokens ya colocados no se modifican automáticamente. Vincularlos desde configuración del token tras anotar valores independientes que se deseen conservar.
- Plantilla activa actualizada: icono de protección con color de durabilidad y hover con nombre/valor. Se corrige el desgaste cuando la cinética absorbe todo el daño.
- Pruebas Node de lógica; falta verificación en Foundry. Las pruebas históricas de dificultad manual de armas y mitigación fija representan reglas reemplazadas.

---

## 0.1.22 — Absorción proporcional

- Absorción física provisional del 80 % del daño residual a durabilidad completa, decreciente proporcionalmente con su estado.
- Desgaste ligado a la cantidad mitigada e información de absorción en el chat.
- Primer ajuste visual hacia iconos de equipamiento coloreados; la plantilla activa se corrige en 0.1.23.

*Entrada recuperada: scripts/damage.mjs, scripts/damage-chat.mjs y styles/holograma-028.css; resumen de la distribución histórica, no changelog original ni prueba de ejecución.*

---

## 0.1.21 — Resolución de daño

- Impacto exitoso no descuenta recursos automáticamente. Seleccionar un token (objetivo marcado tiene prioridad), resolver la defensa y pulsar Aplicar daño o Anular impacto.
- Daño fijo o dados de arma, AC primero, mitigación por tipo y durabilidad, desgaste ceil(residual/5), Vida restante. Los prototipos tienen mitigación universal 5 provisional.
- Se registran valores anteriores/posteriores en el mensaje; se bloquea su repetición. No hay transacción atómica entre clientes ni reversión automática de operaciones parciales. GM o usuario autorizado sobre mensaje y actor; no se eleva permisos.
- Se conservan los compendios; manos, cintura y pies son zonas nuevas (+5/+2/+5 provisionales). Escudo no absorbe automáticamente impactos corporales.
- Afinidades, lesiones, reacciones automáticas, cartuchos y daño de técnicas quedan pendientes.
- Pruebas: damage-029, targeting-028 y combat-027 aprobadas. resources-026 conserva expectativa histórica de versión 0.1.18. Pendiente validar en Foundry real.

---

## 0.1.20 — Primer desgaste de protecciones

- Slots más compactos, botón de creación de protección y representación de durabilidad.
- Primer intento de aplicar desgaste al impacto localizado y mostrar el daño en el chat; sustituido posteriormente por la resolución explícita de 0.1.21.
- Fuentes de compendio: ocho protecciones de prueba de 60 de durabilidad y Taser de prueba de daño 10.

*Entrada recuperada: scripts/sheets.mjs, scripts/checks.mjs, styles/holograma-028.css y data/armaduras.json y armas.json; resumen de la distribución histórica, no changelog original ni prueba de ejecución.*

---

## Cambios 0.1.19

- Inventario avatar: se agregó panel de equipamiento corporal a la derecha de la pestaña Inventario.
- Slots visibles para cabeza, brazos, torso, manos, cintura, piernas, pies y escudo.
- Soporte de arrastrar y soltar armaduras/equipamiento a cada zona corporal.
- Opción de retirar un elemento del slot corporal en modo edición.
- La lista de inventario ahora muestra en qué slot corporal está equipado un objeto.

---

## Alfa 0.1.18 — Ataques localizados
- Selector de zona en las tiradas de armas del avatar: torso +0, extremidades +2, cabeza +4, objetivo pequeño identificado +5 (manual §7.15).
- Dificultad final = base + ajuste de zona. Si hay un único objetivo y permiso de consulta de su actor, se ofrece su defensa pasiva como base; si no, se elige dificultad manual. La cobertura aplicable se incluye manualmente en la base. No se verifica automáticamente alcance/anatomía/visibilidad física.
- Probabilidad exacta de superar la dificultad por zona y modo: 512 combinaciones de 3d8; ventaja 1−(1−p)², desventaja p². Incluye atributo ponderado, bono fijo de arma, rasgo y circunstancial. No predice la defensa enfrentada posterior.
- El chat registra zona, dificultad y probabilidad; total del ataque para comparar con una defensa enfrentada = total − ajuste de zona, para no perder la ventaja de defender un punto pequeño. No aplicar ese ajuste dos veces.
- Inspiración conserva zona y configuración. No cambia Roll nativo ni compatibilidad Dice So Nice. No se aplica daño, desgaste ni lesión automáticamente; zonas de criaturas y vehículos aún pendientes de perfiles específicos.
- Pruebas unitarias y simuladas locales. Prueba real en Foundry pendiente. V12 mínima, V14 declarada como verificada, sin máximo.

---

## 0.1.17
- Papelera por arma, protección y técnica en Combate del avatar, incluidos equipos rotos. Solo en modo edición.
- Confirmación explícita; elimina el Item integrado (también del inventario si es físico), conserva el compendio.
- Sin cambios en recursos, reglas, compendios ni modelos.

---

## 0.1.16 — Barras segmentadas del avatar

Vida, Éter y Armadura cinética muestran diez segmentos diagonales fijos. Cada segmento representa el 10 % de la reserva máxima; el último segmento activo se rellena proporcionalmente. El valor numérico, las fórmulas y los controles de ajuste y configuración no cambian. Los segmentos son exclusivamente visuales.

---

## 0.1.15 — Incorporación de objetos desde Combate

- Avatar virtual: tres zonas de arrastre independientes (armas, armaduras/escudos y técnicas) y botón + en cada cabecera.
- En modo edición, soltar un Item del tipo correcto lo incorpora al actor; armas y protecciones quedan equipadas. Las técnicas son definiciones sin peso. Se reutiliza un Item ya integrado si se reconoce su UUID o procedencia, sin modificar el original del compendio. Los Items de otras colecciones se copian, no se transfieren.
- El botón + crea directamente un Item integrado del tipo correcto y abre su ficha existente en modo edición. No se crea una definición adicional en el directorio global ni en los compendios.
- Los objetos rotos equipados se muestran como no utilizables; no intervienen en ataques ni bloqueo. El modo bloqueado impide añadir o crear Items; las tiradas y consultas continúan disponibles.
- No se automatizan requisitos de aprendizaje, ranuras de equipamiento, costes, daño ni ejecución de técnicas en esta versión.
- Compatibilidad declarada: mínimo V12, verificada V14, sin máximo. Las pruebas se realizan con la API simulada, no en Foundry real.

---

## 0.1.14 — Defensa pasiva y oportunidad de contraataque

Revisión aprobada para el avatar virtual. Sustituye las referencias anteriores a la defensa fija activa y a la base pasiva 14 en las reglas de combate personal del avatar. Los otros tipos de actor y vehículos conservan sus reglas de alfa hasta que se revisen sus fichas.

- Defensa pasiva = 10 + Esquiva (incluido su bonificador fijo configurado, si existe). No consume reacción. La cuadrícula muestra nueve estadísticas en tres columnas.
- Esquiva = suelo((7 AGI + 2 DES + SUE)/10); los demás perfiles conservan 70/20/10.
- Se retira el botón redundante Defensa activa; se usan Esquiva, Bloqueo y Parada directamente. Los datos antiguos de preferencia activa quedan ignorados, sin migración destructiva.
- Si el ataque no alcanza la defensa pasiva, falla; si la alcanza, el defensor puede gastar una reacción y realizar una tirada enfrentada. Empate favorable al defensor. Brecha = defensa − ataque. Brecha negativa: fallo; 0–2: ajustada; 3–4: sólida; ≥5: oportunidad de contraataque.
- El mensaje holográfico muestra: «Con esta defensa puedes gastar otra reacción para realizar un contraataque, si te queda una disponible y el enemigo está al alcance de un ataque compatible.» El contraataque requiere reacción adicional y respeta el límite de reacción ofensiva por ciclo; no encadena contraataques. No se automatiza todavía el consumo de reacciones ni la resolución de ataques.
- Se conserva el Roll nativo de Foundry, el chat y Dice So Nice. Los compendios no se modifican en esta revisión; el manual integrado aún conserva las reglas antiguas, que deberán actualizarse cuando se consolide la revisión de combate.

Pruebas actuales: `node tests/combat-024.test.mjs`, `node tests/rules.test.mjs`. Las pruebas históricas de versiones anteriores pueden fallar por expectativas de interfaces, fórmulas y números de versión ya sustituidas. No se ha ejecutado Foundry real en este entorno.

---

## Alfa 0.1.13 — Defensa enfrentada y oportunidad de contraataque

- Esquiva usa AGI 70 %, DES 20 %, SUE 10 %. Los bonos fijos guardados se conservan. Las otras combinaciones no cambian.
- Defensa activa es clickeable: en edición permite elegir la defensa usada para la referencia fija 16 + defensa; en bloqueo permite escoger Esquiva, Bloqueo o Parada y abrir su tirada. La referencia fija no se suma a la tirada enfrentada y no incluye el equipo elegido durante la tirada.
- Esquiva, Bloqueo y Parada en bloqueo solicitan el total del ataque enemigo. La comparación es 3d8 + modificadores frente a ese total. Empate a favor del defensor. Brecha negativa: fallo; 0–2: ajustada; 3–4: sólida; 5 o más: oportunidad de contraataque. Umbral provisional de prueba. El chat conserva resultados críticos naturales sin sustituir la comparación numérica.
- El contraataque necesita una reacción disponible, alcance y ataque compatible; se respeta el límite de una reacción ofensiva por ciclo salvo excepciones. Esta alfa anuncia la oportunidad, pero no consume reacciones, vincula automáticamente mensajes de ataque, aplica daño ni ejecuta el contraataque. Las demás pruebas mantienen el selector de dificultad. No se modifica el manual de compendio hasta aprobar la revisión de equilibrio.
- Pruebas locales: combat-023.test.mjs, avatar-019.test.mjs, rules.test.mjs. Las pruebas antiguas de combate son históricas y pueden contener expectativas de la versión anterior. Pendiente ejecución dentro de Foundry y prueba de Dice So Nice real. No cambia la compatibilidad declarada.

---

## Alfa 0.1.12 — Perfiles de combate fijos

Prueba de equilibrio del avatar: 70/20/10, redondeo hacia abajo. Las defensas conservan combinaciones fijas; los perfiles de arma corresponden a familias (el director puede corregir su clasificación en edición). Los pesos y las combinaciones anteriores almacenadas no se aplican; los bonos fijos se conservan. Los perfiles iniciales se infieren del nombre y alcance de las armas existentes. El selector de rasgos suma la bonificación inicial registrada, cuando existe; se retira el campo de bonus manual del rasgo. La aplicabilidad contextual se decide en mesa y los grados aún no están automatizados. No cambia el daño ni las reglas de otros tipos de actor. El manual original queda sin modificar hasta validar este cambio.

Pruebas: 1331 combinaciones de atributos y 512 resultados posibles de 3d8, configuración, perfiles de catálogo y envío de tiradas con API simulada. Pendiente prueba real dentro de Foundry. Compatibilidad declarada sin cambios.

---

## 0.1.11 — Combate del avatar
- Se eliminan del avatar la dificultad y el modificador permanentes, la duplicación de pruebas fundamentales y los impactos genéricos Psy/Ki. Otros actores conservan su implementación anterior.
- En edición, pulsar una defensa o arma equipada abre su perfil: tres atributos distintos, pesos (60/30/10 provisional; suma 100, o 100/100/100 para suma directa) y bonificador fijo. Cada arma guarda su perfil en el Item, cada defensa en el Actor. El trabajo no modifica automáticamente las fórmulas.
- En bloqueo, las mismas acciones abren una ventana de tirada normal/ventaja/desventaja con dificultad, rasgo aplicable y bonus circunstancial. Al elegir un rasgo se sugiere su bonificador inicial numérico; puede ajustarse de acuerdo con su grado. El bloqueo permite escoger una protección equipada; su bonificador de bloqueo se configura en el Item (por defecto 0) y no se confunde con la mitigación. No se apilan protecciones automáticamente. Los valores mostrados antes de tirar no incluyen rasgos ni protección seleccionada.
- Se conservan el Roll nativo, la tarjeta holográfica y la integración Dice So Nice de la 0.1.10. No se automatiza el daño, la defensa enfrentada, el gasto de acciones o la ejecución de técnicas todavía. Las fórmulas son una revisión provisional del balance, no una sustitución aprobada del manual.
- Prueba local: `node tests/combat-021.test.mjs` y `node tests/avatar-019.test.mjs`. Foundry real pendiente de verificar.

*Fuente: README de la versión 0.1.11.*

---

## Alfa 0.1.10 — Chat y Dice So Nice!

- El resultado holográfico es la única presentación de la tirada en los mensajes de Stellar Horizon. El bloque nativo queda oculto por CSS, no eliminado.
- Se conservan el Roll evaluado, los dados naturales, los metadatos de ChatMessage, la visibilidad nativa y el mecanismo de animación automática de Dice So Nice! (`Roll.toMessage`). No se requiere una llamada adicional a su API ni dependencia obligatoria.
- Las tiradas normales, ventaja/desventaja, Inspiración y las tiradas derivadas usan la misma ruta.
- Los mensajes antiguos con la tarjeta del sistema reciben la corrección al renderizarse nuevamente. Las tiradas de Foundry y de otros módulos quedan intactas.
- Sin cambios en reglas, modelos ni compendios. V12 mínima, V14 declarada como verificada, sin máximo.
- Referencia: https://riccisi.gitlab.io/foundryvtt-dice-so-nice/api/quick/rolls/chat-rolls/
- La ejecución dentro de Foundry con Dice So Nice! instalado queda pendiente de prueba real.

---

## Alfa 0.1.9 — Tiradas de atributos

- En modo bloqueado, los nombres de los ocho atributos fundamentales abren una ventana DialogV2. Los tres atributos especiales no tienen tirada directa (tampoco en la lista de Combate). Las tiradas derivadas siguen disponibles.
- Dificultades del manual: 9/13/17/21/25/29; dificultad personalizada. Modificador circunstancial neto de −3 a +3.
- Ventaja/desventaja: regla provisional de dos grupos de 3d8, conservar el mayor/menor respectivamente. Solo el grupo conservado determina críticos; empate resuelto por el motor de dados nativo.
- Se conservan el éxito por dificultad y los críticos/pifias naturales independientes como en el manual de prueba. No se impone éxito/fracaso automático.
- Rasgos: selector de aptitudes incorporadas al actor, sin cargar todo el compendio. El efecto numérico se introduce manualmente en Bonificador hasta disponer de un modelo de aptitudes estructurado.
- Tarjeta holográfica en chat mediante hooks de V12 y V13+, respeta isContentVisible; conserva la tirada nativa y sus dados. Inspiración repite los parámetros guardados de la última prueba de esta ficha, con acceso también desde Principal.
- Se conserva el contenido y los modelos de documentos de 0.1.8. No hay migración destructiva.
- Validación: node tests/avatar-019.test.mjs, node tests/avatar-018-regression.test.mjs, node tests/rules.test.mjs; pruebas simuladas, no ejecución en Foundry. V12 mínimo, V14 declarada como verificada, sin máximo.

---

## 0.1.8 — Selección y retirada de identidad

- Selector sin elección inicial forzada y vista previa de retrato, descripción y rasgos.
- Acción de retirar raza o trabajo con menú contextual y confirmación; gestión de entradas asociadas al vínculo anterior.

*Entrada recuperada: scripts/identity.mjs y scripts/sheets.mjs; resumen de la distribución histórica, no changelog original ni prueba de ejecución.*

---

## 0.1.7 — Avatar virtual
- Acceso a especiales: botón propio con marca contenida, sin checkbox nativo.
- Atributos compactos; identidad con zonas de arrastre y selector DialogV2 de los compendios, vista previa de retrato, descripción y rasgos. Los enlaces previos se resuelven por UUID o por nombre; no se conceden técnicas automáticamente.
- XP general, Karma e Inspiración en la primera fila del bloque derecho; descansos en la segunda.
- Descansos: 20/50/100% de máximos de Vida y de cada reserva de Éter, redondeo hacia arriba, sin recuperar AC ni resucitar. Confirmación y bloqueo en combate activo.
- Distribución XP: Percepción visible incluso si no tiene acceso; Vida +1 a 10 XP (primeros cinco) o 15 XP (siguientes cinco); Éter adicional provisional con mismo coste y máximo +10 en total, repartido entre reservas automáticas activas. En modo manual no se compran puntos de Éter. Los incrementos de máximo no rellenan recursos.
- Vida: factor 0 de versiones anteriores se interpreta como 3; otros factores positivos se conservan. Configuración exige factor positivo.
- Se conservan los compendios. Compatibilidad declarada V12 mínima/V14 verificada; pendiente prueba real de Foundry.

---

## 0.1.6 — Identidad enlazada al catálogo

- Selectores de raza y profesión basados en índices de compendio; registro de nombre y UUID.
- Apertura de ficha vinculada y cambios de contexto para mostrar las opciones de identidad.

*Entrada recuperada: scripts/sheets.mjs y templates/actor-014.hbs; resumen de la distribución histórica, no changelog original ni prueba de ejecución.*

---

## 0.1.5 — Progresión de atributos

- Barras de XP de atributos con meta calculada según el valor actual.
- Diálogo de distribución de XP general a atributos y controles de ajuste y subida de atributo.

*Entrada recuperada: scripts/sheets.mjs y templates/actor-014.hbs; resumen de la distribución histórica, no changelog original ni prueba de ejecución.*

---

## 0.1.4 — Cabecera del avatar
- Seis indicadores compactos en una línea a ancho normal; se adaptan a dos filas en ventanas muy estrechas.
- En modo bloqueado, escribir `-3` o `+3` bajo la barra y pulsar Enter (o salir del campo). El ajuste se borra al aplicarlo y no excede el máximo ni baja de cero. En Éter automático, elegir la reserva cuando hay varias candidatas; no hay transferencia implícita entre reservas.
- En modo edición, pulsar la barra para abrir el diálogo de configuración. Vida: base, factor de Vitalidad, PV comprados y bonificador. Éter: fórmula normal, afinidad, atributo mental, bonos por reserva activa o máximo manual. Armadura cinética: capacidad base y bonificador. Se puede ajustar el actual o rellenar explícitamente. Los bonos no crean acceso a atributos especiales. La capacidad cinética aún no se vincula automáticamente a objetos.
- Retrato: pulsar en modo edición para seleccionar imagen mediante FilePicker; en modo bloqueado abre ImagePopout nativo con su opción de compartir según permisos de Foundry. No cambia la imagen del token.
- Se conservan los compendios y el fondo del universo. Se mantiene mínimo V12, verificado declarado V14 y sin máximo. Pruebas de código y simulación, no ejecución en Foundry real.

*Fuente: README de la versión 0.1.4.*

---

## 0.1.3 — cabecera del avatar y corrección de interfaz
- Fondo cósmico local nuevo; se reemplaza también la ruta anterior.
- Éter siempre visible para avatar: automático por reservas o manual de prueba. Selector INT/AST, afinidad principal, valores actuales y botón de rellenado. No elimina valores guardados al cambiar de modo.
- XP general, Karma e Inspiración debajo de recursos. Inspiración es un estado binario marcado manualmente; permite repetir la última prueba 3d8 de la ficha abierta, conserva DC y modificador, consume la marca, publica ambos resultados en chat. No es un reroll global del chat; el nuevo resultado sustituye al anterior a efectos de juego.
- Alternador de edición al pie; empieza bloqueado, permite navegar y tirar. Permisos de propietario y compendio respetados. El bloqueo es de interfaz, no un permiso de seguridad.
- Corrige la firma del recurso de durabilidad del Item. Archivos de entrada, CSS y plantillas con nombres nuevos para reducir problemas de caché.
- 22 compendios y documentos previos intactos. V12 mínimo, V14 declarada, sin máximo. Pruebas locales simuladas; sin ejecución real de Foundry.

---

## 0.1.2 — Cabecera y modos de ficha

- Cabecera con recursos, XP general, Karma e Inspiración para los tipos pertinentes de actor.
- Alternador de edición/bloqueo para fichas Actor e Item; modelo de datos incorpora Inspiración.

*Entrada recuperada: scripts/sheets.mjs, scripts/models.mjs y templates/actor.hbs e item.hbs; resumen de la distribución histórica, no changelog original ni prueba de ejecución.*

---

## Cambios 0.1.1 — Compatibilidad de instalación
- Se corrige `minimum: 14` a `minimum: 12` y se declara `verified: 14` conforme a la configuración solicitada, sin `maximum`. La prueba real queda pendiente.
- Se incluye `type: system`, configuración `grid` moderna y portada local en `background` / `media`.
- Las fichas eligen ActorSheetV2/ItemSheetV2 si existen y DocumentSheetV2 en caso contrario; registro de fichas y creación de compendios con detección de API antigua/nueva. El arrastre de Items en la ficha genérica tiene un controlador básico.
- No se modifica el contenido de los compendios. Pruebas de selección de clases con API simulada en `tests/compatibility.test.mjs`; no garantizan que el servidor ni el render real funcionen.
- Si el sistema sigue sin salir al crear mundo, verifica que no haya copias duplicadas del ID, que la tarjeta muestre 0.1.1 y comparte la versión exacta de Foundry y los errores de consola/registro de Setup.

*Fuente: README de la versión 0.1.1.*

---

## 0.1.0 — Alfa inicial de compendios

- Primera biblioteca: 22 paquetes y 460 documentos principales, incluidas 40 razas, 26 profesiones, 100 criaturas y 12 vehículos.
- Fichas Actor e Item con ApplicationV2 e índices verticales; motor inicial 3d8, derivados, recursos e inventario básico.
- Imágenes locales y brazalete Nexo XR-7 documentado; automatizaciones todavía incompletas. Inicialmente diseñado para V14, sin `verified` declarado.

*Entrada recuperada: README original de 0.1.0; resumen de la distribución histórica, no changelog original ni prueba de ejecución.*
