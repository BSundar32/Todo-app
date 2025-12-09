let todoItems = [];
let editingIndex = -1;

document.addEventListener('DOMContentLoaded', function () {
    const addButton = document.getElementById('addButton');
    const resetButton = document.getElementById('resetButton');
    const itemList = document.getElementById('itemList');
    const typeSelect = document.getElementById('typeSelect');
    const descriptionInput = document.getElementById('descriptionInput');
    const amountInput = document.getElementById('amountInput');

    addButton.addEventListener('click', addItem);
    resetButton.addEventListener('click', function () {
        descriptionInput.value = '';
        amountInput.value = '';
        typeSelect.value = 'income';
    });

    todoItems = localStorage.getItem('todoItems') ? JSON.parse(localStorage.getItem('todoItems')) : [];
    renderList();

    function addItem() {
        const description = descriptionInput.value.trim();
        const amount = parseFloat(amountInput.value);
        const type = typeSelect.value;

        let data = {
            description: description,
            amount: amount,
            type: type
        }

        if (editingIndex === -1) {
            // Add new item
            todoItems.push(data);
        } else {
            // Update existing item
            todoItems[editingIndex] = data;
            editingIndex = -1;
            addButton.textContent = 'Add';
        }
        localStorage.setItem('todoItems', JSON.stringify(todoItems));
        renderList();
        descriptionInput.value = '';
        amountInput.value = '';
        typeSelect.value = 'income';
    }
})

function editItem(index) {
    const item = todoItems[index];
    descriptionInput.value = item.description;
    amountInput.value = item.amount;
    typeSelect.value = item.type;
    editingIndex = index;
    document.getElementById('addButton').textContent = 'Update';
}

function deleteItem(index) {
    todoItems.splice(index, 1);
    localStorage.setItem('todoItems', JSON.stringify(todoItems));
    renderList();
}

function calculateTotals() {
    let totalIncome = 0;
    let totalExpense = 0;

    todoItems.forEach(item => {
        if (item.type === 'income') {
            totalIncome += item.amount;
        } else if (item.type === 'expense') {
            totalExpense += item.amount;
        }
    });

    const netBalance = totalIncome - totalExpense;

    // Update the display
    document.getElementById('totalDisplay').textContent = `$${totalIncome.toFixed(2)}`;
    document.getElementById('totalExpenseDisplay').textContent = `$${totalExpense.toFixed(2)}`;
    document.getElementById('netDisplay').textContent = `$${netBalance.toFixed(2)}`;
}

function renderList() {
    const itemList = document.getElementById('itemList');
    const emptyState = document.getElementById('emptyState');

    itemList.innerHTML = '';

    if (todoItems.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
    }

    todoItems.forEach((item, index) => {
        const row = document.createElement('tr');
        const typeColor = item.type === 'income' ? 'text-green-600' : 'text-red-600';
        const typeBg = item.type === 'income' ? 'bg-green-50' : 'bg-red-50';

        row.innerHTML = `
            <td class="px-6 py-4 text-gray-800 border-b border-gray-200">${item.description}</td>
            <td class="px-6 py-4 text-gray-800 font-semibold border-b border-gray-200">$${item.amount.toFixed(2)}</td>
            <td class="px-6 py-4 border-b border-gray-200">
                <span class="px-3 py-1 rounded text-sm font-semibold ${typeColor} ${typeBg}">
                    ${item.type === 'income' ? 'Income' : 'Expense'}
                </span>
            </td>
            <td class="px-6 py-4 border-b border-gray-200 text-center">
                <button onclick="editItem(${index})" class="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded mr-2 transition text-sm font-semibold">
                    Edit
                </button>
                <button onclick="deleteItem(${index})" class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition text-sm font-semibold">
                    Delete
                </button>
            </td>
        `;
        row.className = 'hover:bg-gray-50 transition';
        itemList.appendChild(row);
    });
    calculateTotals();
}