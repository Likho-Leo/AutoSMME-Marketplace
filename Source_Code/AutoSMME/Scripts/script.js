 // Sample data
        const garages = [
            {
                id: 1,
                name: "Bayworld Auto",
                location: "Port Elizabeth",
                rating: 4.8,
                services: ["mechanical", "electrical"],
                description: "Family-owned garage serving PE for 25 years",
                price: "R450-800",
                contact: "041-585-1234",
                tags: ["Certified", "Insurance Approved", "Towing"]
            },
            {
                id: 2,
                name: "Mthatha Motors",
                location: "Mthatha",
                rating: 4.5,
                services: ["mechanical", "bodywork"],
                description: "Complete automotive solutions in Mthatha",
                price: "R350-650",
                contact: "047-532-9876",
                tags: ["24/7 Service", "Fleet Servicing"]
            },
            {
                id: 3,
                name: "East London Auto Electrical",
                location: "East London",
                rating: 4.7,
                services: ["electrical"],
                description: "Specialists in auto electrical systems",
                price: "R200-500",
                contact: "043-726-5432",
                tags: ["Diagnostic Equipment", "Battery Replacement"]
            },
            {
                id: 4,
                name: "Uitenhage Panel Beaters",
                location: "Uitenhage",
                rating: 4.6,
                services: ["bodywork"],
                description: "Professional panel beating and spray painting",
                price: "R800-2500",
                contact: "041-922-7890",
                tags: ["Insurance Claims", "Spray Booth"]
            },
            {
                id: 5,
                name: "Grahamstown Tyres & More",
                location: "Makhanda",
                rating: 4.4,
                services: ["tyres", "mechanical"],
                description: "Tyre fitment and general automotive services",
                price: "R120-400",
                contact: "046-622-3456",
                tags: ["Wheel Alignment", "Balancing"]
            },
            {
                id: 6,
                name: "Queenstown Quick Fix",
                location: "Queenstown",
                rating: 4.3,
                services: ["mechanical", "electrical"],
                description: "Fast and reliable automotive repairs",
                price: "R300-700",
                contact: "045-838-1122",
                tags: ["Same Day Service", "Mobile Repairs"]
            }
        ];

        const supplierProducts = [
            {
                id: 1,
                name: "Premium Brake Pads",
                price: "R450",
                category: "Brakes",
                stock: 45,
                supplier: "AutoParts EC"
            },
            {
                id: 2,
                name: "Synthetic Engine Oil 5L",
                price: "R280",
                category: "Fluids",
                stock: 120,
                supplier: "AutoParts EC"
            },
            {
                id: 3,
                name: "Car Battery 12V 70Ah",
                price: "R1,200",
                category: "Electrical",
                stock: 25,
                supplier: "AutoParts EC"
            },
            {
                id: 4,
                name: "Air Filter Set",
                price: "R180",
                category: "Filters",
                stock: 60,
                supplier: "AutoParts EC"
            }
        ];

        let currentFilter = 'all';

        function showSection(section) {
            // Hide all sections
            document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
            document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
            
            // Show selected section
            document.getElementById(section).classList.add('active');
            event.target.classList.add('active');
            
            // Load appropriate content
            if (section === 'customer') {
                loadGarages();
            } else if (section === 'supplier') {
                loadSupplierProducts();
            }
        }

        function loadGarages() {
            const container = document.getElementById('garageCards');
            const filteredGarages = currentFilter === 'all' 
                ? garages 
                : garages.filter(garage => garage.services.includes(currentFilter));
            
            container.innerHTML = filteredGarages.map(garage => `
                <div class="card">
                    <div class="card-header">
                        <div>
                            <h3>${garage.name}</h3>
                            <div class="location-badge">${garage.location}</div>
                        </div>
                        <div class="rating">★ ${garage.rating}</div>
                    </div>
                    <div class="card-info">
                        <p>${garage.description}</p>
                        <p><strong>Services:</strong> ${garage.price}</p>
                        <p><i class="fas fa-phone"></i> ${garage.contact}</p>
                    </div>
                    <div class="card-tags">
                        ${garage.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                    <div class="card-actions">
                        <button class="btn btn-primary" onclick="showModal('bookingModal')">Book Now</button>
                        <button class="btn btn-secondary">View Profile</button>
                        <button class="btn btn-secondary">Call</button>
                    </div>
                </div>
            `).join('');
        }

        function loadSupplierProducts() {
            const container = document.getElementById('supplierProducts');
            container.innerHTML = supplierProducts.map(product => `
                <div class="card">
                    <div class="card-header">
                        <h3>${product.name}</h3>
                        <div class="price-tag">${product.price}</div>
                    </div>
                    <div class="card-info">
                        <p><strong>Category:</strong> ${product.category}</p>
                        <p><strong>Stock:</strong> ${product.stock} units</p>
                    </div>
                    <div class="card-actions">
                        <button class="btn btn-primary">Edit Product</button>
                        <button class="btn btn-secondary">View Orders</button>
                    </div>
                </div>
            `).join('');
        }

        function filterServices(filter) {
            currentFilter = filter;
            
            // Update filter buttons
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');
            
            loadGarages();
        }

        function performSearch() {
            const query = document.getElementById('searchInput').value.toLowerCase();
            const container = document.getElementById('garageCards');
            
            const filteredGarages = garages.filter(garage => 
                garage.name.toLowerCase().includes(query) ||
                garage.location.toLowerCase().includes(query) ||
                garage.description.toLowerCase().includes(query)
            );
            
            container.innerHTML = filteredGarages.map(garage => `
                <div class="card">
                    <div class="card-header">
                        <div>
                            <h3>${garage.name}</h3>
                            <div class="location-badge">${garage.location}</div>
                        </div>
                        <div class="rating">★ ${garage.rating}</div>
                    </div>
                    <div class="card-info">
                        <p>${garage.description}</p>
                        <p><strong>Services:</strong> ${garage.price}</p>
                        <p><i class="fas fa-phone"></i> ${garage.contact}</p>
                    </div>
                    <div class="card-tags">
                        ${garage.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                    <div class="card-actions">
                        <button class="btn btn-primary" onclick="showModal('bookingModal')">Book Now</button>
                        <button class="btn btn-secondary">View Profile</button>
                        <button class="btn btn-secondary">Call</button>
                    </div>
                </div>
            `).join('');
        }

        function showModal(modalId) {
            // Map modal names to actual modal IDs
            const modalMap = {
                'editProfile': 'bookingModal',
                'orderParts': 'orderPartsModal',
                'addProduct': 'bookingModal',
                'bookingModal': 'bookingModal'
            };
            
            const actualModalId = modalMap[modalId] || modalId;
            document.getElementById(actualModalId).style.display = 'block';
        }

        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
        }

        // Close modal when clicking outside
        window.onclick = function(event) {
            if (event.target.classList.contains('modal')) {
                event.target.style.display = 'none';
            }
        }

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            loadGarages();
        });