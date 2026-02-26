//Funcion de botones de menú
document.getElementById("btnMenuSum").addEventListener("click", function(){
    document.getElementById("sumattion").style.display = "block";
    document.getElementById("factorial").style.display = "none";
    document.getElementById("serieNum").style.display = "none";
});
document.getElementById("btnMenuFact").addEventListener("click", function(){
    document.getElementById("sumattion").style.display = "none";
    document.getElementById("factorial").style.display = "block";
    document.getElementById("serieNum").style.display = "none";
});
document.getElementById("btnMenuSerie").addEventListener("click", function(){
    document.getElementById("sumattion").style.display = "none";
    document.getElementById("factorial").style.display = "none";
    document.getElementById("serieNum").style.display = "block";
});

//Funcion de botones de formulario
document.getElementById("btnSumattion").addEventListener("click", calculateSum);
document.getElementById("btnFactorial").addEventListener("click", calculateFactorial);
document.getElementById("btnSerie").addEventListener("click", calculateSerie);

//Valida si es positivo entero
function getPositiveInt(value){
    const num = Number(value);
    if (!Number.isFinite(num) || !Number.isInteger(num) || num <= 0) return null;
    return num;
}

//Función para mostrar mensajes de error o éxito
function showMessage(elementId, msg, type){
    const el = document.getElementById(elementId);
    //Usar innerHTML para permitir saltos de línea y formato
    el.innerHTML = String(msg).replace(/\n/g, '<br>');
    el.className = type === 'error' ? 'error' : (type === 'success' ? 'success' : '');
}

//Calcula la sumatoria
function calculateSum(){
    const input = document.getElementById("nSum").value;
    const n = getPositiveInt(input);
    if (n === null) { showMessage('result', 'Ingrese un entero mayor que 0.', 'error'); return; }
    let sum = 0;
    for(let i = 1; i <= n; i++) sum += i;
    showMessage('result', `La suma de los primeros ${n} números es: ${sum}`, 'success');
}

//Calcula el factorial
function calculateFactorial(){
    const input = document.getElementById("nFactorial").value;
    const n = getPositiveInt(input);
    if (n === null) { showMessage('resultFactorial', 'Ingrese un entero mayor que 0.', 'error'); return; }
    let factorial = 1;
    for(let i = 1; i <= n; i++) factorial *= i;
    showMessage('resultFactorial', `El factorial de ${n} es: ${factorial}`, 'success');
}

//Serie númerica con validacion, muestra serie, sumatoria y si n es par
function calculateSerie(){
    const input = document.getElementById("nSerie").value;
    const n = getPositiveInt(input);
    if (n === null) { showMessage('resultSerie', 'Ingrese un entero mayor que 0.', 'error'); return; }
    let serie = "";
    let sum = 0;
    for(let i = 1; i <= n; i++){ serie += i + " "; sum += i; }
    const isEven = n % 2 === 0 ? "es par" : "no es par";
    showMessage('resultSerie', `La serie de los primeros ${n} números es: ${serie}\nLa suma de la serie es: ${sum}\nEl número ${n} ${isEven}`, 'success');
}