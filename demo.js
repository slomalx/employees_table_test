'use strict';

let employees = [
	{name: 'employee1', age: 30, salary: 400},
	{name: 'employee2', age: 31, salary: 500},
	{name: 'employee3', age: 32, salary: 600},
];

let table = document.getElementById('table');


function createRow(employee) {
    let tr = document.createElement('tr');

    let td1 = document.createElement('td');
    td1.textContent = employee.name;
    tr.appendChild(td1);

    let td2 = document.createElement('td');
    td2.textContent = employee.age;
    tr.appendChild(td2);

    let td3 = document.createElement('td');
    td3.textContent = employee.salary;
    tr.appendChild(td3);

    let td4 = document.createElement('td');
    let deleteLink = document.createElement('a');
    deleteLink.href = '';
    deleteLink.textContent = 'delete';
    tr.appendChild(td4)

    deleteLink.addEventListener('click', function(event) {
        event.preventDefault();
        tr.remove()
        
        
    })
    td4.appendChild(deleteLink);
    

  return tr;


}

for (let employee of employees) {
    let tr = createRow(employee);
    table.appendChild(tr)
}

table.addEventListener('click', function(event) {
    let target = event.target;

    if (target.tagName === 'TD') {
        tdEdit(target);
    }
})

function tdEdit(td) {
    let tdValue = td.textContent;

    let input = document.createElement('input');
    input.value = tdValue;
    td.textContent = '';
    td.appendChild(input);
    input.focus();

    input.addEventListener('blur', function() {
        doneEdit(td, input)
    })
}

function doneEdit(td, input) {
    let newValue = input.value;
    td.textContent = newValue;
}


let newName = document.getElementById('newName');
let newAge = document.getElementById('newAge');
let newSalary = document.getElementById('newSalary');

let button = document.querySelector('button');

button.addEventListener('click', () => {
    let newEmployee = {
        name: newName.value,
        age: newAge.value,
        salary: newSalary.value
    }
    employees.push(newEmployee);

    let tr = createRow(newEmployee);
    table.appendChild(tr);

    newName.value = '';
    newAge.value = '';
    newSalary.value = '';

   
})