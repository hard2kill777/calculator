/*
Сделать калькулятор - функция calculator с 3 параметрами(a,b,operator)
operator +-/* - сделать действия на каждый оператор
Сделать проверку что параметры только числа
return каждого рез-та
если b = 0, то выводить ошибку на ноль делить нельзя
Ошибка: неизвестный оператор
*/

function calculator(a,b,operator)
{
    if (typeof a !=="number" || typeof b !=="number")
    {
    console.log("Ошибка тип данных не соответсвует")
        return
    }
    if (operator === '/' && b == 0)
    {
    console.log("Ошибка деление на 0 запрещено!")
        return
    }
    if (operator === '+') 
    {
        return a + b;
    }
    if (operator === '-') 
    {
        return a - b;
    }
    if (operator === '*') 
    {
        return a * b;
    }
    if (operator === '/') 
    {
        return a / b;
    }
    else 
    {
        console.log("Ошибка такого оператора не существцует!")
        return
    }

}
console.log(calculator(2, 3, '+'));
console.log(calculator(10, 2, '/'));
console.log(calculator(10, 0, '/'));
        