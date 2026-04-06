-- Seed products data
INSERT INTO products (name, description, price, voltage, capacity, category, features, in_stock) VALUES
('GE-48V Premium', 'High-performance lithium-ion battery for electric bikes with extended range and durability.', 45000, '48V', '20Ah', 'electric-bike', ARRAY['Long Range', 'Fast Charging', '2 Year Warranty', 'BMS Protection'], true),
('GE-60V Power', 'Professional grade battery for heavy-duty electric scooters and bikes.', 55000, '60V', '24Ah', 'electric-scooter', ARRAY['Heavy Duty', 'Quick Charge', '3 Year Warranty', 'Waterproof'], true),
('GE-72V Ultra', 'Ultra-high capacity battery for maximum performance and longest range.', 75000, '72V', '30Ah', 'electric-bike', ARRAY['Maximum Range', 'Premium Cells', '3 Year Warranty', 'Smart BMS'], true),
('GE-48V Standard', 'Reliable everyday battery solution for standard electric bikes.', 35000, '48V', '15Ah', 'electric-bike', ARRAY['Affordable', 'Reliable', '1 Year Warranty', 'Lightweight'], true),
('GE-60V Scooter Pro', 'Optimized battery pack designed specifically for electric scooters.', 48000, '60V', '20Ah', 'electric-scooter', ARRAY['Scooter Optimized', 'Compact Design', '2 Year Warranty', 'Fast Charging'], true),
('GE-36V Eco', 'Eco-friendly entry-level battery for light electric vehicles.', 25000, '36V', '12Ah', 'electric-bike', ARRAY['Entry Level', 'Eco-Friendly', '1 Year Warranty', 'Budget Friendly'], true);

-- Seed reviews data
INSERT INTO reviews (customer_name, location, rating, review_text, verified) VALUES
('Ahmed Khan', 'Mardan', 5, 'Bohat zabardast battery hai! Meri bike ab 80km chalti hai ek charge pe. Quality behtareen hai.', true),
('Muhammad Ali', 'Peshawar', 5, 'Green Earth ki service aur quality dono best hain. Battery 2 saal se perfectly kaam kar rahi hai.', true),
('Usman Ghani', 'Islamabad', 4, 'Acha product hai, delivery bhi time pe hui. Recommend karta hoon sabko.', true),
('Bilal Ahmad', 'Lahore', 5, 'Premium quality battery at reasonable price. Mere scooter ki performance bohat improve hui.', true),
('Tariq Mehmood', 'Karachi', 5, 'Mujhe pehle doubt tha lekin ab main bohat khush hoon. Battery ki life excellent hai.', true),
('Imran Shah', 'Rawalpindi', 4, 'Good battery, customer support bhi helpful hai. Thoda expensive hai but worth it.', true),
('Zafar Iqbal', 'Faisalabad', 5, 'Best lithium battery in Pakistan! Fast charging aur long lasting. Highly recommended.', true),
('Nasir Khan', 'Mardan', 5, 'Local service center hone ki wajah se koi tension nahi. Warranty claim bhi asaan hai.', true);
