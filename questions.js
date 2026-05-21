window.QUESTIONS = [
  {
    "id": 1,
    "question": "¿Qué se recomienda crear en las vistas de tipo formulario en Odoo?",
    "options": {
      "a": "Campos calculados.",
      "b": "Menús desplegables.",
      "c": "Acciones de ventana.",
      "d": "Grupos con múltiples columnas."
    },
    "answer": "d"
  },
  {
    "id": 2,
    "question": "¿Cuál es el propósito de una base de datos en un sistema ERP como Odoo?",
    "options": {
      "a": "Gestionar únicamente la información financiera.",
      "b": "Realizar funciones y disparadores en la línea de comandos.",
      "c": "Almacenar tablas, objetos y vistas de la aplicación.",
      "d": "Almacenar únicamente datos de clientes."
    },
    "answer": "c"
  },
  {
    "id": 3,
    "question": "¿Qué opción de configuración debe activarse en los parámetros generales para permitir el trabajo con sububicaciones en Odoo?",
    "options": {
      "a": "Ingresar en Inventario / Configuración / Tipos de operación y suprimir el diario padre.",
      "b": "Acceder a Ajustes / Técnico / Identificadores externos y añadir una secuencia nueva.",
      "c": "Ir a Contabilidad / Configuración / Métodos de pago y activar el cobro por tarjeta.",
      "d": "Ir a Ajustes / Inventario / Almacén y marcar “Ubicaciones de almacenamiento”."
    },
    "answer": "d"
  },
  {
    "id": 4,
    "question": "Si quiero ejecutar el programador de abastecimiento de forma manual en Odoo se debe ir a la ruta:",
    "options": {
      "a": "Inventario/Operaciones/Abastecimiento: ejecutar el programador",
      "b": "Ajustes/Inventario/Abastecimiento: ejecutar el programador",
      "c": "Técnico/Automatización/Abastecimiento: ejecutar el programador",
      "d": "Solo es posible si estamos en el modo desarrollador"
    },
    "answer": "a"
  },
  {
    "id": 5,
    "question": "¿Desde qué ruta técnica específica se gestiona la modificación, jerarquía y creación de todos los elementos de menú del ERP en Odoo?",
    "options": {
      "a": "Técnico / Estructura de la base de datos / Modelos",
      "b": "Ajustes / Técnico / Secuencias e identificadores",
      "c": "Usuarios y compañías / Grupos / Heredado",
      "d": "Ajustes / Técnico / Interfaz de usuario / Elementos de menú"
    },
    "answer": "d"
  },
  {
    "id": 6,
    "question": "Dentro del ciclo de vida de un ERP, ¿en qué fase se elabora el análisis de procesos, se establecen los objetivos y beneficios deseados, y se analiza el impacto en el negocio antes de decidir la implantación?",
    "options": {
      "a": "Fase de Iniciación",
      "b": "Fase de Adopción",
      "c": "Fase de Selección",
      "d": "Fase de Implantación"
    },
    "answer": "a"
  },
  {
    "id": 7,
    "question": "¿Cómo se accede a la interfaz de administración de la base de datos de Odoo?",
    "options": {
      "a": "A través del menú de ajustes.",
      "b": "Mediante comandos de terminal.",
      "c": "En la url http://IP:8069/web/database/manager o haciendo click en administrar bases de datos",
      "d": "Desde la aplicación móvil."
    },
    "answer": "c"
  },
  {
    "id": 8,
    "question": "¿Cuál de los siguientes NO es un tipo de ubicación en Odoo?",
    "options": {
      "a": "Ubicación interna",
      "b": "Ubicación del proveedor",
      "c": "Ubicación del cliente",
      "d": "Ubicación financiera"
    },
    "answer": "d"
  },
  {
    "id": 9,
    "question": "¿Qué posibilidad avanzada ofrece la sección de Informes de Odoo para realizar análisis de datos complejos fuera del ERP?",
    "options": {
      "a": "Fuerza una conversión directa a sentencias psql de inserción relacional.",
      "b": "Modifica automáticamente las reglas mínimas del planificador de stock sin avisar.",
      "c": "Permite exportar los datos recopilados de texto directamente a un fichero de Excel (xls).",
      "d": "Habilita la compilación del código fuente de las vistas QWeb en entornos de desarrollo externos."
    },
    "answer": "c"
  },
  {
    "id": 10,
    "question": "¿Cómo calcula Odoo el valor de stock “Previsto” de un artículo a diferencia de su stock “Real”?",
    "options": {
      "a": "Multiplicando las unidades reales por el precio de coste libre de impuestos.",
      "b": "Extrayendo la media aritmética de las categorías All/Expenses y All/Saleable.",
      "c": "Contabilizando exclusivamente los movimientos registrados en las facturas en estado borrador.",
      "d": "Sumando al stock real las unidades que se esperan recibir de compras y restando las comprometidas para ventas."
    },
    "answer": "d"
  },
  {
    "id": 11,
    "question": "¿Qué operación se realiza al seleccionar la opción “Respaldo de la base de datos” en Odoo?",
    "options": {
      "a": "Eliminar la base de datos.",
      "b": "Crear una nueva base de datos.",
      "c": "Restaurar la base de datos.",
      "d": "Hacer una copia de seguridad de la base de datos."
    },
    "answer": "d"
  },
  {
    "id": 12,
    "question": "¿Qué tipo de vistas se pueden crear en Odoo?",
    "options": {
      "a": "Vistas de tipo texto y de tipo imagen.",
      "b": "Vistas de tipo lista y de tipo tabla.",
      "c": "Vistas de tipo lista y de tipo formulario.",
      "d": "Vistas de tipo gráfico y de tipo diagrama."
    },
    "answer": "c"
  },
  {
    "id": 13,
    "question": "¿Dónde se configuran las acciones de ventana en Odoo?",
    "options": {
      "a": "En la pestaña de Ajustes Técnicos.",
      "b": "En la pestaña de Usuarios y Grupos.",
      "c": "En la pestaña de Configuración General.",
      "d": "En la pestaña de Elementos de Menú."
    },
    "answer": "d"
  },
  {
    "id": 14,
    "question": "¿Por qué razón el texto desaconseja modificar directamente los permisos de los grupos predeterminados de Odoo para dar más privilegios sobre un objeto?",
    "options": {
      "a": "Porque desinstala el módulo de Inventario de manera automatizada",
      "b": "Porque fuerza la conversión del motor relacional a una interfaz puramente estática",
      "c": "Porque alterar grupos base nativos rompe la lógica estándar de Odoo y puede ocasionar graves quebraderos de cabeza técnicos en el futuro",
      "d": "Porque bloquea inmediatamente la cuenta del usuario Administrator por tiempo indefinido"
    },
    "answer": "c"
  },
  {
    "id": 15,
    "question": "¿Qué se necesita para que un informe en Odoo se pueda mostrar en el navegador en lugar de en PDF?",
    "options": {
      "a": "Seleccionar el tipo de informe como HTML.",
      "b": "Instalar un complemento de navegador especializado.",
      "c": "Modificar la configuración del servidor.",
      "d": "Convertirlo a un formato de imagen."
    },
    "answer": "a"
  },
  {
    "id": 16,
    "question": "¿Qué son los objetos en Odoo?",
    "options": {
      "a": "Módulos específicos del ERP para realizar ciertas tareas.",
      "b": "Funciones que realizan operaciones sobre los datos del ERP.",
      "c": "Tablas de la base de datos a las que se accede a través de un objeto en el lenguaje orientado a objetos.",
      "d": "Vistas de la interfaz de usuario del ERP."
    },
    "answer": "c"
  },
  {
    "id": 17,
    "question": "¿Con qué entorno podemos desarrollar nuestra página web corporativa en Odoo?",
    "options": {
      "a": "html",
      "b": "php",
      "c": "WYSIWYG",
      "d": "python"
    },
    "answer": "c"
  },
  {
    "id": 18,
    "question": "¿Qué significan las categorías por defecto de Odoo All/Expenses y All/Deliveries?",
    "options": {
      "a": "All/Expenses son los productos para clientes normales y All/Deliveries son los productos para clientes VIP",
      "b": "All/Expenses son los productos de lujo y All/Deliveries son los productos de saldo",
      "c": "Esas categorías no están definidas en Odoo",
      "d": "All/Expenses son los productos que compramos y All/Deliveries son los productos que enviamos."
    },
    "answer": "d"
  },
  {
    "id": 19,
    "question": "¿Qué atributo específico de Odoo se emplea dentro de las etiquetas HTML del informe QWeb para enlazar y volcar el valor de un campo concreto del objeto (por ejemplo, coche.x_modelo)?",
    "options": {
      "a": "t-name",
      "b": "t-call",
      "c": "css-class",
      "d": "t-field"
    },
    "answer": "d"
  },
  {
    "id": 20,
    "question": "¿Cómo se llama a un programa diseñado para cubrir una función específica de un ERP como Odoo?",
    "options": {
      "a": "Módulo.",
      "b": "Asistente.",
      "c": "Subprograma.",
      "d": "Componente."
    },
    "answer": "a"
  },
  {
    "id": 21,
    "question": "¿Qué ocurre si asociamos un grupo de seguridad a una aplicación concreta durante su proceso de creación en Odoo?",
    "options": {
      "a": "El sistema elimina de inmediato todos los menús raíz de los administradores",
      "b": "Todos los usuarios de la base de datos pasan a formar parte de ese grupo de golpe",
      "c": "Es posible acotar y restringir el uso de dicho grupo específicamente a ese módulo funcional",
      "d": "Se desactiva irrevocablemente el modo desarrollador de la base de datos"
    },
    "answer": "c"
  },
  {
    "id": 22,
    "question": "¿Qué surge como resultado de la fase de iniciación?",
    "options": {
      "a": "Documento de especificación de requisitos (SRD).",
      "b": "Memoria de análisis.",
      "c": "Documento de Diseño del Software (SDD).",
      "d": "Plan de implantación."
    },
    "answer": "b"
  },
  {
    "id": 23,
    "question": "¿En qué consiste la integración incremental?",
    "options": {
      "a": "Se prueba todo el sistema al final del desarrollo.",
      "b": "No se realizan pruebas de integración.",
      "c": "Se prueba cada módulo por separado y luego se integran todos de una vez.",
      "d": "Se combina el siguiente módulo con los ya probados, creando una jerarquía arborescente."
    },
    "answer": "d"
  },
  {
    "id": 24,
    "question": "¿Cómo se define una vista de búsqueda por campos de búsqueda en Odoo?",
    "options": {
      "a": "Con la etiqueta <filter>.",
      "b": "Con la etiqueta <domain>.",
      "c": "Con la etiqueta <search>.",
      "d": "Con la etiqueta <form>."
    },
    "answer": "c"
  },
  {
    "id": 25,
    "question": "¿Qué ruta secuencial debe seguir el usuario dentro de Odoo para la creación de un nuevo cliente?",
    "options": {
      "a": "Sitio Web / Datos Principales / Pasarelas de Pago",
      "b": "Inventario / Configuración / Almacenes",
      "c": "Ajustes / Técnico / Identificadores externos",
      "d": "Contabilidad / Clientes / Clientes"
    },
    "answer": "d"
  },
  {
    "id": 26,
    "question": "¿Para qué se utiliza la herencia de vistas en Odoo?",
    "options": {
      "a": "Para modificar vistas sin alterar el código original.",
      "b": "Para duplicar vistas existentes.",
      "c": "Para eliminar vistas no deseadas del sistema.",
      "d": "Para compartir vistas entre diferentes usuarios."
    },
    "answer": "a"
  },
  {
    "id": 27,
    "question": "¿Qué característica principal ofrece el módulo de Punto de Venta de Odoo?",
    "options": {
      "a": "Gestión de inventario manual",
      "b": "Generación de informes financieros avanzados",
      "c": "Integración con tiendas y restaurantes, funcionando en cualquier dispositivo con navegador web.",
      "d": "Gestión de recursos humanos"
    },
    "answer": "c"
  },
  {
    "id": 28,
    "question": "Durante las pruebas de integración realizadas en la fase técnica del proyecto, ¿cuál es la diferencia crucial entre la integración incremental y la no incremental?",
    "options": {
      "a": "La incremental exige cambiar obligatoriamente la base de datos relacional por una basada en ficheros planos",
      "b": "La no incremental une todos los módulos aislados de golpe para probar el programa completo; la incremental combina secuencialmente cada nuevo módulo con los ya verificados",
      "c": "La no incremental se realiza exclusivamente en papel durante el diseño y el análisis detallado",
      "d": "La no incremental la ejecutan los usuarios finales; la incremental es de tipo caja blanca para consultores"
    },
    "answer": "b"
  },
  {
    "id": 29,
    "question": "¿Qué documento formal es preciso crear si el cliente desea una devolución de su venta pero todavía no ha pagado la factura emitida y validada en Odoo?",
    "options": {
      "a": "Una factura rectificativa.",
      "b": "Un registro de caja menor con saldo positivo.",
      "c": "Un presupuesto de compra recurrente.",
      "d": "Un albarán interno de pérdida de tránsito."
    },
    "answer": "a"
  },
  {
    "id": 30,
    "question": "¿Cómo se elimina una base de datos en Odoo?",
    "options": {
      "a": "Utilizando comandos en la línea de comandos.",
      "b": "Haciendo clic en “Eliminar base de datos” en la interfaz de administración.",
      "c": "Seleccionando “Eliminar” desde el menú principal.",
      "d": "Seleccionando “Restaurar” y luego “Eliminar”."
    },
    "answer": "b"
  },
  {
    "id": 31,
    "question": "¿A qué cuatro operaciones granulares específicas hacen referencia los \"Permisos de acceso\" sobre un objeto de datos concreto?",
    "options": {
      "a": "Filtrado interno, Ocultación invisible, Llamada layout y Enlace de DFDs",
      "b": "Duplicado, Herencia, Depuración e Impresión en PDF",
      "c": "Indexación, Cifrado, Migración incremental y Compresión de tablas",
      "d": "Lectura, Escritura, Creación y Eliminación"
    },
    "answer": "d"
  },
  {
    "id": 32,
    "question": "¿Cuál es el propósito de crear un nuevo grupo en Odoo?",
    "options": {
      "a": "Organizar a los usuarios en categorías específicas.",
      "b": "Definir roles y responsabilidades para un conjunto de usuarios.",
      "c": "Todas las opciones son correctas.",
      "d": "Asignar permisos de usuario a un grupo específico."
    },
    "answer": "c"
  },
  {
    "id": 33,
    "question": "¿Cuál es la función del módulo de CRM en Odoo?",
    "options": {
      "a": "Controlar el inventario.",
      "b": "Llevar la contabilidad.",
      "c": "Gestionar la relación con los clientes.",
      "d": "Diseñar páginas web."
    },
    "answer": "c"
  },
  {
    "id": 34,
    "question": "¿En qué módulo de un ERP se lleva a cabo la gestión de perfiles y responsabilidades?",
    "options": {
      "a": "En el módulo de gestión contable y financiera.",
      "b": "En el módulo de gestión de personal.",
      "c": "En el módulo de gestión de relaciones con los clientes.",
      "d": "En el módulo de facturación."
    },
    "answer": "b"
  },
  {
    "id": 35,
    "question": "Trabajando con Odoo. ¿En qué parte de la realización de un presupuesto se selecciona el almacén desde que se venderá el producto?",
    "options": {
      "a": "Otra información.",
      "b": "Equipo de ventas.",
      "c": "Producto opcional.",
      "d": "Líneas de pedido."
    },
    "answer": "a"
  },
  {
    "id": 36,
    "question": "¿Qué opción de configuración debe activarse en los parámetros generales para permitir el trabajo con sububicaciones?",
    "options": {
      "a": "Ir a Contabilidad / Configuración / Métodos de pago y activar el cobro por tarjeta.",
      "b": "Acceder a Ajustes / Técnico / Identificadores externos y añadir una secuencia nueva.",
      "c": "Ir a Ajustes / Inventario / Almacén y marcar \"Ubicaciones de almacenamiento\".",
      "d": "Ingresar en Inventario / Configuración / Tipos de operación y suprimir el diario padre."
    },
    "answer": "c"
  },
  {
    "id": 37,
    "question": "En el módulo estándar de Ventas de Odoo, ¿qué niveles de permisos típicos se pueden asignar mediante el desplegable de configuración del usuario?",
    "options": {
      "a": "Invitado externo, Consultor de reingeniería y Programador de vistas.",
      "b": "Acceso ilimitado por terminal de punto de venta e impresión en Bootstrap.",
      "c": "Lectura, Escritura, Creación y Eliminación en cajas de texto independientes.",
      "d": "Usuario: Solo mostrar documentos propios; Usuario: Mostrar todos los documentos; Administrador."
    },
    "answer": "d"
  },
  {
    "id": 38,
    "question": "¿Cómo se registran los movimientos de inventario en el Punto de Venta de Odoo?",
    "options": {
      "a": "Automáticamente en la existencias.",
      "b": "Se sincronizan semanalmente siempre y cuando se tenga conexión a internet.",
      "c": "Las ventas realizadas en el punto de venta no se registran en el inventario.",
      "d": "El usuario debe restar de forma manual el movimiento de existencias."
    },
    "answer": "a"
  },
  {
    "id": 39,
    "question": "¿Cuál es una función importante del módulo contable y financiero en un ERP?",
    "options": {
      "a": "Generación de informes contables.",
      "b": "Codificación y numeración de productos.",
      "c": "Gestión de empleados.",
      "d": "Seguimiento de tarifas de proveedores."
    },
    "answer": "a"
  },
  {
    "id": 40,
    "question": "¿Qué se debe hacer para limitar el acceso a una nueva entidad creada en Odoo?",
    "options": {
      "a": "Ocultar la entidad para todos los usuarios excepto el administrador.",
      "b": "Asignar permisos específicos a cada usuario individualmente.",
      "c": "Eliminar la entidad de la estructura de la base de datos.",
      "d": "Definir grupos de usuarios y asignar permisos a esos grupos."
    },
    "answer": "d"
  },
  {
    "id": 41,
    "question": "El modelo que debo relacionar en Odoo para que me muestre el listado de proveedores de pago es...",
    "options": {
      "a": "pagos.provider",
      "b": "provider.payment.py",
      "c": "Ninguna de las otras respuestas es correcta.",
      "d": "payment.provider"
    },
    "answer": "d"
  },
  {
    "id": 42,
    "question": "Para restaurar una base de datos en PostgreSQL:",
    "options": {
      "a": "Primero se debe crear una base de datos con el mismo nombre que la que se quiere restaurar.",
      "b": "Se hace con la orden psql <base_de_datos> > copia.sql",
      "c": "Se utiliza el comando copy.",
      "d": "Se utiliza el comando cron."
    },
    "answer": "a"
  },
  {
    "id": 43,
    "question": "¿Cuándo utiliza el sistema de forma automatizada la ubicación virtual denominada \"Pérdida de inventario\"?",
    "options": {
      "a": "Cada vez que un cliente rechaza un borrador de presupuesto en el módulo comercial.",
      "b": "Durante los tránsitos y transportes físicos efectuados entre las distintas sedes de una multinacional.",
      "c": "Para almacenar productos consumibles que han superado la fecha límite de caducidad legal.",
      "d": "Para la gestión de correcciones manuales del inventario cuando se modifican unidades directamente, por ejemplo, desde la ficha de producto."
    },
    "answer": "d"
  },
  {
    "id": 44,
    "question": "Durante la edición y validación del albarán de entrega al cliente, ¿en qué columna específica se debe reflejar obligatoriamente la cantidad realmente entregada?",
    "options": {
      "a": "En la columna \"Referencia interna\".",
      "b": "En la columna \"Previsto\".",
      "c": "En la columna \"Hecho\".",
      "d": "En la columna \"Impuestos libres\"."
    },
    "answer": "c"
  },
  {
    "id": 45,
    "question": "¿Qué opción se utiliza para definir acciones que enlacen opciones de menú con vistas en Odoo?",
    "options": {
      "a": "Acciones de configuración.",
      "b": "Acciones de formulario.",
      "c": "Acciones de ventana.",
      "d": "Acciones de base de datos."
    },
    "answer": "c"
  },
  {
    "id": 46,
    "question": "¿Cuál es la secuencia lógica que sigue un proceso estándar de ventas desde que se consolida el interés del cliente?",
    "options": {
      "a": "Registrar la asistencia laboral, descontar stock manual y lanzar una transferencia de tránsito.",
      "b": "Emitir una factura rectificativa, validar un albarán interno y solicitar un presupuesto a proveedor.",
      "c": "Crear una regla de abastecimiento mínima y forzar la facturación sin validar el pedido.",
      "d": "Hacer una orden de venta, crear un albarán de salida para la entrega y generar la factura correspondiente."
    },
    "answer": "d"
  },
  {
    "id": 47,
    "question": "El error al generar informes personalizados en Odoo \"ValueError: External ID not found in the system: coches.informe\" se corrige...",
    "options": {
      "a": "Activando el modo desarrollador.",
      "b": "Localizando el ID en la vista del informe e introduciendo un nuevo identificador externo.",
      "c": "Ninguna de las otras opciones es correcta.",
      "d": "Creando la vista informe con formato QWeb."
    },
    "answer": "b"
  },
  {
    "id": 48,
    "question": "Considere un fragmento descriptivo de interfaz en Odoo donde se definen dentro de etiquetas de formulario los campos \"nombre\" y \"edad\". ¿Qué tipo de vista se está instanciando formalmente con dicho fragmento?",
    "options": {
      "a": "Una estructura Kanban basada en tarjetas de producción ágiles.",
      "b": "Una plantilla de informe personalizado QWeb.",
      "c": "Una vista de tipo formulario (form) para edición o captura de datos.",
      "d": "Una vista de tipo lista o árbol (list / tree)."
    },
    "answer": "c"
  },
  {
    "id": 49,
    "question": "¿Cuál es la finalidad de la fase de producción y soporte?",
    "options": {
      "a": "Hacer que el sistema instalado siga funcionando y proporcionar soporte.",
      "b": "Exportar e importar datos en formato CSV.",
      "c": "Desarrollar módulos complementarios.",
      "d": "Crear manuales."
    },
    "answer": "a"
  },
  {
    "id": 50,
    "question": "¿Qué propiedad estructural define la organización jerárquica de los Elementos de menú en Odoo?",
    "options": {
      "a": "Dependen del número de imágenes estáticas renderizadas por Bootstrap.",
      "b": "Están limitados a un máximo absoluto de dos niveles de profundidad.",
      "c": "Se vinculan obligatoriamente mediante relaciones asimétricas no incrementales.",
      "d": "Cada opción de menú depende directamente de un Menú padre."
    },
    "answer": "d"
  },
  {
    "id": 51,
    "question": "¿Qué requisito de datos es totalmente imprescindible cumplimentar en la ficha de producto para que las reglas automáticas funcionen?",
    "options": {
      "a": "Asignar de forma estricta la cuenta de Paypal en el método de cobro recurrente.",
      "b": "Contar con un mínimo de tres almacenes físicos operativos enlazados por pasarelas.",
      "c": "Disponer del identificador externo QWeb de impresión de informes en PDF.",
      "d": "Tener correctamente rellenos y asignados los datos del proveedor en la pestaña Compra."
    },
    "answer": "d"
  },
  {
    "id": 52,
    "question": "¿Cuál es la función de la vista \"Notas internas\" en el perfil de un cliente o proveedor?",
    "options": {
      "a": "Almacenar las claves y cifrados del protocolo SSL para la comunicación interempresarial.",
      "b": "Servir como texto descriptivo para anotar mensajes visibles en cada consulta, permitiendo planificar actividades.",
      "c": "Albergar de forma estricta los asientos de rectificación contable automatizados.",
      "d": "Registrar las cuentas del balance de pérdidas y ganancias provisionales de la PYME."
    },
    "answer": "b"
  },
  {
    "id": 53,
    "question": "¿Cuál es el objetivo de las pruebas de integración en el desarrollo de software?",
    "options": {
      "a": "Detectar errores en el código.",
      "b": "Evaluar el rendimiento del sistema.",
      "c": "Verificar el diseño y construcción del programa.",
      "d": "Validar los requisitos del cliente."
    },
    "answer": "c"
  },
  {
    "id": 54,
    "question": "¿Qué regla de visibilidad crítica entra en juego en Odoo en el preciso instante en que una entrada de menú se vincula formalmente a un Grupo de usuarios determinado?",
    "options": {
      "a": "Pasa a convertirse de forma irreversible en una vista estática inmutable.",
      "b": "Se duplica automáticamente en todas las aplicaciones instaladas en segundo plano.",
      "c": "Deja de ser visible de forma inmediata para cualquier usuario que NO pertenezca a dicho grupo.",
      "d": "Requiere obligatoriamente compilar de nuevo el archivo XML core de la base de datos."
    },
    "answer": "c"
  },
  {
    "id": 55,
    "question": "¿Qué automatización básica se desencadena en el ERP al configurar las \"Reglas de stock mínimas\" en un producto?",
    "options": {
      "a": "El sistema genera de forma automática un borrador de presupuesto de compra cuando las existencias caen por debajo del mínimo.",
      "b": "Se modifica automáticamente el precio de coste del artículo en el catálogo de ventas.",
      "c": "Fuerza un cambio de categoría jerárquica padre-hijo hacia el nodo raíz All/Expenses.",
      "d": "Se detiene de inmediato la venta del artículo y se emite una factura rectificativa al cliente."
    },
    "answer": "a"
  },
  {
    "id": 56,
    "question": "¿Por qué razón técnica de peso se desaconseja terminantemente borrar o eliminar físicamente campos de los objetos preexistentes del sistema?",
    "options": {
      "a": "Porque revoca la contraseña de todos los miembros pertenecientes al departamento comercial.",
      "b": "Porque la base de datos se autoconvierte de manera instantánea en un formato no relacional.",
      "c": "Porque un mismo campo de un objeto puede ser explotado simultáneamente por múltiples módulos y su supresión generaría efectos colaterales imprevistos.",
      "d": "Porque inhabilita inmediatamente la visualización de los estilos CSS de Bootstrap."
    },
    "answer": "c"
  },
  {
    "id": 57,
    "question": "¿Qué vista debo modificar para incluir un nuevo campo en el formulario de un producto en Odoo?",
    "options": {
      "a": "form.product",
      "b": "product.form",
      "c": "Todas las otras opciones son falsas.",
      "d": "product.template.product.form"
    },
    "answer": "d"
  },
  {
    "id": 58,
    "question": "¿Cuál es el propósito del módulo de Inventario en Odoo 18?",
    "options": {
      "a": "Controlar el número de tiendas",
      "b": "Planificar proyectos",
      "c": "Gestionar los productos que se venden en la página web",
      "d": "Controlar el stock de productos"
    },
    "answer": "d"
  },
  {
    "id": 59,
    "question": "¿Cuál de los siguientes NO es un tipo de ubicación en Odoo 18?",
    "options": {
      "a": "Ubicación del proveedor",
      "b": "Ubicación interna",
      "c": "Ubicación financiera",
      "d": "Ubicación del cliente"
    },
    "answer": "c"
  },
  {
    "id": 60,
    "question": "¿Qué motor se utiliza para crear informes en Odoo?",
    "options": {
      "a": "Qweb",
      "b": "JasperReports",
      "c": "Crystal Reports",
      "d": "ReportLab"
    },
    "answer": "a"
  },
  {
    "id": 61,
    "question": "¿Dónde se encuentra la configuración de los menús en Odoo?",
    "options": {
      "a": "En la pestaña Usuarios y compañías.",
      "b": "En la pestaña Configuración avanzada.",
      "c": "En la pestaña Ajustes, en la opción Configuración de menús.",
      "d": "En la pestaña Técnico, en la opción Elementos de menú."
    },
    "answer": "d"
  },
  {
    "id": 62,
    "question": "¿Qué tipo de producto NO es una opción al crear un nuevo producto en Odoo 18?",
    "options": {
      "a": "Servicios",
      "b": "Combo",
      "c": "Consumible - Goods",
      "d": "Digital"
    },
    "answer": "d"
  },
  {
    "id": 63,
    "question": "¿Qué módulo de Odoo 18 permite la creación y gestión de tiendas en línea?",
    "options": {
      "a": "Blog",
      "b": "Tiendas-online",
      "c": "Sitio Web",
      "d": "eCommerce"
    },
    "answer": "d"
  },
  {
    "id": 64,
    "question": "¿Por defecto cada cuánto se ejecuta el programador de abastecimiento en Odoo 18?",
    "options": {
      "a": "Cada 2 horas",
      "b": "Cada 1 día",
      "c": "Cada 1 hora",
      "d": "Cada 1 minuto"
    },
    "answer": "b"
  },
  {
    "id": 65,
    "question": "¿Qué módulo debemos instalar en Odoo 18 para hacer el seguimiento de ofertas a los clientes?",
    "options": {
      "a": "CRM",
      "b": "Compras",
      "c": "Facturación",
      "d": "Ventas"
    },
    "answer": "a"
  },
  {
    "id": 66,
    "question": "¿Cuál es la funcionalidad del módulo base en Odoo?",
    "options": {
      "a": "Operar con la aplicación de forma mínima.",
      "b": "Gestionar las relaciones con el cliente.",
      "c": "Generar informes financieros.",
      "d": "Realizar la gestión de ventas."
    },
    "answer": "a"
  },
  {
    "id": 67,
    "question": "¿Qué implica la fase de implantación en un proyecto?",
    "options": {
      "a": "Proporcionar documentación al cliente.",
      "b": "Realizar pruebas de aceptación del cliente.",
      "c": "Integrar el sistema funcional con el sistema productivo actual de la empresa.",
      "d": "Crear especificaciones del sistema a alto nivel."
    },
    "answer": "c"
  },
  {
    "id": 68,
    "question": "¿Cuál es la función de los elementos de menú en Odoo?",
    "options": {
      "a": "Organizar las acciones de ventana.",
      "b": "Navegar a las acciones de ventana definidas.",
      "c": "Definir filtros de búsqueda.",
      "d": "Crear campos calculados."
    },
    "answer": "b"
  },
  {
    "id": 69,
    "question": "¿Dónde se activa el modo desarrollador en Odoo?",
    "options": {
      "a": "En ajustes de las aplicaciones",
      "b": "Hay que instalar el módulo Developer tools",
      "c": "Hay que modificar el archivo odoo.conf",
      "d": "En ajustes de las opciones generales"
    },
    "answer": "d"
  },
  {
    "id": 70,
    "question": "¿Desde la pantalla Aplicaciones de Odoo, una vez instalado de forma manual, es posible ver el nombre técnico de los módulos?",
    "options": {
      "a": "Sí, activando el modo desarrollador",
      "b": "No, nunca",
      "c": "Sí, es el nombre que aparece en cada módulo",
      "d": "No, a no ser que se modifique la configuración de la base de datos PostgreSQL"
    },
    "answer": "a"
  },
  {
    "id": 71,
    "question": "¿Qué implica la fase de iniciación en el ciclo de vida de un proyecto?",
    "options": {
      "a": "Realizar mantenimiento y soporte.",
      "b": "Realizar pruebas de aceptación del cliente.",
      "c": "Implementar el sistema en la empresa.",
      "d": "Detectar la viabilidad del proyecto y planificar su desarrollo."
    },
    "answer": "d"
  },
  {
    "id": 72,
    "question": "¿En qué módulo de un ERP se lleva a cabo la gestión de bancos?",
    "options": {
      "a": "En el módulo de facturación",
      "b": "En el módulo de gestión de personal",
      "c": "En el módulo de gestión de relaciones con los clientes",
      "d": "En el módulo de gestión contable y financiera"
    },
    "answer": "d"
  },
  {
    "id": 73,
    "question": "¿Qué tipos de funcionalidades pueden ser comunes e independientes del sector de negocio en un ERP?",
    "options": {
      "a": "Producción y contabilidad analítica.",
      "b": "Facturación y compras.",
      "c": "Financieras y contabilidad.",
      "d": "Contabilidad y gestión de personal."
    },
    "answer": "d"
  },
  {
    "id": 74,
    "question": "¿Qué módulos mínimos necesitamos tener instalados para crear clientes y proveedores en Odoo 18?",
    "options": {
      "a": "Compras y Ventas",
      "b": "Facturación y Sitio Web",
      "c": "Facturación e Inventario.",
      "d": "Contabilidad y ventas"
    },
    "answer": "a"
  },
  {
    "id": 75,
    "question": "¿Qué es QWeb en Odoo?",
    "options": {
      "a": "Un lenguaje de programación.",
      "b": "Una herramienta de modelado de datos.",
      "c": "Un framework para desarrollo web.",
      "d": "Un formato en XML para hacer informes."
    },
    "answer": "d"
  },
  {
    "id": 76,
    "question": "Trabajando con Odoo 18. ¿En qué parte de la realización de un presupuesto se selecciona el almacen desde que se venderá el producto?",
    "options": {
      "a": "Líneas de pedido",
      "b": "Equipo de ventas",
      "c": "Otra información",
      "d": "Producto opcional"
    },
    "answer": "c"
  },
  {
    "id": 77,
    "question": "¿Qué operación se realiza al seleccionar la opción “Respaldo de la base de datos”?",
    "options": {
      "a": "Restaurar la base de datos.",
      "b": "Eliminar la base de datos.",
      "c": "Crear una nueva base de datos.",
      "d": "Hacer una copia de seguridad de la base de datos."
    },
    "answer": "d"
  },
  {
    "id": 78,
    "question": "¿Cuál es una funcionalidad del módulo de facturación en un ERP?",
    "options": {
      "a": "Gestión de empleados.",
      "b": "Configuración de formas de pago.",
      "c": "Seguimiento de tarifas de proveedores.",
      "d": "Generación de informes contables."
    },
    "answer": "b"
  },
  {
    "id": 79,
    "question": "¿Cuál es el objetivo de la fase de implantación?",
    "options": {
      "a": "Integrar el sistema en la empresa.",
      "b": "Realizar pruebas de integración.",
      "c": "Desarrollar el sistema informático.",
      "d": "Formar a los usuarios."
    },
    "answer": "a"
  },
  {
    "id": 80,
    "question": "¿Cuál es la función del módulo de CRM en Odoo 18?",
    "options": {
      "a": "Diseñar páginas web.",
      "b": "Gestionar la relación con los clientes.",
      "c": "Controlar el inventario.",
      "d": "Llevar la contabilidad."
    },
    "answer": "b"
  },
  {
    "id": 81,
    "question": "Si quiero ejecutar el programador de abastecimiento de forma manual en Odoo 18 se debe ir a la ruta:",
    "options": {
      "a": "Inventario / Operaciones / Abastecimiento: ejecutar el programador.",
      "b": "Técnico / Automatización / Abastecimiento: ejecutar el programador.",
      "c": "Solo es posible si estamos en el modo desarrollador.",
      "d": "Ajustes / Inventario / Abastecimiento: ejecutar el programador."
    },
    "answer": "b"
  },
  {
    "id": 82,
    "question": "¿Qué sucede si un elemento de menú en Odoo no está asignado a ningún grupo?",
    "options": {
      "a": "El elemento de menú está desactivado y no se puede utilizar.",
      "b": "El elemento de menú aparece para todos los grupos.",
      "c": "No se puede acceder al elemento de menú.",
      "d": "El elemento de menú se elimina automáticamente del sistema."
    },
    "answer": "b"
  },
  {
    "id": 83,
    "question": "¿Cómo se crea un tablero en Odoo?",
    "options": {
      "a": "Editando directamente un XML.",
      "b": "Podríamos hacerlo a mano sin necesidad de una aplicación externa.",
      "c": "Todas las otras opciones son correctas.",
      "d": "Instalando una aplicación de manejo de tableros."
    },
    "answer": "d"
  },
  {
    "id": 84,
    "question": "¿Cuál es la forma de acceder a cualquier dato en un sistema ERP desarrollado en un lenguaje orientado a objetos?",
    "options": {
      "a": "A través de funciones específicas.",
      "b": "A través de objetos.",
      "c": "A través de vistas de usuario.",
      "d": "A través de módulos especializados."
    },
    "answer": "b"
  },
  {
    "id": 85,
    "question": "El código XML <span t-if=\"record.x_garantia.value\"> en una vista Kanban significa:",
    "options": {
      "a": "Todas las otras opciones son falsas.",
      "b": "Que mostrará la columna Garantía de la lista si existe el valor en la base de datos.",
      "c": "Que mostrará el campo si existe el valor en la base de datos.",
      "d": "Solo muestra garantía si estamos en la vista form."
    },
    "answer": "c"
  },
  {
    "id": 86,
    "question": "¿Qué significan las categorías por defecto de Odoo All/Expenses y All/Saleable?",
    "options": {
      "a": "All/Expenses son los productos que compramos y All/Saleable son los productos de salida/venta.",
      "b": "All/Expenses son los productos para clientes normales.",
      "c": "All/Expenses son los productos de lujo.",
      "d": "Esas categorías no están definidas en Odoo."
    },
    "answer": "a"
  },
  {
    "id": 87,
    "question": "¿Cuál es el nombre técnico del modelo base modificado en Odoo para añadir los campos de los productos?",
    "options": {
      "a": "product.product",
      "b": "product.db",
      "c": "product.x_garantia",
      "d": "product.template"
    },
    "answer": "d"
  },
  {
    "id": 88,
    "question": "¿Cómo se nombran por defecto las tablas en Odoo?",
    "options": {
      "a": "Utilizando nombres aleatorios.",
      "b": "Con prefijos que indican el módulo al que pertenecen.",
      "c": "Sin seguir ninguna convención.",
      "d": "Según el nombre del desarrollador."
    },
    "answer": "b"
  },
  {
    "id": 89,
    "question": "¿Qué representan los objetos modelo en Odoo?",
    "options": {
      "a": "Las tablas de la base de datos.",
      "b": "Los archivos XML que definen la interfaz de usuario.",
      "c": "Los controladores de las vistas.",
      "d": "Los archivos Python que definen las clases de Odoo."
    },
    "answer": "a"
  },
  {
    "id": 90,
    "question": "¿Qué opción permite que un producto se venda en el sitio web de Odoo 18?",
    "options": {
      "a": "Tener un precio de venta.",
      "b": "Categoría/Tienda.",
      "c": "Está publicado.",
      "d": "Tener un proveedor."
    },
    "answer": "c"
  },
  {
    "id": 91,
    "question": "¿Cómo se puede gestionar el inventario de un producto en Odoo 18?",
    "options": {
      "a": "Tener bien configurada la tarifa de venta.",
      "b": "Asignando un producto a un único proveedor.",
      "c": "Definiendo rutas y reglas de reabastecimiento.",
      "d": "Hay que activar la opción en el TPV."
    },
    "answer": "c"
  },
  {
    "id": 92,
    "question": "¿Qué resultado dará al imprimir un informe si falta el ID externo en el sistema?",
    "options": {
      "a": "Un error pues falta el ID externo.",
      "b": "Un error pues falta el nombre del modelo.",
      "c": "Ninguna de las otras respuestas es correcta.",
      "d": "Un error pues falta el ID asignado al informe QWeb."
    },
    "answer": "a"
  },
  {
    "id": 93,
    "question": "¿En qué tipo de archivo se define el contenido de un informe en Odoo?",
    "options": {
      "a": ".docx",
      "b": ".xml",
      "c": ".pdf",
      "d": ".xlsx"
    },
    "answer": "b"
  },
  {
    "id": 94,
    "question": "El icono de dispositivo móvil en la barra superior de Odoo 18:",
    "options": {
      "a": "Indica que estamos viendo Odoo 18 desde un móvil.",
      "b": "Nos lleva a la aplicación móvil de Odoo 18.",
      "c": "Indica que están activos los mensajes SMS de móvil.",
      "d": "Muestra la vista que tendría la web en un móvil."
    },
    "answer": "d"
  },
  {
    "id": 95,
    "question": "¿Qué campo es obligatorio al crear un nuevo producto en Odoo 18?",
    "options": {
      "a": "Precio de venta.",
      "b": "Precio de coste.",
      "c": "Nombre del producto.",
      "d": "Categoría del producto."
    },
    "answer": "c"
  },
  {
    "id": 96,
    "question": "¿Cuál es el propósito de las acciones de ventana en Odoo?",
    "options": {
      "a": "Definir la estructura de la base de datos del ERP.",
      "b": "Modificar la configuración general del sistema.",
      "c": "Enlazar opciones de menú con vistas específicas del sistema.",
      "d": "Realizar operaciones de mantenimiento en la base de datos."
    },
    "answer": "c"
  },
  {
    "id": 97,
    "question": "¿Cuál es la finalidad de la fase de desarrollo?",
    "options": {
      "a": "Instalar el sistema.",
      "b": "Analizar la viabilidad del proyecto.",
      "c": "Crear el sistema informático en papel.",
      "d": "Implantar el sistema en la empresa."
    },
    "answer": "c"
  },
  {
    "id": 98,
    "question": "¿Cómo se puede seleccionar un cliente durante una orden en el Punto de Venta de Odoo 18?",
    "options": {
      "a": "Solo desde la pantalla de pago.",
      "b": "No es posible seleccionar clientes durante una orden.",
      "c": "Desde la interfaz principal del Punto de Venta o desde la pantalla de pago.",
      "d": "Únicamente al finalizar la transacción."
    },
    "answer": "c"
  },
  {
    "id": 99,
    "question": "¿Cómo se nombran por defecto los modelos creados por nosotros en Odoo 18?",
    "options": {
      "a": "Ninguna de las otras respuestas es correcta.",
      "b": "Empiezan por x_.",
      "c": "Siempre en minúsculas.",
      "d": "Siempre en mayúsculas."
    },
    "answer": "b"
  },
  {
    "id": 100,
    "question": "¿Qué nos indica el icono marcado en la imagen?",
    "options": {
      "a": "Estamos en ajustes de Odoo.",
      "b": "Hay un bug en el sistema Odoo.",
      "c": "El modo desarrollador está activado.",
      "d": "Hemos recibido un mensaje."
    },
    "answer": "c"
  },
  {
    "id": 101,
    "question": "¿Cuál es el ciclo de vida clásico de un proyecto según el texto?",
    "options": {
      "a": "Análisis, diseño, desarrollo, implantación, mantenimiento, pruebas.",
      "b": "Diseño, análisis, desarrollo, pruebas, mantenimiento, implantación.",
      "c": "Análisis, diseño, desarrollo, pruebas, implantación, mantenimiento.",
      "d": "Diseño, análisis, desarrollo, implantación, pruebas, mantenimiento."
    },
    "answer": "c"
  },
  {
    "id": 102,
    "question": "¿Qué nos indica la línea punteada amarilla y negra?",
    "options": {
      "a": "Ninguna de las respuestas es correcta",
      "b": "Está en modo mantenimiento",
      "c": "Estoy trabajando como superusuario",
      "d": "Estamos en ajustes de Odoo."
    },
    "answer": "c"
  },
  {
    "id": 103,
    "question": "¿Cuál es una diferencia entre la integración no incremental y la incremental?",
    "options": {
      "a": "La integración no incremental no realiza pruebas de integración, mientras que la incremental sí las realiza.",
      "b": "La integración no incremental combina módulos probados, mientras que la incremental prueba cada módulo por separado.",
      "c": "La integración no incremental se basa en pruebas de caja negra, mientras que la incremental en pruebas de caja blanca.",
      "d": "La integración no incremental prueba cada módulo por separado, mientras que la incremental combina módulos probados."
    },
    "answer": "d"
  },
  {
    "id": 104,
    "question": "¿Qué tipo de lenguaje utiliza Odoo para su ERP?",
    "options": {
      "a": "C++.",
      "b": "Python.",
      "c": "Java.",
      "d": "PHP."
    },
    "answer": "b"
  },
  {
    "id": 105,
    "question": "¿Qué significan las categorías por defecto de Odoo 18 All/Expenses y All/Saleable?",
    "options": {
      "a": "All/Expenses son los productos de lujo y All/Saleable son los productos de saldo",
      "b": "Esas categorías no están definidas en Odoo18",
      "c": "All/Expenses son los productos que compramos y All/Saleable son los productos que vendemos.",
      "d": "All/Expenses son los productos para clientes normales y All/Saleable son los productos para clientes VIP"
    },
    "answer": "c"
  },
  {
    "id": 106,
    "question": "¿Qué funcionalidad permite vender un mismo producto en diferentes variantes, como tamaño o color, en Odoo 18?",
    "options": {
      "a": "Categorías del producto",
      "b": "Tipo de productos",
      "c": "Atributos y Variantes",
      "d": "Etiquetas del producto"
    },
    "answer": "c"
  },
  {
    "id": 107,
    "question": "¿Qué operación se realiza al seleccionar la opción 'Respaldo de la base de datos'?",
    "options": {
      "a": "Eliminar la base de datos.",
      "b": "Hacer una copia de seguridad de la base de datos.",
      "c": "Restaurar la base de datos.",
      "d": "Crear una nueva base de datos."
    },
    "answer": "b"
  },
  {
    "id": 108,
    "question": "¿Cómo se llama a un programa diseñado para cubrir una función específica de un ERP?",
    "options": {
      "a": "Asistente.",
      "b": "Subprograma.",
      "c": "Componente.",
      "d": "Módulo."
    },
    "answer": "d"
  },
  {
    "id": 109,
    "question": "¿Con qué entorno podemos desarrollar nuestra página web coorporativa en Odoo 18?",
    "options": {
      "a": "html",
      "b": "php",
      "c": "python",
      "d": "WYSIWYG"
    },
    "answer": "d"
  },
  {
    "id": 110,
    "question": "El error al generar informes personalizados en Odoo ValueError: External ID not found in the system: coches.informe Se corrige ...",
    "options": {
      "a": "Creando la vista informe con formato QWeb",
      "b": "Localizando el ID en la vista del informe e introduciendo un nuevo identificador externo.",
      "c": "Ninguna de las otras opciones es correcta",
      "d": "Activando el modo desarrollador"
    },
    "answer": "b"
  },
  {
    "id": 111,
    "question": "¿Qué nos indica el icono verde en la imagen?",
    "options": {
      "a": "La página web está activa",
      "b": "El producto está publicado",
      "c": "Se ha ha registrado la asistencia mediante el check in",
      "d": "El modo desarrollador está activado."
    },
    "answer": "b"
  },
  {
    "id": 112,
    "question": "¿Qué tipo de vista se utiliza para mostrar una lista de registros en Odoo?",
    "options": {
      "a": "Vista tipo kanban",
      "b": "Vista tipo lista (list)",
      "c": "Vista de calendario",
      "d": "Vista de formulario"
    },
    "answer": "b"
  },
  {
    "id": 113,
    "question": "¿Qué es el SDD?",
    "options": {
      "a": "Documento de Diseño del Software.",
      "b": "Documento de análisis detallado.",
      "c": "Documento de especificación técnica.",
      "d": "Documento de especificación de requisitos."
    },
    "answer": "a"
  },
  {
    "id": 114,
    "question": "¿Qué son los informes en Odoo?",
    "options": {
      "a": "Resúmenes de actividad en la aplicación.",
      "b": "Vistas incrustadas en tableros.",
      "c": "Campos adicionales en modelos de datos.",
      "d": "Formatos para mostrar información no editable."
    },
    "answer": "d"
  },
  {
    "id": 115,
    "question": "¿Cómo se indica que una vista es de tipo lista en Odoo 18?",
    "options": {
      "a": "Con la etiqueta <list>.",
      "b": "Con la etiqueta <tree>.",
      "c": "Con la etiqueta <view>.",
      "d": "Con la etiqueta <form>."
    },
    "answer": "a"
  },
  {
    "id": 116,
    "question": "Trabajando con Odoo 18. ¿En qué parte de la realización de un presupuesto se selecciona el almacén desde que se venderá el producto?",
    "options": {
      "a": "Equipo de ventas",
      "b": "Otra información",
      "c": "Producto opcional",
      "d": "Líneas de pedido"
    },
    "answer": "b"
  },
  {
    "id": 117,
    "question": "El modelo que debo relacionar en Odoo 18 para que me muestre el listado de clientes en una vista de formulario es ...",
    "options": {
      "a": "clientes.py",
      "b": "Todas las otras opciones son correctas",
      "c": "res.partner",
      "d": "partner.py"
    },
    "answer": "c"
  },
  {
    "id": 118,
    "question": "¿Cuál es el primer paso para crear un nuevo producto en Odoo 18?",
    "options": {
      "a": "Activar el modo desarrollador",
      "b": "Ir al módulo Facturación",
      "c": "Ir a cualquiera de los módulos: Ventas, Compras o Inventario",
      "d": "Ir al módulo Sitio Web"
    },
    "answer": "c"
  },
  {
    "id": 119,
    "question": "El icono marcado en rojo de la siguiente imagen en Odoo 18...",
    "options": {
      "a": "Nos lleva a la aplicación móvil de Odoo 18",
      "b": "Indica que estamos viendo Odoo 18 desde un móvil",
      "c": "Indica que están activos los mensajes SMS de móvil en Odoo 18",
      "d": "Muestra la vista que tendría la web en un móvil"
    },
    "answer": "d"
  },
  {
    "id": 120,
    "question": "¿Qué funcionalidad permite Odoo 18 para automatizar el reabastecimiento de productos?",
    "options": {
      "a": "Gestión manual de pedidos",
      "b": "Reglas de reabastecimiento",
      "c": "Análisis financiero",
      "d": "Análisis de ventas"
    },
    "answer": "b"
  },
  {
    "id": 121,
    "question": "¿Qué se utiliza para modificar informes en Odoo?",
    "options": {
      "a": "XML puro.",
      "b": "Herramientas de terceros.",
      "c": "Formularios visuales.",
      "d": "Lenguaje de programación Python."
    },
    "answer": "a"
  },
  {
    "id": 122,
    "question": "¿Cómo se pueden asignar permisos a un grupo en Odoo?",
    "options": {
      "a": "Editando la configuración del usuario.",
      "b": "No es posible asignar permisos a un grupo en Odoo.",
      "c": "Editando el código fuente del grupo.",
      "d": "Editando la configuración del grupo y seleccionando los permisos."
    },
    "answer": "d"
  },
  {
    "id": 123,
    "question": "¿Qué característica principal ofrece el módulo de Punto de Venta de Odoo 18?",
    "options": {
      "a": "Gestión de inventario manual",
      "b": "Generación de informes financieros avanzados",
      "c": "Gestión de recursos humanos",
      "d": "Integración con tiendas y restaurantes, funcionando en cualquier dispositivo con navegador web."
    },
    "answer": "d"
  },
  {
    "id": 124,
    "question": "¿Con qué entorno podemos desarrollar nuestra página web corporativa en Odoo 18?",
    "options": {
      "a": "python",
      "b": "php",
      "c": "html",
      "d": "WYSIWYG"
    },
    "answer": "d"
  },
  {
    "id": 125,
    "question": "¿Qué resultado dará al imprimir el informe que muestra la gráfica?",
    "options": {
      "a": "Un error pues falta el ID asignado al informe QWeb",
      "b": "Un error pues falta el ID externo",
      "c": "Un error pues falta el nombre del modelo",
      "d": "Ninguna de las otras respuestas es correcta"
    },
    "answer": "b"
  },
  {
    "id": 126,
    "question": "¿Qué tipo de operaciones se pueden gestionar desde el módulo de Inventario en Odoo 18?",
    "options": {
      "a": "Solo salidas de productos",
      "b": "Entradas, salidas y transferencias internas de productos",
      "c": "Operaciones financieras",
      "d": "Solo entradas de productos"
    },
    "answer": "b"
  },
  {
    "id": 127,
    "question": "Como se nombran por defecto los modelos creados por nosotros en Odoo 18",
    "options": {
      "a": "Siempre en minúsculas",
      "b": "Ninguna de las otras respuestas es correcta",
      "c": "Siempre en mayúsculas",
      "d": "Empiezan por x_"
    },
    "answer": "d"
  },
  {
    "id": 128,
    "question": "¿Qué resultado dará al imprimir el informe si falta el ID externo?",
    "options": {
      "a": "Un error pues falta el ID asignado al informe QWeb",
      "b": "Ninguna de las otras respuestas es correcta",
      "c": "Un error pues falta el ID externo",
      "d": "Un error pues falta el nombre del modelo"
    },
    "answer": "c"
  },
  {
    "id": 129,
    "question": "¿Cómo se registran los movimientos de inventario en el Punto de Venta de Odoo 18?",
    "options": {
      "a": "El usuario debe restar de forma manual el movimiento de existencias.",
      "b": "Automáticamente en la existencias.",
      "c": "Se sincronizan semanalmente siempre y cuando se tenga conexión a internet.",
      "d": "Las ventas realizadas en el punto de venta no se registran en el inventario."
    },
    "answer": "b"
  },
  {
    "id": 130,
    "question": "El modelo que debo relacionar en Odoo 18 para que me muestre el listado de proveedores de pago es ...",
    "options": {
      "a": "Ninguna de las otras respuestas es correcta",
      "b": "provider.payment.py",
      "c": "payment.provider",
      "d": "pagos.provider"
    },
    "answer": "c"
  },
  {
    "id": 131,
    "question": "El icono marcado en rojo de la siguiente imagen en Odoo 18",
    "options": {
      "a": "Muestra la vista que tendría la web en un móvil",
      "b": "Indica que estamos viendo Odoo 18 desde un móvil",
      "c": "Indica que están activos los mensajes SMS de móvil en Odoo 18",
      "d": "Nos lleva a la aplicación móvil de Odoo 18"
    },
    "answer": "a"
  },
  {
    "id": 132,
    "question": "¿Qué entorno podemos desarrollar nuestra página web corporativa en Odoo 18?",
    "options": {
      "a": "WYSIWYG",
      "b": "Html",
      "c": "Php",
      "d": "python"
    },
    "answer": "a"
  },
  {
    "id": 133,
    "question": "¿Qué indica el hecho de que un elemento de menú en Odoo esté asignado a un grupo específico?",
    "options": {
      "a": "Que solo los usuarios de ese grupo pueden acceder al elemento de menú.",
      "b": "Que el elemento de menú es visible para todos los usuarios del sistema.",
      "c": "Que el elemento de menú está desactivado y no se puede acceder a él.",
      "d": "Que el elemento de menú solo está disponible para el administrador del sistema."
    },
    "answer": "a"
  },
  {
    "id": 134,
    "question": "¿Cuál es la utilidad de duplicar una base de datos en Odoo?",
    "options": {
      "a": "Para cambiar la contraseña maestra.",
      "b": "Para crear una base de datos completamente nueva.",
      "c": "Para eliminar datos innecesarios.",
      "d": "Para realizar pruebas sin afectar la base de datos original."
    },
    "answer": "d"
  },
  {
    "id": 135,
    "question": "¿Qué subfases incluye la fase de implementación?",
    "options": {
      "a": "Planificación, diseño, desarrollo, pruebas, instalación.",
      "b": "Plan de implantación, implantación, formación, conversión y migración de datos, test de aceptación.",
      "c": "Adquisición del hardware, desarrollo de software, plan de pruebas, documentación.",
      "d": "Estudio de viabilidad, análisis detallado, diseño físico del sistema, revisión de previsiones."
    },
    "answer": "c"
  },
  {
    "id": 136,
    "question": "Si quiero ejecutar el programador de abastecimiento de forma manual en Odoo 18 se debe ir a la ruta",
    "options": {
      "a": "Inventario/Operaciones/Abastecimiento: ejecutar el programador",
      "b": "Solo es posible si estamos en el modo desarrollador",
      "c": "Técnico/Automatización/Abastecimiento: ejecutar el programador",
      "d": "Ajustes/Inventario/Abastecimiento: ejecutar el programador"
    },
    "answer": "a"
  }
];
