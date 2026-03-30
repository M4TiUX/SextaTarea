const rango = document.getElementById('inputPlazoAnnio');
const valor = document.getElementById('valor');

rango.addEventListener("input", () => {
  valor.textContent = rango.value;
});

function calculoPagoMensual() {

  var salarioNetoMensual = parseInt(document.getElementById("inputSalarioNetoMensual").value);
  var valorVivienda = parseInt(document.getElementById("inputValorVivienda").value);
  var montoSolicitado = parseInt(document.getElementById("inputMontoSolicitado").value);
  var plazoAnnios = parseInt(document.getElementById("inputPlazoAnnio").value);
  var tasaInteres = parseInt(document.getElementById("inputTasaInteres").value);

  if (isNaN(salarioNetoMensual) || isNaN(valorVivienda) || isNaN(montoSolicitado)
    || isNaN(plazoAnnios) || isNaN(tasaInteres)) {
    alert("Ingrese un número válido no una letra");
  } else {
    var pagoMensualArriba = 0;
    var pagoMensualAbajo = 0;
    var pagoMensual = 0;
    //var plazoMeses = plazoAnnios * 12;
    var tasaMensual = calcularTasaMensual();

    pagoMensualArriba = montoSolicitado * (tasaMensual) * (1 + tasaMensual) ** calcularPlazoMeses();
    pagoMensualAbajo = (1 + tasaMensual) ** calcularPlazoMeses() - 1;
    pagoMensual = pagoMensualArriba / pagoMensualAbajo;
  }

  crearTablaHtml(salarioNetoMensual, valorVivienda, montoSolicitado, plazoAnnios, tasaInteres, pagoMensual);

  return pagoMensual;
}

function calcularTasaMensual() {
  let tasaInteres = parseFloat(document.getElementById("inputTasaInteres").value);
  let tasaMensual = 0;

  if (!isNaN(tasaInteres)) {
    tasaMensual = (tasaInteres / 100) / 12;
  }

  return tasaMensual;
}

function calcularPlazoMeses() {
  let meses = 0;
  let annios = parseFloat(document.getElementById("inputPlazoAnnio").value);

  if (!isNaN(annios)) {
    meses = annios * 12;
  }
  else {
    alert("Ingrese un número válido no una letra");
  }

  return meses;
}

function crearTablaHtml(salarioNetoMensual, valorVivienda, montoSolicitado, plazoAnnios, tasaInteres, pagoMensual) {

  var verificarExistencia = document.getElementById("bodyTabla");

  if (verificarExistencia === null) {
    var porcientoFinanciar = valorVivienda / montoSolicitado;
    var ingresoNetoRequerido = pagoMensual / 0.40;
    var correo = document.getElementById("inputCorreoElectronico").value;
    var nombre = document.getElementById("inputNombre").value;
    var fechaNacimiento = document.getElementById("inputFecha").value;

    let contenedorTabla = document.getElementById("contenedorTabla");
    let tabla = document.createElement("table");

    tabla.className = `table table-bordered table-sm`;
    tabla.id = `tabla`;
    tabla.innerHTML = `
    <thead class="table-primary text-center">
                <tr>
                  <th id="títuloTabla" colspan="2">Crédito Happy Eart</th>
                </tr>
              </thead>
              <tbody id="bodyTabla">
                <tr class="" id="filaCorreo">
                  <td>Correo Electrónico</td>
                  <td class="text-center">${correo}<a href=""></a></td>
                </tr>
                <tr class="" id="">
                  <td>Nombre</td>
                  <td class="text-center">${nombre}</td>
                </tr>
                <tr>
                  <td>Fecha de Nacimiento</td>
                  <td class="text-center">${fechaNacimiento}</td>
                </tr>
                <tr>
                  <td>Salario Neto Mensual</td>
                  <td class="text-center">${salarioNetoMensual.toFixed(2)}</td>
                </tr>
                <tr>
                  <td>Valor de la Vivienda</td>
                  <td class="text-center">${valorVivienda.toFixed(2)}</td>
                </tr>
                <tr>
                  <td>Monto a solicitar</td>
                  <td class="text-center">${montoSolicitado.toFixed(2)}</td>
                </tr>
                <tr>
                  <td>Plazo en años</td>
                  <td class="text-center">${plazoAnnios}</td>
                </tr>
                <tr>
                  <td>Tasa de Interés</td>
                  <td class="text-center">${tasaInteres}%</td>
                </tr>
                <tr>
                  <td>Cuota</td>
                  <td class="text-center">${pagoMensual.toFixed(2)}</td>
                </tr>
                <tr>
                  <td>Ingreso Neto Requerido</td>
                  <td class="text-center">${ingresoNetoRequerido.toFixed(2)}</td>
                </tr>
                <tr>
                  <td>% a Financiar</td>
                  <td class="text-center">${porcientoFinanciar}%</td>
                </tr>
              </tbody>
            </table>
    `
    contenedorTabla.appendChild(tabla);
    //Llamar a los métodos de crear los tr
    crearTrSalario(salarioNetoMensual, pagoMensual);
    crearTrEdad(fechaNacimiento);

  }
}

function crearTrSalario(salarioNetoMensual, pagoMensual) {
  var bodyTabla = document.getElementById("bodyTabla");
  var trSalario = document.createElement("tr");
  if (salarioNetoMensual >= pagoMensual / 0.40) {
    trSalario.innerHTML = `
            <td class="text-center"><p>Monto de salario suficiente para el crédito</p></td>
            `
    bodyTabla.appendChild(trSalario);
  } else {
    trSalario.innerHTML = `
            <td class="text-center"><p>Monto de salario insuficiente</p></td>
            `
    bodyTabla.appendChild(trSalario);
  }

  return trSalario
}

