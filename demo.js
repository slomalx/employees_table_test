'use strict';

let employees = [
	{name: 'employee1', age: 30, salary: 400},
	{name: 'employee2', age: 31, salary: 500},
	{name: 'employee3', age: 32, salary: 600},
];

let ul = document.querySelector('ul')

for (let employee of employees) {
    let li = document.createElement('li');
    

    let spanName = document.createElement('span');
    spanName.textContent = employee.name + ' ';
    li.appendChild(spanName);
    

    let spanAge = document.createElement('span');
    spanAge.textContent = employee.age + ' ';
    li.appendChild(spanAge);
    

    let spanSalary = document.createElement('span');
    spanSalary.textContent = employee.salary;
    li.appendChild(spanSalary);

    ul.appendChild(li);

    li.addEventListener('click', function(event) {
        let target = event.target;
        let input = document.createElement('input');
        let tempValue = target.textContent;
        input.value = tempValue.trim();
        target.textContent = '';
        target.appendChild(input);
        input.focus();
        input.addEventListener('blur', () => {
            target.textContent = input.value + ' ';

        })
    })
}

