// Employee Objects
const employees = [
    {name: "Marco", hourlyRate: 25, hoursWorked: 40},
    {name: "Kelton", hourlyRate: 50, hoursWorked: 45},
    {name: "Hutch", hourlyRate: 37.50, hoursWorked: 20},
]
//Base Pay Function
function calculateBasePay(hourlyRate, hoursWorked) {
    const under40 = Math.min(hoursWorked, 40)
    return hourlyRate * under40
}
// Test for first function
console.log(calculateBasePay(employees[0].hourlyRate, employees[0].hoursWorked))
console.log(calculateBasePay(employees[1].hourlyRate, employees[1].hoursWorked))
console.log(calculateBasePay(employees[2].hourlyRate, employees[2].hoursWorked))