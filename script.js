// Datos de ejemplo
let transactions = [
    {
        id: 1,
        type: 'income',
        amount: 2500,
        category: 'trabajo',
        account: 'debito',
        description: 'Salario mensual',
        date: '2023-10-10'
    },
    {
        id: 2,
        type: 'expense',
        amount: 120.50,
        category: 'alimentos',
        account: 'debito',
        description: 'Supermercado',
        date: '2023-10-14'
    }
];

// Elementos del DOM
const transactionForm = document.getElementById('transaction-form');
const transactionList = document.getElementById('transaction-list');
const totalIncomeElement = document.getElementById('total-income');
const totalExpenseElement = document.getElementById('total-expense');
const totalBalanceElement = document.getElementById('total-balance');

// Función para formatear moneda
function formatCurrency(amount) {
    return `$${amount.toFixed(2)}`;
}

// Función para calcular totales
function calculateTotals() {
    const totalIncome = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpense = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const totalBalance = totalIncome - totalExpense;
    
    totalIncomeElement.textContent = formatCurrency(totalIncome);
    totalExpenseElement.textContent = formatCurrency(totalExpense);
    totalBalanceElement.textContent = formatCurrency(totalBalance);
}

// Función para renderizar transacciones
function renderTransactions() {
    transactionList.innerHTML = '';
    
    transactions.forEach(transaction => {
        const transactionElement = document.createElement('div');
        transactionElement.className = 'transaction-item';
        
        const categoryColors = {
            entretenimiento: '#f72585',
            salud: '#4361ee',
            alimentos: '#4cc9f0',
            entrenamiento: '#f8961e',
            estudios: '#7209b7',
            trabajo: '#38b000',
            ahorros: '#ff9e00',
            servicios: '#560bad'
        };
        
        transactionElement.innerHTML = `
            <div class="transaction-info">
                <div class="transaction-category" style="background-color: ${categoryColors[transaction.category]}"></div>
                <div class="transaction-details">
                    <h4>${transaction.description}</h4>
                    <p>${transaction.date} - ${transaction.category}</p>
                </div>
            </div>
            <div class="transaction-amount ${transaction.type === 'income' ? 'income-amount' : 'expense-amount'}">
                ${transaction.type === 'income' ? '+' : '-'}${formatCurrency(transaction.amount)}
            </div>
        `;
        
        transactionList.appendChild(transactionElement);
    });
}

// Manejar envío del formulario
transactionForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const newTransaction = {
        id: Date.now(),
        type: document.getElementById('type').value,
        amount: parseFloat(document.getElementById('amount').value),
        category: document.getElementById('category').value,
        account: document.getElementById('account').value,
        description: document.getElementById('description').value,
        date: new Date().toISOString().split('T')[0]
    };
    
    transactions.push(newTransaction);
    renderTransactions();
    calculateTotals();
    
    // Limpiar formulario
    this.reset();
    
    // Mostrar alerta de éxito
    alert('¡Transacción agregada correctamente!');
});

// Inicializar la aplicación
function initApp() {
    renderTransactions();
    calculateTotals();
}

// Ejecutar cuando se carga la página
document.addEventListener('DOMContentLoaded', initApp);