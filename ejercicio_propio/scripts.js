document.getElementById("btn-calcular").addEventListener("click", function () {
  // 1. Capturar los valores de los inputs
  const fijos = parseFloat(document.getElementById("fijos").value) || 0;
  const diferidos = parseFloat(document.getElementById("diferidos").value) || 0;
  const trabajo = parseFloat(document.getElementById("trabajo").value) || 0;

  // 2. Aplicar la fórmula de la clase: Inversión Total = AF + AD + CT
  const inversionTotal = fijos + diferidos + trabajo;

  // 3. Mostrar el resultado formateado
  const display = document.getElementById("resultado-total");
  display.innerText = `L. ${inversionTotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;

  // 4. Efecto visual de éxito
  display.style.color = "#90ee90";

  console.log(
    "Cálculo realizado exitosamente para el proyecto de Gestión Empresarial.",
  );
});
