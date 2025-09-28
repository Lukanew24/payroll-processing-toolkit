// Employee Objects
const employees = [
    {name: "Marco", hourlyRate: 25, hoursWorked: 40},
    {name: "Kelton", hourlyRate: 50, hoursWorked: 45},
    {name: "Hutch", hourlyRate: 37.50, hoursWorked: 20},
]
// Base Pay Function
function calculateBasePay(hourlyRate, hoursWorked) {
    const under40 = Math.min(hoursWorked, 40)
    return hourlyRate * under40
}
// Test for first function
/*
console.log(calculateBasePay(employees[0].hourlyRate, employees[0].hoursWorked))
console.log(calculateBasePay(employees[1].hourlyRate, employees[1].hoursWorked))
console.log(calculateBasePay(employees[2].hourlyRate, employees[2].hoursWorked))
*/

// Overtime Pay Function
function calculateOvertimePay(hourlyRate, hoursWorked) {
    if (hoursWorked > 40) {
        const overTimeHours = hoursWorked - 40
        return overTimeHours * (hourlyRate * 1.5)
    }
    else {
        return 0;
    }
}
/* Test for second function
console.log(calculateOvertimePay(employees[0].hourlyRate, employees[0].hoursWorked))
console.log(calculateOvertimePay(employees[1].hourlyRate, employees[1].hoursWorked))
console.log(calculateOvertimePay(employees[2].hourlyRate, employees[2].hoursWorked))
*/
//Gross Pay Function
function calculateGrossPay(hourlyRate, hoursWorked) {
  return calculateBasePay(hourlyRate, hoursWorked)
       + calculateOvertimePay(hourlyRate, hoursWorked);
}

// Taxes Function
function calculateTaxes(grossPay) {
    return grossPay - (grossPay * 0.15)
}

function processPayroll(employee) {
    for (let employee of employees) {
        const base = calculateBasePay(employee.hourlyRate, employee.hoursWorked)
        const overTime = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked)
        const gross = calculateGrossPay(employee.hourlyRate, employee.hoursWorked)
        const netPay = calculateTaxes(gross)

        console.log(`${employee.name}`)
        console.log(`  Base Pay   : ${base}`)
        console.log(`  Overtime   : ${overTime}`)
        console.log(`  Gross Pay  : ${gross}`)
        console.log(`  Net Pay    : ${netPay}`)
    } 
}

processPayroll(employees)
