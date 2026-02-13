/**
 * Table page logic - Display orders list with statistics
 */

// Helper functions
function formatCurrency(amount) {
    return `€ ${parseFloat(amount).toFixed(2)}`;
}

function formatDateForAPI(date) {
    // Format date for API with timezone offset (e.g., 2019-02-05T10:54:03+01:00)
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    
    // Get timezone offset in format +01:00
    const offset = -date.getTimezoneOffset();
    const offsetHours = String(Math.floor(Math.abs(offset) / 60)).padStart(2, '0');
    const offsetMinutes = String(Math.abs(offset) % 60).padStart(2, '0');
    const offsetSign = offset >= 0 ? '+' : '-';
    
    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}${offsetSign}${offsetHours}:${offsetMinutes}`;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${month}-${day}`;
}

function formatTime(dateString) {
    const date = new Date(dateString);
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
}

function getPlatformInfo(platform) {
    const platforms = {
        'sitedish': {
            icon: 'restaurant',
            color: 'primary',
            bgColor: 'bg-primary/10',
            title: 'Sitedish'
        },
        'thuisbezorgd': {
            icon: 'star',
            color: 'orange-600',
            bgColor: 'bg-orange-100',
            title: 'Thuisbezorgd'
        },
        'ubereats': {
            icon: 'bolt',
            color: 'green-600',
            bgColor: 'bg-green-100',
            title: 'UberEats'
        },
        'deliveroo': {
            icon: 'delivery_dining',
            color: 'cyan-600',
            bgColor: 'bg-cyan-100',
            title: 'Deliveroo'
        }
    };
    return platforms[platform.toLowerCase()] || platforms['sitedish'];
}

