/**
 * PharmaTech — Datos de ejemplo
 */
const PRODUCTS = [
  { id:1, name:'Amoxil 500mg',           generic:'Amoxicilina',    category:'MEDICAMENTO_MARCA',    form:'Cápsula',  price:68.00, stock:200, lot:'L-20240310', barcode:'7501234567890', expiry:'12/2025', status:'active'    },
  { id:2, name:'Ibuprofeno MK 400mg',    generic:'Ibuprofeno',     category:'MEDICAMENTO_GENERICO', form:'Tableta',  price:22.50, stock:8,   lot:'L-20240115', barcode:'7509876543210', expiry:'03/2025', status:'low-stock' },
  { id:3, name:'Omeprazol 20mg',         generic:'Omeprazol',      category:'MEDICAMENTO_GENERICO', form:'Cápsula',  price:32.00, stock:180, lot:'L-20240220', barcode:'7501111222333', expiry:'08/2025', status:'active'    },
  { id:4, name:'Paracetamol 500mg',      generic:'Paracetamol',    category:'MEDICAMENTO_GENERICO', form:'Tableta',  price:10.00, stock:320, lot:'L-20240301', barcode:'7502222333444', expiry:'04/2025', status:'expiring'  },
  { id:5, name:'Jeringa Desechable 5ml', generic:'Jeringa',        category:'INSUMO_MEDICO',        form:'Insumo',   price:1.50,  stock:45,  lot:'L-20240401', barcode:'7504444555666', expiry:'04/2026', status:'low-stock' },
  { id:6, name:'Loratadina 10mg',        generic:'Loratadina',     category:'MEDICAMENTO_GENERICO', form:'Tableta',  price:18.00, stock:90,  lot:'L-20240405', barcode:'7503333444555', expiry:'10/2025', status:'active'    },
  { id:7, name:'Metformina 850mg',       generic:'Metformina',     category:'MEDICAMENTO_GENERICO', form:'Tableta',  price:25.00, stock:150, lot:'L-20240406', barcode:'7505555666777', expiry:'11/2025', status:'active'    },
  { id:8, name:'Atorvastatina 20mg',     generic:'Atorvastatina',  category:'MEDICAMENTO_MARCA',    form:'Tableta',  price:45.00, stock:60,  lot:'L-20240407', barcode:'7506666777888', expiry:'09/2025', status:'active'    },
];

const RECENT_SALES = [
  { invoice:'A-00000047', date:'22/03 14:32', client:'María López',      nit:'1234567-8', cashier:'J. Pérez', method:'EFECTIVO',      total:285.00, status:'COMPLETADA' },
  { invoice:'A-00000046', date:'22/03 13:55', client:'Consumidor Final', nit:'CF',        cashier:'J. Pérez', method:'EFECTIVO',      total:68.00,  status:'COMPLETADA' },
  { invoice:'A-00000045', date:'22/03 13:10', client:'Pedro García',     nit:'9988776-5', cashier:'J. Pérez', method:'TARJETA',       total:450.00, status:'COMPLETADA' },
  { invoice:'A-00000044', date:'22/03 11:20', client:'Ana Martínez',     nit:'9876543-2', cashier:'J. Pérez', method:'TARJETA',       total:120.00, status:'ANULADA'    },
  { invoice:'A-00000043', date:'22/03 10:05', client:'Consumidor Final', nit:'CF',        cashier:'J. Pérez', method:'EFECTIVO',      total:32.00,  status:'COMPLETADA' },
];

const LOTS = [
  { product:'Amoxil 500mg',        lot:'L-20240310', supplier:'Dist. Médica GT', entry:'10/03/2024', expiry:'10/12/2025', initial:200, current:200, status:'ACTIVO'    },
  { product:'Ibuprofeno MK 400mg', lot:'L-20240115', supplier:'Dist. Médica GT', entry:'15/01/2024', expiry:'15/03/2025', initial:300, current:8,   status:'VENCIDO'   },
  { product:'Omeprazol 20mg',      lot:'L-20240220', supplier:'Dist. Médica GT', entry:'20/02/2024', expiry:'02/04/2025', initial:200, current:180, status:'POR_VENCER'},
  { product:'Paracetamol 500mg',   lot:'L-20240301', supplier:'FarmaGT S.A.',   entry:'01/03/2024', expiry:'19/04/2025', initial:500, current:320, status:'POR_VENCER'},
  { product:'Jeringa 5ml BD',      lot:'L-20240401', supplier:'BD Medical GT',  entry:'01/04/2024', expiry:'01/04/2026', initial:500, current:45,  status:'ACTIVO'    },
  { product:'Loratadina 10mg',     lot:'L-20240405', supplier:'FarmaGT S.A.',   entry:'05/04/2024', expiry:'10/10/2025', initial:100, current:90,  status:'ACTIVO'    },
];

const SALES_WEEK = [
  {label:'Lun', value:3200}, {label:'Mar', value:4100}, {label:'Mié', value:2800},
  {label:'Jue', value:5200}, {label:'Vie', value:6400}, {label:'Sáb', value:7800},
  {label:'Hoy', value:4280},
];

const SALES_HOURLY = [
  {label:'8h', value:180}, {label:'9h', value:420}, {label:'10h', value:680},
  {label:'11h', value:520}, {label:'12h', value:890}, {label:'13h', value:760},
  {label:'14h', value:540}, {label:'15h', value:290},
];

const REPORT_DATA = {
  turno: { ventas:'Q 4,280',     sub:'47 transacciones',     devoluciones:'Q 120',    neto:'Q 4,160',    ticket:'Q 91'    },
  dia:   { ventas:'Q 4,280',     sub:'47 transacciones',     devoluciones:'Q 120',    neto:'Q 4,160',    ticket:'Q 91'    },
  mes:   { ventas:'Q 89,340',    sub:'980 transacciones',    devoluciones:'Q 1,200',  neto:'Q 88,140',   ticket:'Q 91'    },
  año:   { ventas:'Q 1,240,000', sub:'13,600 transacciones', devoluciones:'Q 18,000', neto:'Q 1,222,000',ticket:'Q 91'    },
};
