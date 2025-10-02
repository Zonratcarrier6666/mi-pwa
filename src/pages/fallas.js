const fallas = [
  {
    nombre: "Sobrecalentamiento",
    imagen: "public/img/fallas/Sobrecalentamiento.jpeg",
    causas: ["Ventilador dañado", "No hay anticongelante", "Bomba de agua fallando"],
    piezas: ["Ventilador nuevo", "Anticongelante", "Bomba de agua"],
    herramientas: ["Llave inglesa", "Destornillador", "Guantes"],
    pasos: [
      "Revisar el nivel de anticongelante.",
      "Comprobar el funcionamiento del ventilador.",
      "Revisar la bomba de agua y reemplazar si es necesario."
    ],
    advertencias: ["No abrir el radiador con el motor caliente.", "Usar guantes para manipular piezas calientes."],
    precauciones: ["Desconectar la batería antes de trabajar.", "Evitar derrames de anticongelante."],
    recomendaciones: ["Mantener el sistema de enfriamiento limpio.", "Revisar regularmente niveles de anticongelante."]
  },
  {
    nombre: "Freno chirriante",
    imagen: "public/img/fallas/FrenosChirriantes.jpeg",
    causas: ["Pastillas desgastadas", "Disco rayado"],
    piezas: ["Pastillas de freno", "Disco de freno"],
    herramientas: ["Gato hidráulico", "Llave de cruz"],
    pasos: [
      "Levantar el vehículo con el gato hidráulico.",
      "Retirar la rueda y verificar pastillas y disco.",
      "Reemplazar componentes desgastados según sea necesario."
    ],
    advertencias: ["Asegúrese de que el coche esté estable antes de trabajar."],
    precauciones: ["Usar guantes y gafas de seguridad.", "No manipular frenos con líquido derramado."],
    recomendaciones: ["Revisar pastillas y discos cada 10,000 km.", "No ignorar chirridos para evitar daños mayores."]
  },
  {
    nombre: "Batería descargada",
    imagen: "public/img/fallas/Bateriadescargada.jpeg",
    causas: ["Batería vieja", "Luces encendidas", "Alternador defectuoso"],
    piezas: ["Batería nueva"],
    herramientas: ["Multímetro", "Guantes", "Llave inglesa"],
    pasos: [
      "Medir voltaje de la batería.",
      "Verificar alternador y cables.",
      "Reemplazar la batería si es necesario."
    ],
    advertencias: ["Evitar cortocircuitos.", "No mezclar terminales invertidas."],
    precauciones: ["Usar guantes.", "Evitar contacto con ácidos."],
    recomendaciones: ["Mantener batería limpia y revisada periódicamente."]
  },
  {
    nombre: "Aceite bajo",
    imagen: "public/img/fallas/AceiteBajo.jpeg",
    causas: ["Fugas", "Consumo elevado"],
    piezas: ["Aceite recomendado por fabricante"],
    herramientas: ["Embudo", "Trapo", "Varilla medidora"],
    pasos: ["Revisar nivel con varilla.", "Agregar aceite si es necesario."],
    advertencias: ["No exceder el nivel máximo."],
    precauciones: ["Evitar contacto con superficies calientes."],
    recomendaciones: ["Revisar aceite cada 1000 km."]
  },
  {
    nombre: "Luz check engine",
    imagen: "public/img/fallas/CheckEngine.jpeg",
    causas: ["Sensor defectuoso", "Problemas de combustible", "Catalizador dañado"],
    piezas: ["Sensor O2", "Catalizador"],
    herramientas: ["Scanner OBD-II", "Llave inglesa"],
    pasos: ["Conectar scanner.", "Identificar código.", "Reparar o reemplazar piezas."],
    advertencias: ["No ignorar la luz."],
    precauciones: ["Seguir manual del fabricante."],
    recomendaciones: ["Hacer revisión mecánica regular."]
  },
  {
    nombre: "Suspensión dura",
    imagen: "public/img/fallas/SuspencionDura.jpeg",
    causas: ["Amortiguadores desgastados", "Resortes rotos"],
    piezas: ["Amortiguadores", "Resortes"],
    herramientas: ["Gato hidráulico", "Llaves"],
    pasos: ["Levantar vehículo.", "Revisar suspensión.", "Reemplazar componentes."],
    advertencias: ["Asegurar vehículo antes de trabajar."],
    precauciones: ["Usar guantes y gafas de seguridad."],
    recomendaciones: ["Revisar suspensión cada 20,000 km."]
  },
  {
    nombre: "Fugas de refrigerante",
    imagen: "public/img/fallas/Fuga.jpeg",
    causas: ["Mangueras viejas", "Radiador agrietado"],
    piezas: ["Mangueras", "Radiador"],
    herramientas: ["Llave inglesa", "Destornillador"],
    pasos: ["Localizar fuga.", "Reemplazar mangueras o radiador."],
    advertencias: ["Motor frío antes de revisar."],
    precauciones: ["Usar guantes."],
    recomendaciones: ["Revisar sistema de refrigeración cada 6 meses."]
  },
  {
    nombre: "Neumáticos desgastados",
    imagen: "public/img/fallas/LlantasDesgaste.jpeg",
    causas: ["Uso prolongado", "Inflado incorrecto"],
    piezas: ["Neumáticos nuevos"],
    herramientas: ["Gato", "Llave de cruz", "Manómetro"],
    pasos: ["Revisar desgaste.", "Cambiar neumáticos según necesidad."],
    advertencias: ["No conducir con neumáticos muy desgastados."],
    precauciones: ["Verificar presión regularmente."],
    recomendaciones: ["Rotar neumáticos cada 10,000 km."]
  },
  {
    nombre: "Fugas de aceite",
    imagen: "public/img/fallas/FugaAceite.jpg",
    causas: ["Juntas dañadas", "Sellos viejos"],
    piezas: ["Juntas", "Sellos"],
    herramientas: ["Llave inglesa", "Trapo"],
    pasos: ["Identificar fuga.", "Reemplazar juntas o sellos."],
    advertencias: ["Evitar contacto con aceite caliente."],
    precauciones: ["Usar guantes."],
    recomendaciones: ["Revisar sellos cada 15,000 km."]
  },
  {
    nombre: "Dirección dura",
    imagen: "public/img/fallas/direccionDura.jpeg",
    causas: ["Bomba de dirección defectuosa", "Fugas en el sistema"],
    piezas: ["Bomba de dirección", "Líquido de dirección"],
    herramientas: ["Llave inglesa", "Destornillador"],
    pasos: ["Verificar nivel de líquido.", "Reparar o reemplazar componentes."],
    advertencias: ["No manipular sistema con motor encendido."],
    precauciones: ["Usar guantes."],
    recomendaciones: ["Revisar dirección cada 20,000 km."]
  }
];
export default fallas;