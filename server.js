
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

const projects = [{'mo_id': 'P001', 'equipment': 'Steam Turbine Rotor', 'scope': 'Full Inspection', 'priority': 'High', 'status': 'Planning', 'nextAction': 'Engineering', 'progress': 15}, {'mo_id': 'P002', 'equipment': 'Compressor Bundle', 'scope': 'Blades Replacement', 'priority': 'Medium', 'status': 'Engineering', 'nextAction': 'QA/QC [QCP]', 'progress': 25}, {'mo_id': 'P003', 'equipment': 'LP Rotor', 'scope': 'De-Blading & Re-Blading', 'priority': 'High', 'status': 'Machine Shop', 'nextAction': 'Blades', 'progress': 40}, {'mo_id': 'P004', 'equipment': 'HP Rotor', 'scope': 'Welding & Heat Treatment', 'priority': 'High', 'status': 'Service Workshop', 'nextAction': 'Inspection', 'progress': 55}, {'mo_id': 'P005', 'equipment': 'Turbine Blades', 'scope': 'Manufacturing', 'priority': 'Low', 'status': 'Blades', 'nextAction': 'QA/QC [QCP]', 'progress': 20}, {'mo_id': 'P006', 'equipment': 'Rotor Bundle', 'scope': 'Balancing', 'priority': 'Medium', 'status': 'Inspection', 'nextAction': 'Machine Shop', 'progress': 65}, {'mo_id': 'P007', 'equipment': 'Steam Turbine Casing', 'scope': 'Cleaning & Machining', 'priority': 'Low', 'status': 'Service Workshop', 'nextAction': 'Deliver to client', 'progress': 80}, {'mo_id': 'P008', 'equipment': 'Compressor Rotor', 'scope': 'Full Overhaul', 'priority': 'High', 'status': 'Planning', 'nextAction': 'Engineering', 'progress': 10}, {'mo_id': 'P009', 'equipment': 'Blade Row', 'scope': 'Repair & Re-Blade', 'priority': 'Medium', 'status': 'Blades/Machine Shop', 'nextAction': 'QA/QC [QCP]', 'progress': 35}, {'mo_id': 'P010', 'equipment': 'LP Bundle', 'scope': 'NDT Inspection', 'priority': 'High', 'status': 'Inspection', 'nextAction': 'Machine Shop', 'progress': 50}];

app.get('/api/projects', (req, res) => {
  res.json(projects);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
