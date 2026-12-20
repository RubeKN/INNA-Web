# ARQUITECTURA.md: producto de software INNA

Documento de arquitectura modular del producto de software de INNA. Cubre la **Etapa 1** y deja la base lista para la **Etapa 2**. Es la fuente de verdad de entidades, invariantes, contratos y reglas. Lo leen personas y agentes de IA.

Este archivo describe el **producto para comercios**. No describe el sitio institucional de INNA ni ata la implementación a un stack.

---

## 1. Propósito y principios rectores

### 1.1 Propósito

INNA construye software a medida para comercios chicos y medianos (por ejemplo, en Tandil) que necesitan salir rápido y crecer sin rehacer el núcleo.

**Etapa 1 (salida rápida):**
- Catálogo web público.
- Checkout por WhatsApp.
- Ventas físicas en mostrador.
- Stock unificado entre canal web y canal físico.

**Etapa 2 (activación posterior, mismo núcleo):**
- Pagos online.
- Facturación electrónica ARCA.

Un comercio puede operar solo con Etapa 1. Otro puede activar Etapa 2. Ambos usan el mismo modelo de dominio, las mismas operaciones de venta y stock, y las mismas entidades base.

### 1.2 Principios

1. **Núcleo estable, módulos enchufables.** El Núcleo concentra el dominio comercial: comercios, catálogo, variantes, stock, clientes, ventas y las operaciones atómicas que las mutan. Los módulos agregan canales, cobros o cumplimiento fiscal sin reescribir ese núcleo.

2. **Aislamiento entre módulos.** Los módulos enchufables **solo** tocan el Núcleo, y lo hacen a través de sus contratos y operaciones. Nunca se llaman entre sí. Nunca comparten estado directo. Si `PagosOnline` necesita que una venta quede `pagada`, invoca al Núcleo. `FacturacionARCA` reacciona a esa venta leyendo el Núcleo o escuchando un evento del Núcleo. Un módulo no consulta tablas internas de otro.

3. **Agnóstico de stack.** Esta arquitectura define entidades, invariantes, contratos y reglas. Cada proyecto elige cómo implementarlos: almacenamiento relacional y transaccional, servicios o API, almacenamiento de archivos, webhooks o eventos. El stack concreto no forma parte de este documento.

4. **Un solo punto de escritura sobre ventas y stock.** Ningún módulo actualiza `variantes.stock_actual` ni inserta ventas por su cuenta. Toda mutación de venta o stock pasa por las operaciones atómicas del Núcleo.

5. **Multi-comercio desde el día 1.** Toda entidad de negocio lleva `comercio_id` o queda aislada por comercio. Un comercio no lee ni escribe datos de otro.

6. **Activación por comercio.** Los módulos se prenden o apagan con `modulos_activos`. El código del Núcleo no asume que un módulo esté activo.

7. **Trazabilidad.** El stock se explica con un ledger inmutable. Las ventas guardan snapshot de precio e IVA. Los cobros y las facturas se vinculan por identificadores externos únicos.

### 1.3 Capas conceptuales (sin stack)

| Capa | Responsabilidad |
| :--- | :--- |
| Núcleo | Entidades de dominio, invariantes, operaciones atómicas, eventos de dominio. |
| Módulos | Canales, integraciones y cumplimiento. Leen e invocan el Núcleo. Guardan su propio estado. |
| Almacenamiento relacional / transaccional | Persistencia del Núcleo y de las tablas propias de cada módulo. Las operaciones de venta y stock corren en una transacción. |
| Servicios / API | Contratos que exponen el Núcleo y los módulos hacia interfaces de usuario y hacia otros sistemas. |
| Almacenamiento de archivos | PDFs, imágenes de catálogo y otros binarios. El Núcleo guarda referencias (`pdf_url`, URLs de imagen), no el binario. |
| Webhooks / eventos | Entrada de proveedores externos y salida de eventos del Núcleo (`venta.creada`, `venta.pagada`, `venta.cancelada`, `stock.bajo`). |

---

## 2. Núcleo estable del dominio (Core Domain Model)

El Núcleo es el conjunto mínimo de entidades y operaciones que no cambia cuando se agrega un módulo. Las entidades de esta sección son estables: un módulo nuevo no les agrega columnas propias de su integración.

### 2.1 Diagrama de entidades

