# ANALISIS

## 1. Asincronismo

Usamos un Observable y subscribe porque http.get no devuelve los datos de inmediato, sino una respuesta asincrónica. Entonces debemos esperar a que la información llegue para poder guardarla y mostrarla en el componente.

## 2. Modularización

Si olvidamos declarar o importar el componente correctamente, Angular no lo reconoce cuando intentamos usar su selector en el HTML principal. Como resultado, aparece un error de compilación porque el componente no forma parte del contexto de la aplicación.
