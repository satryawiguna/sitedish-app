/**
 * Order detail page logic - Display single order information
 */

// Helper functions
function formatCurrency(amount) {
    return `€ ${parseFloat(amount).toFixed(2)}`;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function formatTime(dateString) {
    const date = new Date(dateString);
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
}

function getOrderStatusBadge(orderStatus) {
    const statuses = {
        1: { text: 'Received', class: 'bg-blue-100 text-blue-700' },
        2: { text: 'In Preparation', class: 'bg-yellow-100 text-yellow-700' },
        3: { text: 'Completed', class: 'bg-green-100 text-green-700' }
    };
    return statuses[orderStatus] || { text: 'Unknown', class: 'bg-gray-100 text-gray-700' };
}

function getPlatformInfo(platform) {
    const platforms = {
        'sitedish': {
            icon: 'restaurant',
            color: 'primary',
            bgColor: 'bg-primary/10',
            name: 'Sitedish'
        },
        'thuisbezorgd': {
            icon: 'star',
            color: 'orange-600',
            bgColor: 'bg-orange-100',
            name: 'Thuisbezorgd'
        },
        'ubereats': {
            icon: 'bolt',
            color: 'green-600',
            bgColor: 'bg-green-100',
            name: 'UberEats'
        },
        'deliveroo': {
            icon: 'delivery_dining',
            color: 'cyan-600',
            bgColor: 'bg-cyan-100',
            name: 'Deliveroo'
        }
    };
    return platforms[platform.toLowerCase()] || platforms['sitedish'];
}

function getPaymentMethodDisplay(paymentMethod) {
    const methods = {
        'online': 'Online (iDEAL)',
        'cash': 'Cash',
        'pin': 'PIN/Card',
        'onAccount': 'On Account'
    };
    return methods[paymentMethod] || paymentMethod;
}

// Get URL parameters
function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    return {
        platform: params.get('platform'),
        id: params.get('id')
    };
}

// Load and display order
async function loadOrder() {
    try {
        const { platform, id } = getUrlParams();
        
        if (!platform || !id) {
            showError('Missing order information. Please select an order from the list.');
            return;
        }

        // Show loading state
        showLoading();

        // Fetch order from API
        const order = await sitedishAPI.getOrder(platform, id);
        
        // Display order details
        displayOrder(order);

    } catch (error) {
        console.error('Error loading order:', error);
        showError('Failed to load order details. Please check console for details.');
    }
}

function showLoading() {
    document.querySelector('main').innerHTML = `
        <div class="text-center py-12">
            <p class="text-lg opacity-60">Loading order details...</p>
        </div>
    `;
}

function showError(message) {
    document.querySelector('main').innerHTML = `
        <div class="text-center py-12">
            <p class="text-lg text-red-600">${message}</p>
            <a href="table.html" class="inline-block mt-4 bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90">Back to Orders</a>
        </div>
    `;
}

function displayOrder(order) {
    const statusBadge = getOrderStatusBadge(order.orderStatus);
    const platformInfo = getPlatformInfo(order.platform);
    const paymentDisplay = getPaymentMethodDisplay(order.paymentMethod);

    // First, restore the HTML structure
    const main = document.querySelector('main');
    if (main) {
        main.innerHTML = `
            <section>
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
                    <div id="order-info-card"></div>
                    <div id="customer-info-card"></div>
                    <div id="order-summary-card"></div>
                </div>
            </section>
        `;
    }

    // Update order info card
    updateOrderInfo(order, statusBadge, platformInfo, paymentDisplay);
    
    // Update customer info card
    updateCustomerInfo(order);
    
    // Update order summary card
    updateOrderSummary(order);
}

function updateOrderInfo(order, statusBadge, platformInfo, paymentDisplay) {
    const orderInfoHTML = `
        <div class="bg-white dark:bg-navy-800 p-6 rounded-xl border border-primary/10 shadow-sm">
            <div class="flex items-center gap-3 mb-6">
                <div class="bg-primary/10 p-2 rounded-lg">
                    <span class="material-icons text-primary">info</span>
                </div>
                <h3 class="text-lg font-bold">Order #${order.orderNumber || 'N/A'}</h3>
            </div>
            <div class="space-y-4">
                <div class="flex justify-between items-center py-2 border-b border-primary/5">
                    <span class="text-sm opacity-60">Status</span>
                    <span class="px-2.5 py-1 ${statusBadge.class} text-[10px] font-bold uppercase rounded-full">${statusBadge.text}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-primary/5">
                    <span class="text-sm opacity-60">Source</span>
                    <div class="flex items-center gap-1.5">
                        <div class="w-5 h-5 rounded-full ${platformInfo.bgColor} flex items-center justify-center">
                            <span class="material-icons text-${platformInfo.color} text-[10px]">${platformInfo.icon}</span>
                        </div>
                        <span class="text-sm font-semibold">${platformInfo.name}</span>
                    </div>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-primary/5">
                    <span class="text-sm opacity-60">Date</span>
                    <span class="text-sm font-semibold">${formatDate(order.orderDate)}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-primary/5">
                    <span class="text-sm opacity-60">Time</span>
                    <span class="text-sm font-semibold">${formatTime(order.orderDate)}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-primary/5">
                    <span class="text-sm opacity-60">Order Type</span>
                    <span class="text-sm font-semibold capitalize">${order.orderType || 'N/A'}</span>
                </div>
                <div class="flex justify-between items-center py-2">
                    <span class="text-sm opacity-60">Payment Type</span>
                    <span class="text-sm font-semibold">${paymentDisplay}</span>
                </div>
            </div>
        </div>
    `;

    const container = document.getElementById('order-info-card');
    if (container) {
        container.outerHTML = orderInfoHTML;
    }
}