```mermaid
erDiagram
    COMERCIOS ||--o{ PRODUCTOS : posee
    COMERCIOS ||--o{ PROVEEDORES : posee
    COMERCIOS ||--o{ CLIENTES : posee
    COMERCIOS ||--o{ VENTAS : posee
    COMERCIOS ||--o{ MOVIMIENTOS_STOCK : posee
    PRODUCTOS ||--|{ VARIANTES : tiene
    PROVEEDORES |o--o{ PRODUCTOS : abastece
    PROVEEDORES |o--o{ VARIANTES : abastece
    CLIENTES |o--o{ VENTAS : realiza
    VENTAS ||--|{ DETALLE_VENTA : contiene
    VARIANTES ||--o{ DETALLE_VENTA : aparece_en
    VARIANTES ||--o{ MOVIMIENTOS_STOCK : registra

    COMERCIOS {
        string id PK
        string razon_social
        string cuit
        string condicion_iva
        json modulos_activos
        json configuracion
    }

    PROVEEDORES {
        string id PK
        string comercio_id FK
        string nombre
        string cuit
        string telefono
        string email
    }

    PRODUCTOS {
        string id PK
        string comercio_id FK
        string proveedor_id FK
        string nombre
        string categoria
        string descripcion
        boolean activo
    }

    VARIANTES {
        string id PK
        string comercio_id FK
        string producto_id FK
        string proveedor_id FK
        string nombre
        decimal precio_costo
        decimal precio_venta
        string sku
        string codigo_barras
        decimal alicuota_iva
        int stock_actual
        int stock_minimo
        boolean activo
    }

    MOVIMIENTOS_STOCK {
        string id PK
        string comercio_id FK
        string variante_id FK
        string tipo
        int cantidad
        string origen
        string referencia_id
        string nota
        datetime creado_en
    }

    CLIENTES {
        string id PK
        string comercio_id FK
        string nombre
        string telefono
        string email
        string direccion
        string dni_cuit
        string condicion_iva
        boolean consentimiento_datos
        datetime consentimiento_en
    }

    VENTAS {
        string id PK
        string comercio_id FK
        string cliente_id FK
        string canal
        string estado
        decimal subtotal
        decimal descuento
        decimal total
        string moneda
        datetime creado_en
    }

    DETALLE_VENTA {
        string id PK
        string venta_id FK
        string variante_id FK
        int cantidad
        decimal precio_unitario
        decimal alicuota_iva
        decimal subtotal
    }
```

### 2.2 Entidades mínimas

#### `comercios`

Soporte multi-comercio o aislamiento por `comercio_id` desde el día 1.

| Campo | Regla |
| :--- | :--- |
| `id` | Identificador del comercio. Toda consulta de negocio filtra por este valor. |
| `razon_social` | Nombre legal o comercial usado en comprobantes y catálogo. |
| `cuit` | Identificador fiscal del comercio. |
| `condicion_iva` | `monotributo` o `responsable_inscripto`. Determina reglas de Etapa 2. |
| `modulos_activos` | Feature flags por comercio. Ejemplo: mostrador y WhatsApp activos; pagos y ARCA inactivos. |
| `configuracion` | Parámetros del comercio que no pertenecen a un módulo (moneda por defecto, datos de contacto del catálogo, umbrales generales). |

Invariante: un registro de cualquier otra entidad del Núcleo pertenece a exactamente un `comercio_id`.

#### `productos` y `variantes`

Todo producto tiene **al menos una variante**. Ejemplos de nombre de variante: `"Único"`, `"500 g"`, `"1 kg"`, `"Talle M"`.

Precio de costo, precio de venta, SKU, código de barras, `stock_actual` y `stock_minimo` viven **siempre** en `variantes`. Eso simplifica actualizaciones masivas de precios y evita lógica duplicada entre producto simple y producto con opciones.

| Entidad | Campos relevantes | Regla |
| :--- | :--- | :--- |
| `productos` | `comercio_id`, `nombre`, `categoria`, `descripcion`, `activo`, `proveedor_id` opcional | Agrupa variantes. No guarda stock ni precio de venta. |
| `variantes` | `comercio_id`, `producto_id`, `nombre`, `precio_costo`, `precio_venta`, `sku`, `codigo_barras`, `alicuota_iva`, `stock_actual`, `stock_minimo`, `activo`, `proveedor_id` opcional | Unidad vendible y unidad de stock. |
| `proveedores` | `comercio_id`, `nombre`, `cuit`, `telefono`, `email` | Referencia opcional para reposición y precios. Un producto o una variante puede apuntar a un proveedor. |

Invariantes:
- Un producto sin variantes es inválido. Al crear un producto se crea al menos la variante `"Único"` si no hay otras.
- `sku` es único por `comercio_id` cuando está informado.
- `stock_actual` y `stock_minimo` no existen en `productos`.
- `proveedor_id` es opcional. Si está presente, el proveedor pertenece al mismo `comercio_id`.

