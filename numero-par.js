/*
Identificar los números de 1 al 100 cuales son número par y cuales no
*/

for (let index = 1; index < 101; index++) console.log(index % 2 === 0 ? index + " Es número Par" : index + " No es Par")