function getPaymentBadge(paymentMethod) {
    const badges = {
        'online': { text: 'iDEAL', class: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
        'cash': { text: 'Cash', class: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' },
        'pin': { text: 'PIN', class: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' },
        'onAccount': { text: 'Account', class: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' }
    };
    return badges[paymentMethod] || { text: paymentMethod, class: 'bg-gray-100 text-gray-700' };
}

function getOrderTypeIcon(orderType) {
    return orderType === 'delivery' ? 'moped' : 'shopping_bag';
}

function getCustomerDisplay(order) {
    if (order.orderType === 'delivery') {
        return {
            main: `${order.customer.street || ''} ${order.customer.streetNumber || ''}`.trim() || 'Unknown',
            sub: `${order.customer.postalCode || ''} ${order.customer.city || ''}`.trim()
        };
    } else {
        return {
            main: order.customer.name || 'Guest',
            sub: ''
        };
    }
}

// Get date range based on filter selection
function getDateRange(filterValue) {
    const now = new Date();
    let start, end;

    switch (filterValue) {
        case 'today':
            start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
            end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
            break;
        
        case 'yesterday':
            const yesterday = new Date(now);
            yesterday.setDate(yesterday.getDate() - 1);
            start = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate(), 0, 0, 0);
            end = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate(), 23, 59, 59);
            break;
        
        case 'last7days':
            start = new Date(now);
            start.setDate(start.getDate() - 6);
            start.setHours(0, 0, 0, 0);
            end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
            break;
        
        case 'last30days':
            start = new Date(now);
            start.setDate(start.getDate() - 29);
            start.setHours(0, 0, 0, 0);
            end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
            break;
        
        case 'lastMonth':
            start = new Date(now.getFullYear(), now.getMonth() - 1, 1, 0, 0, 0);
            end = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
            break;
        
        case 'thisYear':
            start = new Date(now.getFullYear(), 0, 1, 0, 0, 0);
            end = new Date(now.getFullYear(), 11, 31, 23, 59, 59);
            break;
        
        case 'lastYear':
            start = new Date(now.getFullYear() - 1, 0, 1, 0, 0, 0);
            end = new Date(now.getFullYear() - 1, 11, 31, 23, 59, 59);
            break;
        
        case 'all':
            // Return null for both to indicate no date filter
            return { start: null, end: null };
        
        case 'currentMonth':
        default:
            start = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0);
            end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
            break;
    }

    return { start, end };
}

// Load and display orders
async function loadOrders(filterValue = 'today') {
    try {
        // Show loading state
        showLoading();

        // Get date range based on filter
        const { start: startDate, end: endDate } = getDateRange(filterValue);

        let start = null;
        let end = null;

        // Only format dates if they exist (for 'all' option, both will be null)
        if (startDate && endDate) {
            start = formatDateForAPI(startDate);
            end = formatDateForAPI(endDate);
            console.log('Fetching orders from:', start, 'to:', end);
        } else {
            console.log('Fetching all orders (no date filter)');
        }

        // Fetch orders from API
        const data = await sitedishAPI.getArchivedOrders('all', start, end);
        
        // Handle both array response and object with orders property
        const orders = Array.isArray(data) ? data : (data.orders || []);
        
        console.log(`Loaded ${orders.length} orders`);
        
        // Display orders
        displayOrders(orders);
        
        // Update statistics
        updateStatistics(orders);

    } catch (error) {
        console.error('Error loading orders:', error);
        showError('Failed to load orders. Please check console for details.');
    }
}

function showLoading() {
    const tbody = document.querySelector('tbody');
    if (tbody) {
        tbody.innerHTML = '<tr><td colspan="8" class="px-6 py-12 text-center text-sm opacity-60">Loading orders...</td></tr>';
    }
}

function showError(message) {
    const tbody = document.querySelector('tbody');
    if (tbody) {
        tbody.innerHTML = `<tr><td colspan="8" class="px-6 py-12 text-center text-sm text-red-600">${message}</td></tr>`;
    }
}

function displayOrders(orders) {
    const tbody = document.querySelector('tbody');
    
    if (!tbody) {
        console.error('Table body not found');
        return;
    }

    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="px-6 py-12 text-center text-sm opacity-60">No orders found for this period.</td></tr>';
        return;
    }

    // Sort orders by date (newest first)
    const sortedOrders = [...orders].sort((a, b) => 
        new Date(b.orderDate) - new Date(a.orderDate)
    );

    tbody.innerHTML = sortedOrders.map(order => {
        const platformInfo = getPlatformInfo(order.platform);
        const paymentBadge = getPaymentBadge(order.paymentMethod);
        const customerDisplay = getCustomerDisplay(order);
        const orderTypeIcon = getOrderTypeIcon(order.orderType);

        return `
            <tr class="hover:bg-primary/5 transition-colors group cursor-pointer" data-order-id="${order.id}" data-platform="${order.platform}">
                <td class="px-6 py-4 font-bold text-sm">#${order.orderNumber || 'N/A'}</td>
                <td class="px-6 py-4 text-sm whitespace-nowrap">${formatDate(order.orderDate)} <span class="opacity-50 font-medium ml-1">${formatTime(order.orderDate)}</span></td>
                <td class="px-6 py-4">
                    <div class="flex items-center gap-2">
                        <span class="material-icons text-primary text-lg">${orderTypeIcon}</span>
                        <span class="text-sm font-medium capitalize">${order.orderType}</span>
                    </div>
                </td>
                <td class="px-6 py-4 text-sm">
                    <p class="font-medium">${customerDisplay.main}</p>
                    ${customerDisplay.sub ? `<p class="text-xs opacity-60">${customerDisplay.sub}</p>` : ''}
                </td>
                <td class="px-6 py-4">
                    <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase ${paymentBadge.class}">${paymentBadge.text}</span>
                </td>
                <td class="px-6 py-4 text-right font-bold text-sm">${formatCurrency(order.totalPrice)}</td>
                <td class="px-6 py-4">
                    <div class="flex justify-center">
                        <div class="w-8 h-8 rounded-full ${platformInfo.bgColor} flex items-center justify-center" title="${platformInfo.title}">
                            <span class="material-icons text-${platformInfo.color} text-sm">${platformInfo.icon}</span>
                        </div>
                    </div>
                </td>
                <td class="px-6 py-4 text-right">
                    <button class="bg-primary text-white px-4 py-1.5 rounded-md text-xs font-bold hover:bg-primary/90 transition-colors shadow-sm view-order-btn">View</button>
                </td>
            </tr>
        `;
    }).join('');

    // Add click handlers to rows
    tbody.querySelectorAll('tr').forEach(row => {
        row.addEventListener('click', (e) => {
            const orderId = row.dataset.orderId;
            const platform = row.dataset.platform;
            if (orderId && platform) {
                window.location.href = `order.html?platform=${platform}&id=${orderId}`;
            }
        });
    });
}