#### `stock` (`movimientos_stock`)

Hay dos representaciones complementarias:

1. `variantes.stock_actual`: lectura rápida para catálogo, POS y alertas.
2. `movimientos_stock`: ledger inmutable y auditable. Cada cambio de stock deja un movimiento. No se edita ni se borra un movimiento ya persistido. Una corrección se registra como un movimiento nuevo.

| Campo | Valores / regla |
| :--- | :--- |
| `tipo` | `entrada`, `salida`, `ajuste`, `devolucion`, `reserva`, `liberacion` |
| `cantidad` | Entero positivo. El signo lo determina el `tipo`. |
| `origen` | Quién originó el movimiento: `mostrador`, `whatsapp`, `online`, `ajuste_manual`, `reposicion`, u otro origen declarado por el Núcleo. |
| `referencia_id` | Identificador de la venta, del ajuste o de la operación que causó el movimiento. |
| `nota` | Motivo legible. |
| `creado_en` | Marca temporal de alta. |

Semántica:
- `entrada`, `devolucion` y `liberacion` aumentan disponibilidad.
- `salida` y `reserva` disminuyen disponibilidad.
- `ajuste` fija o corrige según la operación `ajustar_stock`, y siempre deja rastro en el ledger.
- `stock_actual` se actualiza en la misma transacción que inserta el movimiento. Nunca se actualiza solo.

Disponibilidad para vender = unidades no reservadas. Una reserva baja la disponibilidad sin tratar todavía la unidad como salida definitiva. Al confirmar la venta, la reserva se convierte en salida (o se registra la salida y se libera la reserva, según la implementación, siempre con movimientos auditables). Al cancelar, se libera la reserva o se genera el movimiento inverso.

#### `clientes`

Datos mínimos necesarios para operar y contactar:

| Campo | Obligatorio | Uso |
| :--- | :--- | :--- |
| `nombre` | Sí, cuando hay cliente identificado | Identificación en venta y mensaje. |
| `telefono` | Según canal | Contacto, en especial WhatsApp. |
| `email` | No | Contacto opcional. |
| `direccion` | No | Entrega, cuando aplica. |
| `dni_cuit` | No | Dato fiscal opcional, necesario si luego se factura a un receptor identificado. |
| `condicion_iva` | No | Dato fiscal opcional del cliente. |
| `consentimiento_datos` | Sí, cuando se persisten datos personales | Cumplimiento Ley 25.326. |
| `consentimiento_en` | Sí, junto con el consentimiento | Fecha del consentimiento. |

Una venta de mostrador puede existir sin `cliente_id` si el comercio no identifica al comprador. Si se identifica, se piden solo los datos necesarios para esa operación.

Derechos de acceso, rectificación y supresión: el Núcleo debe permitir consultar, corregir y suprimir o anonimizar datos personales de un cliente de ese `comercio_id`, conservando en las ventas el mínimo histórico exigido para trazabilidad comercial y fiscal.

#### `ventas` y `detalle_venta`

Hay **una sola** entidad de ventas para todos los canales. No existe una tabla de ventas por canal.

| Campo de `ventas` | Valores / regla |
| :--- | :--- |
| `comercio_id` | Comercio dueño de la venta. |
| `cliente_id` | Opcional. |
| `canal` | Ejemplos: `mostrador`, `whatsapp`, `online`. Un módulo nuevo puede declarar un canal nuevo sin cambiar el esquema: el canal es un valor, no una tabla. |
| `estado` | `pendiente`, `pagada`, `preparando`, `entregada`, `cancelada` |
| `subtotal` | Suma de ítems antes de descuento. |
| `descuento` | Descuento aplicado a la venta. |
| `total` | Importe final. |
| `moneda` | Moneda de la venta. |
| `creado_en` | Alta de la venta. |

Cada ítem en `detalle_venta` guarda:
- `variante_id`
- `cantidad`
- `precio_unitario` (snapshot al momento de la venta)
- `alicuota_iva` (snapshot histórico al momento de la venta)
- `subtotal`

Invariantes:
- El detalle no se recalcula con el precio vigente de la variante. El precio y la alícuota quedan congelados.
- Una venta tiene al menos un ítem.
- `total = subtotal - descuento`, con las reglas de redondeo que defina el Núcleo.
- Transiciones de estado válidas las aplica solo el Núcleo. Un módulo pide la transición; no escribe `estado` por su cuenta.