function updateCustomerInfo(order) {
    const customer = order.customer || {};
    
    const customerInfoHTML = `
        <div class="bg-white dark:bg-navy-800 p-6 rounded-xl border border-primary/10 shadow-sm">
            <div class="flex items-center gap-3 mb-6">
                <div class="bg-primary/10 p-2 rounded-lg">
                    <span class="material-icons text-primary">person</span>
                </div>
                <h3 class="text-lg font-bold">Customer Details</h3>
            </div>
            <div class="space-y-6">
                <div>
                    <p class="text-[10px] uppercase font-bold opacity-40 mb-1 tracking-wider">Contact</p>
                    <p class="text-sm font-bold">${customer.name || 'Guest'}</p>
                    ${customer.phoneNumber ? `<p class="text-sm opacity-70">${customer.phoneNumber}</p>` : ''}
                    ${customer.companyName ? `<p class="text-sm opacity-70">${customer.companyName}</p>` : ''}
                </div>
                ${order.orderType === 'delivery' ? `
                <div>
                    <p class="text-[10px] uppercase font-bold opacity-40 mb-1 tracking-wider">Delivery Address</p>
                    <p class="text-sm font-bold">${customer.street || ''} ${customer.streetNumber || ''}</p>
                    <p class="text-sm opacity-70">${customer.postalCode || ''} ${customer.city || ''}</p>
                    ${customer.extraAddressInfo ? `<p class="text-xs italic opacity-50 mt-2">"${customer.extraAddressInfo}"</p>` : ''}
                </div>
                ` : ''}
                ${order.remark ? `
                <div>
                    <p class="text-[10px] uppercase font-bold opacity-40 mb-1 tracking-wider">Remarks</p>
                    <p class="text-xs italic opacity-70">"${order.remark}"</p>
                </div>
                ` : ''}
            </div>
        </div>
    `;

    const container = document.getElementById('customer-info-card');
    if (container) {
        container.outerHTML = customerInfoHTML;
    }
}

function updateOrderSummary(order) {
    const products = order.products || [];
    const discounts = order.discounts || [];
    
    const productsHTML = products.map(product => {
        const sideDishesHTML = (product.sideDishes || []).map(side => 
            `<p class="text-[11px] text-navy-800/60 dark:text-background-light/60">+ ${side.name}</p>`
        ).join('');
        
        const instructionsHTML = product.instructions ? 
            `<p class="text-[11px] italic text-navy-800/60 dark:text-background-light/60">Note: ${product.instructions}</p>` : '';

        return `
            <div>
                <div class="flex justify-between text-sm">
                    <div class="flex gap-2">
                        <span class="font-bold text-primary">${product.count}x</span>
                        <span class="font-semibold">${product.name}</span>
                    </div>
                    <span class="font-medium">${formatCurrency(product.price)}</span>
                </div>
                ${sideDishesHTML || instructionsHTML ? `
                <div class="ml-7 mt-1 space-y-0.5">
                    ${sideDishesHTML}
                    ${instructionsHTML}
                </div>
                ` : ''}
            </div>
        `;
    }).join('');

    const discountsHTML = discounts.map(discount => `
        <div class="flex justify-between text-sm text-green-600">
            <div class="flex gap-2">
                <span class="font-bold">-</span>
                <span class="font-semibold">${discount.name}</span>
            </div>
            <span class="font-medium">${formatCurrency(Math.abs(discount.price))}</span>
        </div>
    `).join('');

    const subtotal = parseFloat(order.totalPrice || 0) - parseFloat(order.deliveryCosts || 0) + parseFloat(order.totalDiscount || 0);
    const deliveryCost = parseFloat(order.deliveryCosts || 0);
    const total = parseFloat(order.totalPrice || 0);

    const orderSummaryHTML = `
        <div class="bg-white dark:bg-navy-800 p-6 rounded-xl border border-primary/10 shadow-sm">
            <div class="flex items-center gap-3 mb-6">
                <div class="bg-primary/10 p-2 rounded-lg">
                    <span class="material-icons text-primary">receipt</span>
                </div>
                <h3 class="text-lg font-bold">Order Summary</h3>
            </div>
            <div class="space-y-4 mb-6 max-h-[220px] overflow-y-auto pr-2">
                ${productsHTML}
                ${discountsHTML}
            </div>
            <div class="space-y-2 border-t border-primary/10 pt-4">
                <div class="flex justify-between text-xs opacity-60">
                    <span>Subtotal</span>
                    <span>${formatCurrency(subtotal)}</span>
                </div>
                ${deliveryCost > 0 ? `
                <div class="flex justify-between text-xs opacity-60">
                    <span>Delivery Fee</span>
                    <span>${formatCurrency(deliveryCost)}</span>
                </div>
                ` : ''}
                ${order.tip && parseFloat(order.tip) > 0 ? `
                <div class="flex justify-between text-xs opacity-60">
                    <span>Tip</span>
                    <span>${formatCurrency(order.tip)}</span>
                </div>
                ` : ''}
                <div class="flex justify-between text-base font-bold mt-2 pt-2 border-t border-dashed border-primary/20">
                    <span>Total</span>
                    <span class="text-primary">${formatCurrency(total)}</span>
                </div>
            </div>
        </div>
    `;

    const container = document.getElementById('order-summary-card');
    if (container) {
        container.outerHTML = orderSummaryHTML;
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadOrder();
});
