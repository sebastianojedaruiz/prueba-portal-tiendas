// Fuente: datos/tiendas.xlsx › hoja tiendas_corregido
// Generado manualmente a partir de la exportación con Power Query.
// Solo se incluyen tiendas con estado "Activa".
// T009 (Barranquilla, Cerrada) y T012 (Pereira, Cerrada) se excluyen del portal.
// T007 no tiene coordenadas en la fuente; se usan coordenadas aproximadas
//   del barrio Laureles (Medellín) marcadas con coordsAprox: true.
// T011 no existe en el dataset — ID saltado, se trata como registro faltante.

const TIENDAS = [
  {
    id: "T001",
    nombre: "Belleza Aurora Chipichape",
    ciudad: "Cali",
    pais: "Colombia",
    direccion: "Av. 6 Norte # 38-45, Local 12",
    lat: 3.4761,
    lng: -76.5272,
    telefono: "602 555 0101",
    horario: "Lun a Sáb 9:00 – 19:00",
    observaciones: "Parqueadero cubierto",
    coordsAprox: false
  },
  {
    id: "T002",
    nombre: "Salón y Tienda Mechas",
    ciudad: "Cali",
    pais: "Colombia",
    direccion: "Cra. 5 # 12-30, Centro",
    lat: 3.4516,
    lng: -76.532,
    telefono: "602 555 0102",
    horario: "Lun a Vie 8:30 – 18:00, Sáb 9:00 – 14:00",
    observaciones: null,
    coordsAprox: false
  },
  {
    id: "T003",
    nombre: "Cosméticos Pance",
    ciudad: "Cali",
    pais: "Colombia",
    direccion: "Calle 18 # 118-250, Local 3",
    lat: 3.3412,
    lng: -76.5368,
    telefono: "310 555 0103",
    horario: "Todos los días 10:00 – 20:00",
    observaciones: "Frente a la universidad",
    coordsAprox: false
  },
  {
    id: "T004",
    nombre: "Distribuidora Rizos Chapinero",
    ciudad: "Bogotá",
    pais: "Colombia",
    direccion: "Cra. 13 # 59-24",
    lat: 4.6486,
    lng: -74.0628,
    telefono: "601 555 0104",
    horario: "Lun a Sáb 9:00 – 19:30",
    observaciones: null,
    coordsAprox: false
  },
  {
    id: "T005",
    nombre: "Belleza Usaquén",
    ciudad: "Bogotá",
    pais: "Colombia",
    direccion: "Calle 119 # 6-18, Local 2",
    lat: 4.695,
    lng: -74.031,
    telefono: "601 555 0105",
    horario: "Lun a Dom 10:00 – 19:00",
    observaciones: "Zona de parqueo en la calle",
    coordsAprox: false
  },
  {
    id: "T006",
    nombre: "Tienda Capilar El Poblado",
    ciudad: "Medellín",
    pais: "Colombia",
    direccion: "Cra. 43A # 9 Sur-35, Local 108",
    lat: 6.2088,
    lng: -75.568,
    telefono: "604 555 0106",
    horario: "Lun a Sáb 10:00 – 20:00",
    observaciones: null,
    coordsAprox: false
  },
  {
    id: "T007",
    nombre: "Rizos y Color Laureles",
    ciudad: "Medellín",
    pais: "Colombia",
    direccion: "Circular 73 # 39-12",
    lat: 6.2487,
    lng: -75.5939,
    telefono: "604 555 0107",
    horario: "Lun a Sáb 9:00 – 18:30",
    observaciones: "Segundo piso",
    coordsAprox: true
  },
  {
    id: "T008",
    nombre: "Cosméticos del Norte",
    ciudad: "Barranquilla",
    pais: "Colombia",
    direccion: "Cra. 53 # 82-110, Local 5",
    lat: 11.004,
    lng: -74.813,
    telefono: "605 555 0108",
    horario: "Lun a Sáb 9:00 – 19:00",
    observaciones: null,
    coordsAprox: false
  },
  {
    id: "T010",
    nombre: "Tienda Cabecera",
    ciudad: "Bucaramanga",
    pais: "Colombia",
    direccion: "Cra. 35 # 48-72, Local 4",
    lat: 7.118,
    lng: -73.11,
    telefono: "607 555 0110",
    horario: "Lun a Sáb 9:00 – 19:00",
    observaciones: "Parqueadero gratis",
    coordsAprox: false
  }
];