Transiciones típicas:
- `pendiente` -> `pagada` (cobro confirmado)
- `pagada` -> `preparando` -> `entregada`
- `pendiente` o `pagada` -> `cancelada` (según reglas de stock y de cobro)
- Una venta `entregada` no se cancela por el mismo flujo que una `pendiente`. Una devolución posterior usa `ajustar_stock` o una operación de devolución del Núcleo, con movimiento `devolucion`.

### 2.3 Operaciones atómicas del Núcleo

Estas operaciones son el **único punto de escritura** sobre ventas y stock. Corren en una transacción del almacenamiento relacional / transaccional. Si un paso falla, no queda venta a medias ni stock descontado sin ledger.

#### `registrar_venta(...)`

Entrada mínima: `comercio_id`, `canal`, ítems (`variante_id`, `cantidad`), descuento opcional, `cliente_id` opcional, modo de stock (`descontar` o `reservar`), `idempotency_key` cuando el origen puede reintentar.

Comportamiento:
1. Verifica que el comercio exista y que el canal esté permitido para ese comercio.
2. Valida stock con **bloqueo transaccional** sobre las variantes involucradas. Evita sobreventa si mostrador y web venden la última unidad en el mismo segundo.
3. Toma snapshot de `precio_venta` y `alicuota_iva` de cada variante.
4. Inserta `venta` y `detalle_venta`.
5. Descuenta o reserva stock e inserta `movimientos_stock` (`salida` o `reserva`) con `referencia_id` de la venta.
6. Actualiza `variantes.stock_actual` en la misma transacción.
7. Emite `venta.creada`. Si alguna variante queda en o bajo `stock_minimo`, emite `stock.bajo`.

Si el stock no alcanza, la operación falla completa. No se crea la venta.

Si llega el mismo `idempotency_key` otra vez, se devuelve la venta ya creada. No se crea una segunda.

#### `confirmar_pago_venta(venta_id, referencia_externa)`

- Solo aplica a una venta `pendiente` del comercio correcto.
- `referencia_externa` identifica el cobro o la confirmación (pago en mostrador, confirmación de WhatsApp, id de pago externo).
- Pasa la venta a `pagada`.
- Si el stock estaba reservado, convierte la reserva en salida definitiva mediante movimientos auditables.
- Es idempotente: la misma `referencia_externa` sobre la misma venta no duplica el efecto.
- Emite `venta.pagada`.

#### `cancelar_venta(venta_id, motivo)`

- Pasa la venta a `cancelada` si la transición es válida.
- Si el stock estaba reservado, inserta `liberacion` y restaura disponibilidad.
- Si el stock ya se había descontado, genera el movimiento inverso auditable (`devolucion` o `entrada`, según la política del Núcleo) y restaura `stock_actual`.
- El `motivo` queda en la nota del movimiento y en el registro de cancelación del Núcleo.
- Es idempotente: cancelar una venta ya cancelada no vuelve a mover stock.
- Emite `venta.cancelada`.

#### `ajustar_stock(variante_id, tipo, cantidad, motivo)`

- Única vía para entradas, ajustes, devoluciones manuales y correcciones que no nacen de `registrar_venta`.
- `tipo` permitido en esta operación: `entrada`, `ajuste`, `devolucion` (y `salida` solo si el Núcleo la expone para mermas u otros egresos no asociados a una venta).
- Inserta `movimientos_stock` y actualiza `stock_actual` en la misma transacción.
- `motivo` es obligatorio.
- Si el resultado queda en o bajo `stock_minimo`, emite `stock.bajo`.

Prohibido: que un módulo ejecute un `UPDATE` directo sobre `variantes.stock_actual`.

### 2.4 Eventos del Núcleo

Los módulos reaccionan a hechos del Núcleo. No se enteran por llamadas cruzadas.

| Evento | Cuándo | Uso típico |
| :--- | :--- | :--- |
| `venta.creada` | Tras `registrar_venta` | Armar mensaje de WhatsApp, iniciar cobro, preparar ticket. |
| `venta.pagada` | Tras `confirmar_pago_venta` | Facturar, avisar al comercio, pasar a preparación. |
| `venta.cancelada` | Tras `cancelar_venta` | Liberar un checkout externo, avisar al cliente. |
| `stock.bajo` | Cuando `stock_actual` queda en o bajo `stock_minimo` | Alertas de reposición en mostrador. |

Los eventos llevan al menos `comercio_id`, identificador del hecho, y marca temporal. Un módulo inactivo para ese comercio ignora el evento.

### 2.5 Lecturas permitidas

