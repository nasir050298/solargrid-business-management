export const users = [
  { id: 'u1', name: 'Ariana Rahman', role: 'Admin', email: 'admin@solargrid.ai', password: 'password123' },
  { id: 'u2', name: 'Daniel Lee', role: 'Sales Manager', email: 'sales@solargrid.ai', password: 'password123' },
  { id: 'u3', name: 'Rafiq Hasan', role: 'Technician', email: 'tech@solargrid.ai', password: 'password123' }
];

export const stats = {
  monthlyRevenue: 128500,
  activeOrders: 42,
  pendingInstallations: 16,
  warrantyTickets: 9,
  inventoryValue: 385000,
  dealers: 28,
  customers: 430,
  conversionRate: 34
};

export const products = [
  { id: 'p1', name: '5kW Hybrid Solar Inverter', category: 'Inverter', stock: 34, price: 780, status: 'In Stock' },
  { id: 'p2', name: '550W Mono PERC Solar Panel', category: 'Solar Panel', stock: 420, price: 145, status: 'In Stock' },
  { id: 'p3', name: '51.2V 100Ah LiFePO4 Battery', category: 'Battery', stock: 18, price: 1160, status: 'Low Stock' },
  { id: 'p4', name: 'PV Combiner Box 4 String', category: 'Protection', stock: 61, price: 95, status: 'In Stock' },
  { id: 'p5', name: 'Solar Mounting Rail Kit', category: 'Structure', stock: 125, price: 38, status: 'In Stock' }
];

export const orders = [
  { id: 'SO-1001', customer: 'GreenMart Super Shop', system: '20kW Commercial Hybrid', amount: 23500, stage: 'Installation Scheduled', date: '2026-05-12' },
  { id: 'SO-1002', customer: 'Rahman Residence', system: '6kW Home Solar', amount: 7850, stage: 'Quotation Approved', date: '2026-05-14' },
  { id: 'SO-1003', customer: 'North Agro Farm', system: '12kW Irrigation Solar', amount: 14200, stage: 'Payment Pending', date: '2026-05-15' },
  { id: 'SO-1004', customer: 'City Clinic', system: '10kW Backup Solar', amount: 12600, stage: 'Completed', date: '2026-05-16' }
];

export const dealers = [
  { id: 'd1', name: 'BD Power Station Trading', region: 'Dhaka', monthlySales: 68000, status: 'Gold Partner' },
  { id: 'd2', name: 'SunVolt Distribution', region: 'Chattogram', monthlySales: 42000, status: 'Silver Partner' },
  { id: 'd3', name: 'EcoGrid Solutions', region: 'Rajshahi', monthlySales: 31000, status: 'Authorized Dealer' },
  { id: 'd4', name: 'BrightRoof Solar', region: 'Sylhet', monthlySales: 27500, status: 'Authorized Dealer' }
];

export const serviceTickets = [
  { id: 'ST-221', customer: 'Rahman Residence', issue: 'Battery backup time low', priority: 'Medium', assignedTo: 'Rafiq Hasan', status: 'Open' },
  { id: 'ST-222', customer: 'GreenMart Super Shop', issue: 'Inverter warning alarm', priority: 'High', assignedTo: 'Mina Akter', status: 'In Progress' },
  { id: 'ST-223', customer: 'North Agro Farm', issue: 'Panel cleaning request', priority: 'Low', assignedTo: 'Rafiq Hasan', status: 'Scheduled' }
];

export const installations = [
  { id: 'INS-501', customer: 'GreenMart Super Shop', location: 'Dhaka', date: '2026-05-20', technician: 'Rafiq Hasan', status: 'Scheduled' },
  { id: 'INS-502', customer: 'Rahman Residence', location: 'Gazipur', date: '2026-05-22', technician: 'Mina Akter', status: 'Site Survey' },
  { id: 'INS-503', customer: 'City Clinic', location: 'Narayanganj', date: '2026-05-18', technician: 'Rafiq Hasan', status: 'Completed' }
];

export const revenue = [
  { month: 'Jan', sales: 62000, service: 8000 },
  { month: 'Feb', sales: 74000, service: 9000 },
  { month: 'Mar', sales: 81000, service: 12000 },
  { month: 'Apr', sales: 96500, service: 13500 },
  { month: 'May', sales: 128500, service: 16000 }
];

export const quotationPackages = [
  { type: 'Home 3kW', panels: 6, inverter: '3kW Hybrid', battery: '5kWh optional', estimated: 4200 },
  { type: 'Home 6kW', panels: 12, inverter: '6kW Hybrid', battery: '10kWh optional', estimated: 7900 },
  { type: 'Commercial 20kW', panels: 38, inverter: '20kW Three Phase', battery: 'Optional', estimated: 23500 },
  { type: 'Irrigation 12kW', panels: 24, inverter: 'Solar Pump Inverter', battery: 'Not required', estimated: 14200 }
];