function crearTrEdad(fechaNacimiento) {
  var bodyTabla = document.getElementById("bodyTabla");
  var trEdad = document.createElement("tr");
  var edad = calcularEdad(fechaNacimiento);
  if (edad > 22 && edad < 55) {
    trEdad.innerHTML = `
            <td class="text-center"><p>Cliente con edad suficiente para crédito</p></td>
            `
    bodyTabla.appendChild(trEdad);
  } else {
    trEdad.innerHTML = `
            <td class="text-center"><p>Cliente no califica para crédito por edad</p></td>
            `
    bodyTabla.appendChild(trEdad);
  }
  return trEdad
}

function calcularEdad(fechaNacimiento) {
  let fechaHoy = new Date();
  let nacimiento = new Date(fechaNacimiento);

  let edad = fechaHoy.getFullYear() - nacimiento.getFullYear();

  let mes = fechaHoy.getMonth() - nacimiento.getMonth();

  if (mes < 0 || (mes === 0 && fechaHoy.getDate() < nacimiento.getDate())) {
    mes--;
  }

  return edad;
}

function crearInputPagoMensualHtml() {
  let buscarImputs = document.getElementById("inputsCreados");
  let crearElementoPagoMensual = document.createElement("div");
  let crearElementoSalarioMinimo = document.createElement("div");

  crearElementoPagoMensual.className = 'col-6';
  crearElementoPagoMensual.innerHTML = `
    <label for="inputPagoMensual" class="form-label">Pago Mensual</label>
    <input class="form-control mb-3" type="text" id="inputPagoMensual"
    value="${calculoPagoMensual().toFixed(2)}">
    `;

  crearElementoSalarioMinimo.className = 'col-6';
  crearElementoSalarioMinimo.innerHTML = `
    <label for="inputSalarioMinimo" class="form-label">Monto Salario Mínimo</label>
    <input class="form-control mb-3" type="text" id="inputSalarioMinimo"
    value="${(calculoPagoMensual() / 0.40).toFixed(2)}">
    `;

  buscarImputs.appendChild(crearElementoPagoMensual);
  buscarImputs.appendChild(crearElementoSalarioMinimo);
  crearBotonMostrarProyeccion();
}

//Tabla de Proyección de Pagos
function crearBotonMostrarProyeccion() {
  var inputCreados = document.getElementById("inputsCreados");
  var boton = document.createElement("div");
  boton.className = "col-12";
  boton.innerHTML = `
  <input class="" type="button" value="Mostrar Proyección" onclick="crearTablaMostrarProyeccion()">
  `;
  inputCreados.appendChild(boton);
}

function calcularInteres(tasaMensual, mes, pagoMensual, montoSolicitado) {
  var vInteres = 0;
  var amortización = montoSolicitado;

  for (let i = 0; i <= mes; i++) {
    vInteres = (amortización * (tasaMensual / 100));
    amortización = amortización - (pagoMensual - vInteres);
  }

  return vInteres;
}

function calcularAmortizacion() {
  //Pago Mensual - interes
  let amortización = 0;
  var montoSolicitado = parseInt(document.getElementById("inputMontoSolicitado").value);

  let pagoMensual = calculoPagoMensual();
  let interes = calcularInteres(calcularTasaMensual(), calcularPlazoMeses(), pagoMensual, montoSolicitado);

  amortización = pagoMensual - interes;

  return amortización;
}

function calcularSaldo() {
  //saldo mes anterior - amortización
  let montoSolicitado = parseInt(document.getElementById("inputMontoSolicitado").value);
  let amortización = calcularAmortizacion();
  let saldo = 0;

  saldo = montoSolicitado - amortización;

  return saldo;
}

function crearTablaMostrarProyeccion() {
  var verificarExistencia = document.getElementById("bodyTabla2");

  if (verificarExistencia === null) {
    let contenedorTabla = document.getElementById("contenedorTabla2");
    let tabla = document.createElement("table");

    tabla.className = "table table-bordered table-sm";
    tabla.id = "tabla2";
    tabla.innerHTML = `
    <thead class="table-success text-center">
      <tr>
        <th id="encabezado1" colspan="5">Crédito Happy Eart</th>
      </tr>
      <tr>
        <th id="encabezado2" colspan="5">Proyección de Crédito</th>
      </tr>
    </thead>
    <tbody id="bodyTabla2">
      <tr>
        <td class="table-info text-center">Mes</td>
        <td class="table-info text-center">Pago Mensual</td>
        <td class="table-info text-center">Intereses</td>
        <td class="table-info text-center">Amortización</td>
        <td class="table-info text-center">Saldo</td>
      </tr>
    </tbody>
  `;
    contenedorTabla.appendChild(tabla);

    //Hacer los cálculos
    let bodyTabla = document.getElementById("bodyTabla2");
    let meses = calcularPlazoMeses();
    let pagoMensual = calculoPagoMensual();
    let tasaMensual = calcularTasaMensual();
    let montoSolicitado = parseInt(document.getElementById("inputMontoSolicitado").value);

    for (let i = 1; i <= meses; i++) {
      let tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="text-center">${i}</td>
        <td class="text-center">${(pagoMensual).toFixed(2)}</td>
        <td class="text-center">${(calcularInteres(tasaMensual, meses, pagoMensual, montoSolicitado)).toFixed(2)}</td>
        <td class="text-center">${(calcularAmortizacion()).toFixed(2)}</td>
        <td class="text-center">${(calcularSaldo()).toFixed(2)}</td>
    `;
      bodyTabla.appendChild(tr);
    }
  }
}