Los módulos pueden leer del Núcleo, siempre filtrando por `comercio_id`:
- Catálogo: productos y variantes activas, precios de venta, disponibilidad.
- Stock: `stock_actual`, `stock_minimo`, movimientos de una variante.
- Ventas y detalle.
- Clientes, respetando minimización de datos.
- `comercios.condicion_iva`, `modulos_activos` y `configuracion`.

Las lecturas no autorizan escrituras fuera de las operaciones atómicas.

---

## 3. Módulos enchufables (Plug-in Modules)

Cada módulo tiene una responsabilidad, un contrato de lectura e invocación hacia el Núcleo, datos propios fuera del Núcleo, e invariantes. Un módulo inactivo no expone su flujo al comercio.

### 3.1 Diagrama de conexión

Todos los módulos se conectan **únicamente** al Núcleo. No hay flechas entre módulos.

```mermaid
flowchart TB
    VM["VentasMostrador"]
    CW["CheckoutWhatsApp"]
    PO["PagosOnline"]
    FA["FacturacionARCA"]

    Nucleo["Núcleo: contratos, operaciones atómicas y eventos"]

    VM -->|"lee, invoca y recibe eventos"| Nucleo
    CW -->|"lee, invoca y recibe eventos"| Nucleo
    PO -->|"lee, invoca y recibe eventos"| Nucleo
    FA -->|"lee, invoca y recibe eventos"| Nucleo
```

No hay aristas entre módulos. Cualquier llamada, cola compartida o lectura cruzada entre módulos queda fuera de esta arquitectura.

### 3.2 `VentasMostrador` (POS físico)

**Responsabilidad:** registrar ventas en el local, descontar stock en tiempo real, actualizar precios de forma masiva y alertar stock mínimo.

**Lee del Núcleo:** catálogo y variantes, `stock_actual`, `stock_minimo`, ventas del canal `mostrador`, clientes si el cajero identifica al comprador.

**Invoca del Núcleo:**
- `registrar_venta(...)` con `canal = mostrador`. En mostrador el modo habitual es descontar stock en el acto. Si el cobro es inmediato, la venta puede nacer `pagada` o pasar a `pagada` con `confirmar_pago_venta` en el mismo flujo de caja, siempre vía Núcleo.
- `cancelar_venta(venta_id, motivo)` si se anula el ticket.
- `ajustar_stock(...)` para ingresos de mercadería, mermas o recuentos.
- Operaciones de catálogo del Núcleo para cambio de `precio_venta` (ver abajo). El stock no se toca en esas operaciones.

**Actualización masiva de precios:** por porcentaje, por categoría, por proveedor o por importación. El módulo arma el lote y pide al Núcleo que actualice `variantes.precio_venta`. Las ventas ya registradas no cambian: su `detalle_venta` conserva el snapshot.

**Datos propios fuera del Núcleo:** sesión de caja, turnos, medios de cobro presenciales, preferencias de impresión de ticket, historial de lotes de actualización de precios. Relación externa por `comercio_id` y, si aplica, `venta_id`.

**Invariantes:**
- Toda venta de mostrador usa `canal = mostrador`.
- El POS no escribe `stock_actual`.
- Una alerta de stock mínimo se dispara por `stock.bajo` o por lectura de `stock_actual <= stock_minimo`. No mantiene un stock paralelo.
- El ticket de Etapa 1, sin ARCA activo, muestra la leyenda de la sección 3.5.

### 3.3 `CheckoutWhatsApp` (Etapa 1)

**Responsabilidad:** catálogo público y carrito que crean un pedido `canal = whatsapp` en estado `pendiente` y generan un enlace o mensaje prearmado de WhatsApp con el resumen y el número de pedido.

**Lee del Núcleo:** productos y variantes activas, precio de venta, disponibilidad (`stock_actual` considerando reservas), datos públicos del comercio.

**Invoca del Núcleo:**
- `registrar_venta(...)` con `canal = whatsapp`, estado inicial `pendiente`, modo de stock `reservar` (recomendado) o la política que defina el comercio en `configuracion`.
- `cancelar_venta` si el pedido vence o el comercio lo rechaza.
- `confirmar_pago_venta` cuando el comercio confirma el cobro acordado por WhatsApp. Esa confirmación la dispara el comercio o `VentasMostrador` a través del Núcleo, no una llamada directa entre módulos.

**Datos propios fuera del Núcleo:** carrito temporal, token público del catálogo, plantilla del mensaje, teléfono de WhatsApp del comercio, vencimiento del pedido pendiente. Relación externa por `comercio_id` y `venta_id`.

