# Validación de la versión de portafolio

## Estado del CI al 30 de diciembre de 2026

Los [checks de `develop`](https://github.com/FourBis/4bis.relay-showcase/actions/runs/52527081942)
pasan en `a561598a8ffaecd82085734152d052925e9a2979`: 1.151 casos en la tanda
principal, con 1 omitido, y 350, 30, 415 y 142 en las etapas siguientes. Son
pruebas enfocadas en Windows, con datos y proveedores simulados. No acreditan una
instalación real, un modelo ni un proveedor externo.

Durante el PR [#51](https://github.com/FourBis/4bis.relay-showcase/pull/51) fallaron
dos pruebas que dependían de la velocidad del runner, no de un cambio en el producto:

- **Turnos en cola:** daba 2 segundos al segundo turno. Con consultas demoradas a
  propósito se reproduce el mismo fallo; el tope ahora solo detecta un bloqueo.
- **Envío duplicado de correo:** suponía que dos pedidos siempre se cruzaban. Ahora
  la prueba fuerza el cruce y cubre también el duplicado que llega después. En los
  dos casos se envía un solo correo.

## Histórico: seguimiento de CI del 2 de noviembre de 2026

Los PR [#41](https://github.com/FourBis/4bis.relay-showcase/pull/41) y
[#42](https://github.com/FourBis/4bis.relay-showcase/pull/42) figuran integrados
en `develop` en `7e55b75f1fb3be56370923a4ce2b82999c5c9fbb`. El CI de ese commit
falló: 75 casos fallidos, 1.051 aprobados y 8 errores en la primera tanda;
las etapas siguientes quedaron omitidas. El despliegue automático de la demo
terminó, pero no valida el backend. El [seguimiento](qa/ci-followup-2026-11-02.md)
describe la corrección preparada en ese momento. El CI volvió a pasar con el PR
[#43](https://github.com/FourBis/4bis.relay-showcase/pull/43), del 24 de noviembre.

Las cifras y límites de las secciones históricas de abajo pertenecen a sus
respectivas versiones; no son una afirmación de CI verde para esta rama.

## Candidato de paridad del 1 de noviembre de 2026

El [recibo de paridad](qa/parity-2026-11-01.md) describe la segunda tanda local:
conversaciones, recuperación, revisión externa, cuentas, MCP opcional y demo
sintética. Sólo hay análisis estático y compilación CSS con herramienta existente.
No se ejecutaron suites, aplicación, DB, navegador ni proveedores. No se acredita
CI, integración remota ni despliegue. La evidencia histórica de esta página
corresponde a sus versiones y no valida este candidato.

## Candidato del 1 de noviembre de 2026

La [tanda de mantenimiento](qa/maintenance-2026-11-01.md) sólo tiene revisión
estática y compilación CSS con herramientas existentes. No se ejecutaron pruebas,
Relay, navegador, DB ni proveedores; no se comprobó el runtime ni CI. Los
resultados históricos de abajo pertenecen a sus respectivas versiones y no se
heredan a este candidato local. Publicación e integración remota pendientes.

## Evidencia histórica

Revisiones locales del 16, 17, 22 y 24 de septiembre y del 2 y 6 de octubre de 2026.
La [revisión acotada del 26 de octubre](qa/showcase-verified-status-2026-10-26.md)
actualiza la presentación y comprueba la demo estática; no revalida todo el servidor. Relay se presenta como proyecto
experimental para uso local, con licencia [MIT](../LICENSE). Esta revisión reduce
riesgos concretos de publicación; no certifica ausencia de vulnerabilidades ni
preparación para un servicio público multiusuario.

## Publicación y privacidad

- Copia independiente con historial nuevo, sin heredar el repositorio privado.
- Copia alojada en el repositorio público `FourBis/4bis.relay-showcase`,
  con `develop` como rama predeterminada.
- Configuraciones locales, respaldos, bases de datos, conversaciones, cachés,
  claves y apuntes internos excluidos. Ejemplos y captura usan datos ficticios.
- Atribución pública intencional: FourBis y Jeremías Badilla. Los commits usan
  una dirección `users.noreply.github.com`.
- Gitleaks 8.30.1 revisa tanto el árbol exportado como todo el historial público.
  Las únicas excepciones son tres fixtures sintéticos de pruebas, en sus líneas
  exactas; no se excluyen carpetas de tests ni los vendors del escaneo.

La publicación debe salir de esta copia independiente. No traslades el historial
privado ni publiques una rama de preparación que todavía lo conserve.

## Correcciones de esta revisión

- Licencia MIT completa y metadatos SPDX; documentación coherente con esa elección.
- Avisos completos de 82 componentes npm, incluyendo dependencias anidadas del
  parser Mermaid y Tailwind. URLs, integridad y licencias en
  [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md).
- Mermaid 11.17.2 recompilado con DOMPurify 3.4.15, js-yaml 4.3.2 y lodash-es
  4.18.1. Se conservaron el parche de dependencias/lockfile y la procedencia.
  Render de diagramas en modo `strict`.
- Protección compartida de Host/Origin contra DNS rebinding y peticiones web
  cruzadas. Los hosts públicos requieren identidad Access verificada; abrir la
  pantalla principal mediante un enlace sigue permitido.
- La comprobación del peer local cubre cualquier bind e IPv4/IPv6. Las instalaciones
  anteriores sin login nativo conservan el acceso local de propietario. Con el
  alta GitHub habilitada se exige sesión y permisos; consulta [SECURITY.md](../SECURITY.md).
- Restablecer una configuración numérica vacía vuelve al default del esquema.
  Corregido el HTTP 500 al resetear el timeout; se rechazan cuerpos inválidos y
  números no finitos sin modificar el valor anterior.
- Fixtures anteriores adaptados a la configuración runtime/SQLite. No se
  reintrodujo lectura de secretos desde variables de entorno para satisfacerlos.
- El listado y detalle de proyectos entregan solo metadatos al rol `member`.
  La configuración MCP, sus variables, rutas y defaults quedan reservados al
  propietario; la vista del prompt efectivo también requiere `owner`.
- Las URLs Git de la API omiten userinfo, query y fragmento, conservando el
  archivo Git original. Se comprobaron también los enlaces HTTPS/SSH del chat.
- Logfire recibe una decisión explícita de exportación y el token del panel.
  Un token del entorno no activa el envío al cloud. La captura de contenido
  requiere opt-in para cualquier destino; las pruebas unitarias no exportan.

## Anonimización para la publicación

Los nombres de empresas, proyectos internos, usuarios de ejemplo y referencias
personales detectados se sustituyeron por entidades ficticias, como AuroraDemo,
InventoryDemo, CommerceDemo y WorkshopDemo. Incluye placeholders, prompts,
respuestas simuladas de Gmail/Calendar, rutas, comentarios y fixtures de pruebas.
La captura del README también se revisó: contiene únicamente datos de muestra.
La atribución de FourBis/Jeremías, los proveedores técnicos y los avisos legales
conservan sus nombres correctos.

La copia pública se consolida en un historial inicial nuevo tras esta limpieza;
los commits anteriores con ejemplos internos no forman parte de sus ramas.
Los defaults de ejemplo ahora usan `#equipo-demo`, `RelayDemoBot` y
`<repos_root>/crm`; las configuraciones explícitas siguen teniendo prioridad.

Se revisaron nuevamente ejemplos, captura, defaults, configuraciones y avisos
de terceros con subagentes independientes. Las pruebas de Gmail usan el
remitente ficticio actual y fuerzan el modo simulado para evitar datos reales.

## Instalación y dependencias

Instalación editable con extras de desarrollo en un venv nuevo, Python 3.12 y
Windows: completada. `pip check` sin conflictos, metadatos MIT generados.
La guía actualiza pip antes de instalar dependencias.

Consulta de avisos conocidos al 16 de septiembre de 2026:

- 101 paquetes Python de la instalación nueva, incluido pip: sin avisos activos
  devueltos por la API de PyPI. El paquete local Relay se revisa como código.
- 82 coordenadas npm (81 componentes JavaScript más Tailwind CSS): sin avisos
  devueltos por OSV. Inventario obtenido de 33 sourcemaps anidados y dos metafiles
  de esbuild, además de la procedencia del CSS de Tailwind.
- El workspace de compilación upstream contiene otros paquetes/herramientas con
  avisos. Ese workspace y sus `node_modules` no se distribuyen con Relay.

Estos resultados describen las versiones resueltas en esa fecha; los rangos de
instalación y las bases de avisos pueden cambiar.

## Pruebas y límites

Las correcciones de esta revisión se validaron con grupos de **171 passed,
1 skipped**, **69 passed** y **57 passed**. Se preservaron las assertions de
las pruebas: configuración operativa en SQLite/runtime, modelos simulados y
servidores HTTP locales para evitar proveedores reales.

Los tres recorridos reales de navegador volvieron a pasar con los vendors definitivos
en Chrome (**3 passed**, 27,65 segundos):
workspace y objetos flotantes; estados del chat y adjuntos; render Mermaid de
flujo, secuencia, clases y frontmatter, más sanitización de HTML malicioso.
También pasaron JavaScript, sintaxis y los sellos del CSS recompilado.

### Revisión de la UI del workspace — 17 de septiembre de 2026

Se recorrieron en navegador los 20 módulos del workspace con pruebas aisladas y
datos ficticios locales, sin proveedores reales. El recorrido inicial registró
**66 passed y 1 fallo**: el fallo corresponde a un selector obsoleto del test;
los indicadores secundarios ahora están en un desplegable y la navegación se
abre desde el catálogo. Una copia de trabajo adaptada a esa interfaz conservó
las assertions y completó el flujo de workflow con **1
passed en 7,78 segundos**. El archivo público se corrigió después en la revisión
de distribución del chat y el grafo descrita a continuación.

Otro grupo aislado registró **94 passed y 6 subtests**. Se comprobaron edición
y persistencia de un proyecto ficticio, tablas desprendibles y filtro de filas,
mosaico, métricas y chat móvil a 390 px sin desbordamiento horizontal.

Se corrigieron el solapamiento entre chat y grafo y el botón de ensanchar el
grafo. Ambos paneles comparten el espacio; al ampliar el plan se conservan al
menos 320 px para la conversación. En ventanas de hasta 700 px se muestra uno
a la vez, y cerrar el grafo devuelve el chat. Las regresiones de JavaScript,
sintaxis, CSS, chat móvil y workflow registraron **78 passed en 18,30 segundos**.
El recorrido de workflow comprueba geometría normal, ampliada y restaurada,
ventana estrecha, móvil a 390 px, cierre/reapertura con devolución de foco,
ausencia de desbordamiento
horizontal y de errores JavaScript o peticiones externas del navegador.

Los dos detalles menores observados inicialmente ya están corregidos en la
base `b98844b`: "Cerrados recientemente" usa la secuencia de cierre persistida,
y no se inicializa el handler del botón de proyectos ocultos inexistente.
La [revisión del 2 de octubre](qa/showcase-maintenance-2026-10-02.md) comprueba
cierre, reapertura y recarga y actualiza el inventario de pendientes.

Las capturas del README se generaron desde la aplicación con proyectos,
conversaciones, estados y consumo sintéticos en una base temporal. La captura
del grafo se actualizó después de la corrección visual. La captura automatizada
comprobó ausencia de errores JavaScript y bloqueó toda solicitud del navegador
fuera del servidor local (**1 passed**, 9,08 segundos).

La primera corrida completa del clon limpio produjo **2224 passed, 26 failed,
14 skipped, 18 subtests passed**. Identificó fixtures anteriores a la configuración
persistida, un remitente ficticio desactualizado y pruebas unitarias dependientes
de Logfire opcional. Se corrigieron y revalidaron sin habilitar llamadas reales.
La repetición completa del commit `722b6da`, desde el clon y venv nuevos,
terminó con **2269 passed, 14 skipped, 18 subtests passed**, sin fallos, en
791,90 segundos. Las omisiones corresponden a integraciones opt-in, herramientas
opcionales, comandos POSIX y servicios no iniciados. Las tres pruebas de Chrome
omitidas en esa corrida se ejecutaron por separado y pasaron.

El [CI de Windows del commit 722b6da](https://github.com/FourBis/4bis.relay-showcase/actions/runs/35175834672)
terminó correctamente: **252 passed, 1 skipped, 6 subtests passed**, en 174,61
segundos. Incluye las nuevas regresiones de privacidad y trazas. Este subconjunto
no se presenta como certificación de toda la aplicación.

El CI ejecuta los checks explícitos de
[checks.yml](../.github/workflows/checks.yml). Los recorridos de navegador son
opt-in y requieren Chrome y Playwright instalados:

```powershell
$env:RELAY_TEST_UI = '1'
.\mcp-server\.venv\Scripts\python.exe -m pytest `
  mcp-server/tests/test_workspace_browser.py `
  mcp-server/tests/test_admin_browser_real.py `
  mcp-server/tests/test_workflow_browser.py `
  mcp-server/tests/test_vendor_browser.py -q
```

Para la suite general:

```powershell
.\mcp-server\.venv\Scripts\python.exe -m pytest mcp-server/tests/ -q
```

Las validaciones de esta revisión se ejecutaron con HOME, USERPROFILE,
LOCALAPPDATA, SQLite y estado temporales. No prueban credenciales reales,
servicios externos, despliegue remoto ni plataformas distintas de Windows.

### Tareas persistentes y ventanas de chat — 22 de septiembre de 2026

Se incorporaron módulos Python separados por responsabilidad, tareas con
worktree persistente, cola durable y seguimiento opcional de PR, además de varias
ventanas de chat con nombre editable. Las adaptaciones conservan las protecciones
del showcase: límites del navegador, permisos de miembros, configuración vacía y
ocultación de credenciales en remotos. Los miembros reciben sólo el estado de la
tarea; rutas, configuración y diagnósticos completos requieren owner.

La transferencia contiene código genérico, documentación, pruebas y una captura
sintética. No importa historia Git, bases de datos, conversaciones, configuración
de proyectos, credenciales ni registros de instalaciones reales. La captura nueva
se revisó visualmente y no contiene metadatos de texto ni EXIF.

Comprobaciones locales de esta revisión:

- El mismo conjunto de pruebas de `checks.yml`: **319 passed y 6 subtests passed**.
- Suite general: **2343 passed, 4 failed, 10 skipped y 18 subtests passed** en
  747,06 segundos. Los cuatro fallos pertenecían a pruebas: dos usaban `main`
  en un fixture que ahora crea `develop`, uno tenía una variable renombrada dos
  veces y otro simulaba el runner desde un módulo que ya no lo invoca. Se
  corrigieron sin cambiar producción ni reducir assertions. La repetición
  `pytest mcp-server/tests --lf -q` terminó con **4 passed** en 5,51 segundos.
  No se repitió la suite completa tras esas cuatro correcciones de pruebas.
- Cuatro recorridos de navegador opt-in aprobados: workspace, administración,
  workflow y sanitización de contenido. Comprueban los chats dentro de su iframe,
  distribución del grafo, recuperación de ventanas, teclado, foco y móvil.
- Los dos recorridos sintéticos de `docs/qa` pasaron. Se añadió una comprobación
  de una sola consulta inicial del plan por conversación.
- El paquete Python se construyó y se comprobó que incluye los **142 módulos**.
- Revisión de referencias internas y escaneo del árbol exportable con Gitleaks
  8.30.1: **407 archivos**, sin hallazgos. No se agregaron exclusiones al escaneo.

Las pruebas usan repositorios Git temporales, datos ficticios y proveedores
simulados. Los tests históricos se adaptaron a los módulos responsables y a los
nuevos workspaces; el cierre de conversaciones históricas conserva su prueba de
error de PR, y el cierre de tareas administradas comprueba que no borre su rama
ni sus archivos. Los resultados no acreditan un despliegue ni un ciclo con
proveedores reales. Detalles y reproducción en la
[evidencia pública](qa/persistent-tasks-public-2026-09-22.md).

### Equipo, cuentas y trabajo largo — 24 de septiembre de 2026

Esta transferencia incorpora Equipo, los roles Admin/Subadmin/Dev/Finanzas,
asignaciones por proyecto y GitHub/Google por actor. Las tareas persistentes,
múltiples chats y el visor de diff ya formaban parte del repositorio público;
se actualizan los controles de escritura y su presentación.

Se conservan el historial Git público independiente, los filtros de metadatos
y estado para no administradores, las protecciones de Host/Origin y las
dependencias del renderer público. La nueva respuesta `allowed_actions` se
combina con un resumen sin rutas privadas. Un error de cuenta puede orientar
a **Mi cuenta**; otros errores de ejecución no revelan rutas a miembros.

No se trasladaron el roster operativo, registros OAuth, identificadores de
clientes, configuraciones, conversaciones o bases locales. Los ejemplos y las
capturas nuevas usan identidades ficticias. El código instalado requiere los
clientes OAuth y las autorizaciones personales de su propia instalación.

La demo ES/EN ahora representa una subdivisión acotada durante la ejecución,
dependencias actualizadas, Equipo editable, cuenta personal, escritura explícita
y revisión de diff. La publicación de PR se muestra como paso separado de la
integración. [Recorridos reproducibles](qa/public-launch.md).

El check visual de Equipo se compartió con el repo local y pasó contra sus
fuentes con API simulada. La adaptación de `can_control` al nuevo contrato
es específica del resumen restringido que ya existía en el showcase; no se
trasladó ese contrato público al Relay privado. No se reinició su proceso.

Las pruebas no ejecutan una migración real ni conectan cuentas. El caso de uso
documenta por separado una observación local de trabajo aún en curso, sin
presentarla como evidencia de finalización o de ahorro medido.

Resultados locales de esta transferencia:

- Conjunto completo de `checks.yml`: **437 passed y 6 subtests passed**,
  en 183,89 segundos. No se ejecutó toda la suite general del repositorio.
- Subdivisión acotada: **10 passed, 98 deselected**.
- Tras las correcciones finales se repitieron permisos de proyecto (**14 passed**),
  controles JS de tarea/workspace (**16 passed**) y CSS (**4 passed**).
  Son comprobaciones parcialmente superpuestas, no totales acumulables.
- Los recorridos de navegador de demo pública, Equipo, panel de tarea y múltiples
  chats pasaron. Incluyen recuperación tras F5 y el POST autorizado de un Dev.
- Equipo pasó también contra las fuentes del Relay local con API simulada.
- Referencias locales de Markdown y `git diff --check` correctos. Escaneo de
  identidades operativas sin coincidencias; Gitleaks 8.30.1 sin hallazgos en
  el árbol exportable y el historial público, conservando las excepciones
  precisas de fixtures ya existentes.

La validación de código y navegador es local. Integración del PR y publicación
de Pages se comprueban por separado; los borradores sociales no se enviaron.

### Interrupciones y contratos históricos — 2 de octubre de 2026

Se corrigió la cancelación de grafos sin conversación, con permisos comprobados
antes de detener el worker y conservación de nodos y resultados al repetir la
petición. Se amplió la cobertura del workspace para cierre, reapertura y F5,
y se actualizaron las fixtures de cuentas GitHub, último Owner y escritura
`read_only`. Night Runs queda aislado del CBM real durante las pruebas. La
prueba de rutas Windows también usa un repositorio temporal propio.

El workflow incorpora regresiones de grafos, contratos históricos y limpieza
de procesos. El [registro de revisión](qa/showcase-maintenance-2026-10-02.md)
incluye resultados, reproducción, inventario y límites del entorno. La demo
pública ES/EN y el workspace pasaron en Chrome local.

La suite general del primer cierre (`9ae91ad`) terminó con **2453 passed, 11 skipped y 18 subtests
passed**, sin fallos ni errores de limpieza, en 767,18 segundos. Los comandos
enfocados del workflow también pasaron; sus conjuntos se superponen con la
suite general y no deben sumarse.

La [segunda revisión del diff](qa/showcase-review-2026-10-02.md) encontró y
corrigió la interrupción de limpieza al cancelar dos veces en paralelo o
interrumpir la petición que espera al worker. Su registro detalla las once
omisiones y la evidencia posterior, incluidos cuatro recorridos UI opt-in.
La suite posterior terminó con **2473 passed, 11 skipped y 18 subtests passed**,
sin fallos, en 737,58 segundos. Los checks exactos ampliados de CI pasaron con
10, 64 y 140 pruebas en conjuntos que se superponen.

El PR #9 de reanudación de grafos permanece separado. Se conservan la lista
de proyectos tomada al arrancar por el watcher CBM y el contrato externo del
digest CRM como decisiones pendientes. Los cambios se prepararon localmente;
no se publicaron ramas ni PR, no se desplegó ni se cambió la protección de ramas.

### Alta inicial y recuperación para agentes — 6 de octubre de 2026

El [alta inicial con GitHub](SETUP.md#crear-el-primer-admin-con-github) permite
configurar la OAuth App de una instalación vacía y crear su primer Admin.
El recorrido pasó en Chrome aislado con el proveedor simulado; OAuth real y
despliegue siguen pendientes. La demo estática de Pages no ejecuta ese servidor.

La recuperación HTTP para clientes agentes se comprueba con sesiones personales
Admin y Dev: una respuesta guardada se puede leer desde la conversación aunque
el progreso volátil se haya perdido y la exportación Markdown esté pendiente.
Cerrar sesión revoca esa lectura. Las **43 pruebas de autenticación** pasaron
con SQLite temporal, OAuth y ejecución simulados; esta comprobación no equivale
a ejecutar un agente con credenciales reales ni a reiniciar el servidor.
