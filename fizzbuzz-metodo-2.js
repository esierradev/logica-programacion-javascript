/*
Escribe un algoritmo que muestre los números del 1 al 100, con las excepciones:
1- Si el número es multiplo de 3 y no de 5, se mostrará "Fizz"
2- Si el número es multiplo de 5 y no de 3, se mostrará "Buzz"
3- Si el número es multiplo de 3 y 5, se mostrará "FizzBuzz"
*/

for (let num = 1; num < 101; num++) {
    resulta = ""
    if (num % 3 === 0) {
        resulta = "Fizz"
    }
    if (num % 5 === 0) {
        resulta = resulta + "Buzz"
    }
    console.log(resulta ? resulta : num);
}