**Invariantes:**
- El mensaje de WhatsApp incluye número de pedido, ítems, cantidades y total. No incluye datos de tarjeta.
- El catálogo público no expone `precio_costo` ni datos internos de proveedores.
- Un pedido `pendiente` no se trata como venta cobrada.
- Si hay reserva, al cancelar o vencer se libera stock vía `cancelar_venta`.

### 3.4 `PagosOnline` (ejemplo: MercadoPago)

**Responsabilidad:** cobrar online en Etapa 2. Inicia un checkout externo, puede reservar stock con TTL, recibe la confirmación del proveedor y actualiza el Núcleo.

**Lee del Núcleo:** venta `pendiente`, total, moneda, ítems, `comercio_id`, flags de `modulos_activos`.

**Invoca del Núcleo:**
- Reserva opcional de stock con TTL (ejemplo: 15 minutos), a través de `registrar_venta` en modo `reservar` o de la operación de reserva que el Núcleo exponga. Al vencer el TTL sin pago, `cancelar_venta` libera el stock.
- `confirmar_pago_venta(venta_id, referencia_externa)` cuando el pago está acreditado.
- `cancelar_venta(venta_id, motivo)` cuando el pago se rechaza, se abandona o vence, liberando stock si estaba reservado.

**Flujo de confirmación (obligatorio):**
1. El módulo inicia el checkout en el proveedor externo y guarda su propia referencia.
2. El proveedor notifica por webhook. El módulo valida el webhook de forma criptográfica (firma o secreto del proveedor).
3. El módulo **consulta el estado directamente a la API del proveedor**. Nunca confía solo en la redirección del navegador.
4. Si el pago está acreditado, aplica idempotencia estricta por `external_payment_id` y llama a `confirmar_pago_venta`.
5. Si el pago está rechazado o cancelado, llama a `cancelar_venta` cuando corresponda.

**Datos propios fuera del Núcleo:** intentos de checkout, `external_payment_id`, estado informado por el proveedor, payload mínimo de conciliación, TTL de reserva, claves de idempotencia. Relación externa 1:1 o 1:N con `venta_id` y `comercio_id`.

**Invariantes:**
- **Regla dura:** el sistema propio **jamás** almacena datos de tarjetas (número, vencimiento, código de seguridad, banda, token reutilizable de PAN). El cobro ocurre en el entorno del proveedor.
- Un mismo `external_payment_id` no puede marcar dos veces la misma venta ni cobrar dos veces.
- Un webhook sin firma válida se rechaza y no cambia el Núcleo.
- La redirección de éxito del navegador solo sirve para mostrar un estado provisional. El estado `pagada` sale de la consulta a la API del proveedor.
- El módulo no llama a `FacturacionARCA`. Si el comercio factura, `FacturacionARCA` reacciona a `venta.pagada` o a una acción explícita del comercio sobre el Núcleo.

### 3.5 `FacturacionARCA` (Etapa 2, cumplimiento fiscal argentino)

**Responsabilidad:** emitir comprobantes legales y conservar su evidencia. Una venta puede existir sin factura y facturarse después.

**Modelo propio:** entidad o tabla `comprobantes_legales`, vinculada 1:1 a `venta_id`. Esa tabla **no** vive dentro de `ventas`.

Campos propios mínimos:
- `comercio_id`
- `venta_id` (único: una venta, un comprobante vigente; las notas de crédito o anulación se modelan como comprobantes asociados en la misma tabla del módulo)
- `tipo_comprobante`
- `punto_venta`
- `numero_comprobante`
- `cae`
- `cae_vencimiento`
- `estado_arca`
- `pdf_url` (referencia a almacenamiento de archivos)
- importes fiscales necesarios: `neto_gravado`, `iva_total`, `percepciones` cuando correspondan
- `creado_en`

**Lee del Núcleo:** venta, detalle (incluye `alicuota_iva` snapshot), cliente y sus datos fiscales si existen, `comercios.condicion_iva`, `cuit` y `razon_social`.

**Invoca del Núcleo:** lecturas. No cambia stock. No cambia el total de la venta. Si una anulación fiscal exige cancelar la venta, pide `cancelar_venta` al Núcleo; no lo hace escribiendo `ventas` por su cuenta. En el caso habitual, la factura se emite sobre una venta ya existente.

**Datos propios fuera del Núcleo:** `comprobantes_legales`, punto de venta electrónico, certificados o credenciales del adaptador, cola de emisión, respuestas de ARCA, PDF en almacenamiento de archivos.

#### Monotributo

- Emite únicamente **Factura C**.
- No discrimina IVA. `alicuota_iva` es informativa o 0 a efectos del comprobante. El precio es final.

#### Responsable Inscripto (RI)