function updateStatistics(orders) {
    // Calculate statistics
    const totalOrders = orders.length;
    const totalTurnover = orders.reduce((sum, order) => sum + parseFloat(order.totalPrice || 0), 0);
    const averageOrderValue = totalOrders > 0 ? totalTurnover / totalOrders : 0;

    // Calculate platform breakdown
    const platformStats = orders.reduce((acc, order) => {
        const platform = order.platform.toLowerCase();
        if (!acc[platform]) {
            acc[platform] = 0;
        }
        acc[platform] += parseFloat(order.totalPrice || 0);
        return acc;
    }, {});

    const sitedishTurnover = platformStats['sitedish'] || 0;
    const thuisbezorgdTurnover = platformStats['thuisbezorgd'] || 0;
    const totalForComparison = sitedishTurnover + thuisbezorgdTurnover;
    const sitedishPercentage = totalForComparison > 0 ? (sitedishTurnover / totalForComparison) * 100 : 50;

    // Update DOM
    updateStatElement('total-orders', totalOrders);
    updateStatElement('total-turnover', formatCurrency(totalTurnover));
    updateStatElement('average-order', formatCurrency(averageOrderValue));
    updateStatElement('sitedish-turnover', formatCurrency(sitedishTurnover));
    updateStatElement('thuisbezorgd-turnover', formatCurrency(thuisbezorgdTurnover));
    
    // Update progress bar
    const progressBar = document.querySelector('.w-full.h-2.bg-primary\\/10 > div:first-child');
    if (progressBar) {
        progressBar.style.width = `${sitedishPercentage}%`;
    }
    const progressBar2 = document.querySelector('.w-full.h-2.bg-primary\\/10 > div:last-child');
    if (progressBar2) {
        progressBar2.style.width = `${100 - sitedishPercentage}%`;
    }

    // Update total count at bottom
    const totalCountElement = document.querySelector('.px-6.py-4.bg-background-light span');
    if (totalCountElement) {
        totalCountElement.textContent = `Total: ${totalOrders} orders`;
    }
}

function updateStatElement(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    } else {
        // Try to find by content for elements without IDs
        console.warn(`Element with id '${id}' not found`);
    }
}

// Add IDs to stat elements for easier updates
function addStatIds() {
    const stats = document.querySelectorAll('.text-3xl.font-bold');
    if (stats[0]) stats[0].id = 'total-orders';
    if (stats[1]) stats[1].id = 'total-turnover';
    if (stats[2]) stats[2].id = 'average-order';

    const turnoverTexts = document.querySelectorAll('.flex.justify-between.text-xs.font-bold.mb-2 span');
    if (turnoverTexts[0]) turnoverTexts[0].id = 'sitedish-turnover-text';
    if (turnoverTexts[1]) turnoverTexts[1].id = 'thuisbezorgd-turnover-text';
}

// Setup date filter change handler
function setupDateFilter() {
    const dateFilter = document.getElementById('date-filter');
    if (dateFilter) {
        dateFilter.addEventListener('change', (e) => {
            const filterValue = e.target.value;
            console.log('Date filter changed to:', filterValue);
            loadOrders(filterValue);
        });
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    addStatIds();
    setupDateFilter();
    loadOrders();
});
