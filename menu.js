// menu.js (Front-End Hardcoded Menu Data - FIXES APPLIED)

// 1. MENU DATA YAHAN PAR HAI 
const HARDCODED_MENU_DATA = {
    // Yehi woh data hai jise aapko har shop ke liye badalna hoga
    shop_name: "The Corner Café",
    menu_data: {
        "cat_pizza": {
            "name": "Pizza (VEG)",
            "items": [
                {"item_name": "Margherita Pizza", "price": "₹250"},
                {"item_name": "Cheese Burst Pizza", "price": "₹350"},
                {"item_name": "Garlic Bread Sticks", "price": "₹120"}
            ]
        },
        "cat_pasta": {
            "name": "Pasta",
            "items": [
                {"item_name": "White Sauce Pasta", "price": "₹250"},
                {"item_name": "Red Sauce Pasta", "price": "₹350"},
                {"item_name": "White Sauce Pasta ", "price": "₹120"}
            ]
        },
        "cat_momo": {
            "name": "Momos & Snacks",
            "items": [
                {"item_name": "Veg Steamed Momos (8 pcs)", "price": "₹90"},
                {"item_name": "Paneer Fried Momos", "price": "₹140"},
                {"item_name": "Crispy Chicken Wings", "price": "₹150"}
            ]
        },
        "cat_drinks": {
            "name": "Cold Drinks",
            "items": [
                {"item_name": "Coca Cola (600ml)", "price": "₹55"},
                {"item_name": "Fresh Lime Soda", "price": "₹80"}
            ]
        }
    }
};


// 2. DATA RENDERING FUNCTION
document.addEventListener('DOMContentLoaded', () => {
    
    const menuContainer = document.getElementById('menu-container');
    
    // Yahan pehle loader hatao aur data load karo
    menuContainer.innerHTML = ''; 
    
    const data = HARDCODED_MENU_DATA;

    // Call the rendering function with the data and the container element
    renderMenu(data, menuContainer); // <--- Ab container ko as a parameter pass kiya ja raha hai
});


// 3. RENDER MENU FUNCTION (Fix applied here)
function renderMenu(data, container) { // <--- Container yahan receive hoga
    
    // Shop Name (Title)
    const shopName = data.shop_name || 'Shop Menu';
    
    // HTML ko container mein insert karo
    container.insertAdjacentHTML('beforeend', `<h3 class="menu-title">${shopName}</h3>`);
    container.insertAdjacentHTML('beforeend', `<div class="menu-separator"></div>`);
    
    
    // Category-wise rendering
    Object.keys(data.menu_data).forEach(categoryKey => {
        const category = data.menu_data[categoryKey];
        
        // Category Name
        container.insertAdjacentHTML('beforeend', `<div class="menu-category"><h4>${category.name}</h4></div>`);
        
        if (category.items && category.items.length > 0) {
            category.items.forEach(item => {
                // Item Name aur Price
                container.insertAdjacentHTML('beforeend', `
                    <div class="menu-item">
                        <span class="item-name">${item.item_name}</span>
                        <span class="item-price">${item.price || 'N/A'}</span>
                    </div>
                `);
            });
        }
    });
}