- **Factura A** a otros responsables inscriptos: discrimina `neto_gravado`, `iva_total` (alícuota 21% o 10.5% según el ítem) y `percepciones` cuando apliquen (por ejemplo IIBB / ARBA).
- **Factura B** a consumidores finales y a monotributistas.

La condición del receptor sale de los datos fiscales del cliente. Si faltan datos obligatorios para Factura A, el módulo no emite ese tipo.

#### ARCA (ex AFIP)

- Punto de venta electrónico **dedicado** para Web Services (`wsfev1`), separado del punto de venta manual.
- El módulo guarda `tipo_comprobante`, `punto_venta`, `numero_comprobante`, `cae`, `cae_vencimiento`, `estado_arca` y `pdf_url`.
- Se puede implementar un adaptador directo a ARCA o un adaptador vía intermediario API. El Núcleo no cambia en ninguno de los dos casos.
- `estado_arca` refleja el ciclo de emisión (pendiente, autorizado, rechazado, error de comunicación). Un rechazo no borra la venta.

#### Invariante Etapa 1 (sin ARCA activo)

Mientras `FacturacionARCA` no esté activo para ese `comercio_id`, todo comprobante o ticket emitido por el sistema debe mostrar de forma visible la leyenda:

**Documento no válido como factura**

Esa leyenda aplica a tickets de mostrador, resúmenes de pedido y cualquier constancia impresa o digital generada por el producto.

**Invariantes del módulo:**
- Relación 1:1 entre comprobante vigente y `venta_id`.
- Numeración por `comercio_id` + `punto_venta` + `tipo_comprobante`, sin reutilizar números.
- El PDF se guarda en almacenamiento de archivos; el módulo conserva `pdf_url`.
- Activar ARCA no migra columnas nuevas a `ventas`.

---

## 4. Reglas para agregar módulos nuevos sin migraciones destructivas en el Núcleo

### 4.1 Aislamiento de esquema (Zero-Core-Migration Rule)

Un módulo nuevo **nunca** agrega columnas específicas de su integración a `ventas`, `productos`, `variantes` ni `clientes`.

Crea sus propias tablas o colecciones, vinculadas únicamente por:
- `comercio_id`
- `venta_id`
- `variante_id`
- `cliente_id`

La relación es externa: 1:1 o 1:N desde la entidad del Núcleo hacia la tabla del módulo.

Ejemplos correctos:
- `pagos_online` con `venta_id` y `external_payment_id`
- `comprobantes_legales` con `venta_id`
- `pedidos_whatsapp` con `venta_id` y datos del mensaje

Ejemplos incorrectos:
- columna `mercadopago_id` en `ventas`
- columna `cae` en `ventas`
- columna `whatsapp_message_id` en `clientes`

### 4.2 Extensión por `metadata` versionada y eventos

Si un módulo necesita adjuntar atributos livianos, usa almacenamiento propio del módulo. Si el Núcleo ofrece un campo `metadata` versionado en alguna entidad, ese campo solo admite claves acordadas y versionadas; no se usa para esconder el esquema de una integración.

Para reaccionar a cambios, el módulo escucha eventos del Núcleo:
- `venta.creada`
- `venta.pagada`
- `venta.cancelada`
- `stock.bajo`

El módulo persiste su reacción en sus propias tablas. No escribe el estado interno de otro módulo.

### 4.3 Activación por comercio (Feature Flags)

Cada módulo se activa o desactiva por `comercio_id` en `modulos_activos`.

- Comercio A: Etapa 1 (solo `VentasMostrador` + `CheckoutWhatsApp`).
- Comercio B: Etapa 2 (`VentasMostrador` + `CheckoutWhatsApp` + `PagosOnline` + `FacturacionARCA`).

Ambos corren sobre el mismo Núcleo. Un flujo de un módulo inactivo responde como no disponible. No deja a medias una venta ni un movimiento de stock.

### 4.4 Idempotencia y contratos estrictos

- Toda operación que viene de un servicio externo exige `idempotency_key` o `external_ref` único.
- Reintentar la misma clave devuelve el mismo resultado y no duplica venta, cobro, movimiento de stock ni comprobante.
- Ningún módulo muta `stock_actual` directamente.
- Ningún módulo inserta `ventas`, `detalle_venta` o `movimientos_stock` por fuera de las operaciones del Núcleo.
- Los contratos de entrada validan `comercio_id`, pertenencia de `venta_id` / `variante_id` / `cliente_id` a ese comercio, y el flag del módulo.

### 4.5 Checklist para agentes de IA y desarrolladores

Antes de sumar un módulo, verificar:

