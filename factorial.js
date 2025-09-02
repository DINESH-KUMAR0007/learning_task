function factorial(n) {
    
    if(n == 1) {
        return 1
    }
    return n*factorial(n-1)
}
a = factorial(2)
console.log("The Factorial Of 5:"+a)