'use strict';

let employees = [
	{name: 'employee1', age: 30, salary: 400},
	{name: 'employee2', age: 31, salary: 500},
	{name: 'employee3', age: 32, salary: 600},
];

let inname = document.getElementById('inname');
let inage = document.getElementById('inage');
let insalary = document.getElementById('insalary');
let button = document.querySelector('button');
let ul = document.querySelector('ul');

// Функция для создания элемента списка
function createEmployeeElement(employee) {
    let li = document.createElement('li');
    
    let spanName = document.createElement('span');
    spanName.textContent = employee.name + ' ';
    li.appendChild(spanName);
    
    let spanAge = document.createElement('span');
    spanAge.textContent = employee.age + ' ';
    li.appendChild(spanAge);
    
    let spanSalary = document.createElement('span');
    spanSalary.textContent = employee.salary + ' ';
    li.appendChild(spanSalary);

    let spanDelete = document.createElement('span');
    let link = document.createElement('a');
    link.href = '#';
    link.textContent = 'delete';
    spanDelete.appendChild(link);
    li.appendChild(spanDelete);

    // Обработчик для удаления
    link.addEventListener('click', function(event) {
        event.preventDefault();
        
        // Удаляем сотрудника из массива
        let index = employees.findIndex(emp => 
            emp.name === employee.name && 
            emp.age === employee.age && 
            emp.salary === employee.salary
        );
        if (index !== -1) {
            employees.splice(index, 1);
        }
        
        li.remove();
    });

    // Обработчик для редактирования
    li.addEventListener('click', function(event) {
        let target = event.target;
        if (event.target.tagName !== 'A') {
            let input = document.createElement('input');
            let tempValue = target.textContent;
            input.value = tempValue.trim();
            target.textContent = '';
            target.appendChild(input);
            input.focus();
            
            input.addEventListener('blur', () => {
                target.textContent = input.value + ' ';
                
                // Обновляем данные в массиве employees
                let spans = li.querySelectorAll('span');
                let nameSpan = spans[0];
                let ageSpan = spans[1];
                let salarySpan = spans[2];
                
                // Находим сотрудника в массиве и обновляем данные
                let empIndex = employees.findIndex(emp => 
                    emp.name === employee.name && 
                    emp.age === employee.age && 
                    emp.salary === employee.salary
                );
                
                if (empIndex !== -1) {
                    // Обновляем объект сотрудника
                    employees[empIndex] = {
                        name: nameSpan.textContent.trim(),
                        age: parseInt(ageSpan.textContent.trim()),
                        salary: parseInt(salarySpan.textContent.trim())
                    };
                    
                    // Обновляем ссылку на employee для корректного удаления
                    employee = employees[empIndex];
                }
            });
        }
    });

    return li;
}

// Функция для отрисовки всех сотрудников
function renderEmployees() {
    ul.innerHTML = ''; // Очищаем список
    for (let employee of employees) {
        let li = createEmployeeElement(employee);
        ul.appendChild(li);
    }
}

// Изначальная отрисовка
renderEmployees();

// Обработчик для добавления нового сотрудника
button.addEventListener('click', function() {
    let name = inname.value.trim();
    let age = parseInt(inage.value);
    let salary = parseInt(insalary.value);
    
    // Проверка на валидность данных
    if (name && !isNaN(age) && !isNaN(salary)) {
        // Создаем новый объект сотрудника
        let newEmployee = {
            name: name,
            age: age,
            salary: salary
        };
        
        // Добавляем в массив
        employees.push(newEmployee);
        
        // Очищаем инпуты
        inname.value = '';
        inage.value = '';
        insalary.value = '';
        
        // Перерисовываем список
        renderEmployees();
    } else {
        alert('Пожалуйста, заполните все поля корректно!');
    }
});