1. **¿El módulo habla solo con el Núcleo?** No hay imports, llamadas, colas compartidas ni tablas leídas de otro módulo.
2. **¿El esquema del Núcleo queda intacto?** No hay columnas nuevas de la integración en `ventas`, `productos`, `variantes` ni `clientes`. El módulo tiene tablas propias ligadas por `comercio_id`, `venta_id`, `variante_id` o `cliente_id`.
3. **¿Toda escritura de venta o stock pasa por el Núcleo?** `registrar_venta`, `confirmar_pago_venta`, `cancelar_venta` y `ajustar_stock` son las únicas mutaciones. `stock_actual` no se actualiza a mano.
4. **¿Las entradas externas son idempotentes?** Hay `idempotency_key` o `external_ref` único, y un reintento no duplica efectos.
5. **¿El módulo se activa por `modulos_activos`?** Un comercio sin el flag no ejecuta el flujo. Etapa 1 sigue funcionando sin Etapa 2.
6. **¿Se respetan los datos sensibles y la leyenda fiscal?** Cero datos de tarjeta en el sistema propio. Si ARCA no está activo, todo ticket muestra "Documento no válido como factura". Los datos personales se limitan a lo necesario y respetan consentimiento.

Si alguna respuesta es no, el módulo no está listo para integrarse.

---

## 5. Cumplimiento transversal (Argentina)

### 5.1 Privacidad (Ley 25.326)

- **Minimización:** `clientes` guarda solo datos necesarios para la operación (`nombre`, `telefono`, `email`, `direccion`) y datos fiscales opcionales cuando hay facturación o identificación.
- **Consentimiento:** persistir datos personales requiere `consentimiento_datos` y su fecha.
- **Derechos ARCO:** acceso, rectificación y supresión (o anonimización) de los datos del cliente, por `comercio_id`.
- **Cero almacenamiento de tarjetas:** ningún módulo ni el Núcleo guarda datos de tarjeta. El cobro online ocurre en el proveedor de pagos.
- Los módulos no copian padrones de clientes a tablas propias salvo el mínimo identificador (`cliente_id`) necesario para su función.

### 5.2 Trazabilidad fiscal y comercial

- Toda variación de stock queda en `movimientos_stock` con `tipo`, `cantidad`, `origen`, `referencia_id`, `nota` y `creado_en`.
- Toda venta conserva snapshot de `precio_unitario` y `alicuota_iva` en `detalle_venta`.
- La factura, cuando existe, vive en `comprobantes_legales` con CAE, numeración y PDF. La venta sigue siendo la fuente comercial; el comprobante es la fuente fiscal.
- En Etapa 1, sin ARCA activo, la leyenda "Documento no válido como factura" es obligatoria y visible.
- `condicion_iva` del comercio (`monotributo` o `responsable_inscripto`) determina qué comprobantes puede emitir Etapa 2. El Núcleo guarda esa condición; `FacturacionARCA` aplica las reglas.

---

## 6. Mapa rápido Etapa 1 y Etapa 2

| Capacidad | Etapa 1 | Etapa 2 |
| :--- | :--- | :--- |
| Catálogo y variantes | Sí | Sí |
| Stock unificado y ledger | Sí | Sí |
| Venta única multicanal | Sí (`mostrador`, `whatsapp`) | Sí (suma `online` u otros canales) |
| `VentasMostrador` | Activo | Activo |
| `CheckoutWhatsApp` | Activo | Activo u opcional |
| `PagosOnline` | Inactivo | Activo |
| `FacturacionARCA` | Inactivo | Activo |
| Leyenda "Documento no válido como factura" | Obligatoria | No aplica al comprobante legal ya autorizado; los tickets no fiscales la mantienen si se emiten |

Pasar de Etapa 1 a Etapa 2 activa flags y despliega módulos. No reescribe `ventas`, no parte el stock por canal y no exige migrar el historial a otro modelo.

---

## 7. Glosario breve

| Término | Significado en este documento |
| :--- | :--- |
| Núcleo | Dominio estable y único punto de escritura de ventas y stock. |
| Módulo | Capacidad enchufable, aislada, activable por comercio. |
| Variante | Unidad vendible y unidad de stock. Todo producto tiene al menos una. |
| Ledger | `movimientos_stock`, historial inmutable de stock. |
| Snapshot | Precio e IVA copiados al `detalle_venta` en el momento de la venta. |
| TTL | Tiempo de vida de una reserva de stock. |
| CAE | Código de autorización electrónico de ARCA. |
| Zero-Core-Migration | Un módulo nuevo no altera el esquema de las entidades del Núcleo. |
