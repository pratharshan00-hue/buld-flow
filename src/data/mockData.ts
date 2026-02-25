export const projects = [
  { id: '1', name: 'Downtown Highrise', status: 'In Progress', progress: 65, budget: 12000000, spent: 7500000, startDate: '2023-01-15', endDate: '2024-12-01', manager: 'Sarah Jenkins' },
  { id: '2', name: 'Riverside Apartments', status: 'Planning', progress: 15, budget: 8500000, spent: 1200000, startDate: '2023-06-01', endDate: '2025-03-15', manager: 'Mike Chen' },
  { id: '3', name: 'Tech Park Phase 2', status: 'Delayed', progress: 42, budget: 25000000, spent: 11000000, startDate: '2022-11-01', endDate: '2024-08-30', manager: 'David Miller' },
  { id: '4', name: 'City Library Renovation', status: 'Completed', progress: 100, budget: 3200000, spent: 3150000, startDate: '2022-03-10', endDate: '2023-09-20', manager: 'Elena Rodriguez' },
];

export const tasks = [
  { id: '1', projectId: '1', title: 'Foundation Pouring', status: 'Completed', assignee: 'John Doe', dueDate: '2023-03-15', priority: 'High' },
  { id: '2', projectId: '1', title: 'Steel Framing', status: 'In Progress', assignee: 'Jane Smith', dueDate: '2023-08-01', priority: 'High' },
  { id: '3', projectId: '2', title: 'Permit Approval', status: 'Pending', assignee: 'Mike Chen', dueDate: '2023-07-15', priority: 'Critical' },
  { id: '4', projectId: '3', title: 'Electrical Wiring', status: 'Delayed', assignee: 'Alex Johnson', dueDate: '2023-09-10', priority: 'Medium' },
  { id: '5', projectId: '1', title: 'Plumbing Rough-in', status: 'Pending', assignee: 'Sam Wilson', dueDate: '2023-10-05', priority: 'Medium' },
];

export const team = [
  { id: '1', name: 'Sarah Jenkins', role: 'Project Manager', email: 'sarah.j@buildco.com', phone: '(555) 123-4567', activeProjects: 2 },
  { id: '2', name: 'Mike Chen', role: 'Site Superintendent', email: 'mike.c@buildco.com', phone: '(555) 234-5678', activeProjects: 1 },
  { id: '3', name: 'David Miller', role: 'Project Manager', email: 'david.m@buildco.com', phone: '(555) 345-6789', activeProjects: 1 },
  { id: '4', name: 'Elena Rodriguez', role: 'Architect', email: 'elena.r@buildco.com', phone: '(555) 456-7890', activeProjects: 3 },
  { id: '5', name: 'John Doe', role: 'Foreman', email: 'john.d@buildco.com', phone: '(555) 567-8901', activeProjects: 1 },
];

export const budgetData = [
  { month: 'Jan', planned: 500000, actual: 480000 },
  { month: 'Feb', planned: 600000, actual: 620000 },
  { month: 'Mar', planned: 750000, actual: 710000 },
  { month: 'Apr', planned: 800000, actual: 850000 },
  { month: 'May', planned: 900000, actual: 880000 },
  { month: 'Jun', planned: 1000000, actual: 1050000 },
  { month: 'Jul', planned: 1100000, actual: 1150000 },
];
