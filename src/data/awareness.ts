export const STAGES = [
  { id: 'catchment', name: 'Rooftop Catchment', purpose: 'The roof surface collects rain. Its material sets the runoff coefficient, so a smooth, clean roof gives more water.', cost: '₹0 (existing roof); sealing or cleaning ₹2,000–₹10,000', tip: 'Sweep leaves and bird droppings before the first rain of the season.' },
  { id: 'gutter', name: 'Gutter', purpose: 'Channels runoff from the roof edge to the downpipe. A slope of about 1:100 keeps water moving without pooling.', cost: '₹250–₹450 per metre', tip: 'Fit a wire mesh guard and clear the gutter every month in monsoon.' },
  { id: 'flush', name: 'First-Flush Diverter', purpose: 'Throws away the first 2 mm of rain, which carries dust, droppings and roof debris, so the filter and tank stay clean.', cost: '₹2,500–₹8,000', tip: 'Empty the flush chamber after every rain spell and check the ball valve.' },
  { id: 'filter', name: 'Sand–Charcoal Filter', purpose: 'Layers of gravel, sand and activated charcoal remove silt and some odour before water reaches storage.', cost: '₹4,000–₹15,000', tip: 'Backwash monthly and replace the sand and charcoal every 1–2 years.' },
  { id: 'store', name: 'Storage / Recharge Pit', purpose: 'A tank keeps water for later use. A recharge pit sends excess water into the ground to lift the water table.', cost: 'Tank ₹10–₹14 per litre; pit ₹15,000–₹60,000', tip: 'Keep tank covers closed and screen all inlets against mosquitoes.' },
]
export const CHECKLIST = [
  { phase: 'Pre-monsoon', items: ['Clean the roof and remove debris', 'Clear gutters and downpipe screens', 'Check pipe joints for leaks', 'Replace filter sand and charcoal if due', 'Flush the storage tank and inspect the cover'] },
  { phase: 'During monsoon', items: ['Empty the first-flush chamber after each spell', 'Check that the filter is not clogged', 'Look for overflow routing to the recharge pit', 'Keep the tank inlet mesh intact'] },
  { phase: 'Post-monsoon', items: ['Backwash the filter', 'Inspect the tank for sediment and algae', 'Test the recharge pit for standing water', 'Record the year’s harvest against your estimate'] },
]
export const MYTHS = [
  { myth: 'Rainwater is not safe for any use.', fact: 'With a first-flush diverter and filter, harvested water suits gardening, cleaning and flushing. Add disinfection and testing before using it for drinking.' },
  { myth: 'Only big houses can benefit.', fact: 'Even a 50 sq m roof in a 900 mm rainfall city yields roughly 38,000 litres a year at a 0.85 runoff coefficient.' },
  { myth: 'The tank will breed mosquitoes.', fact: 'Sealed covers and fine mesh on every inlet and vent stop mosquitoes from entering.' },
  { myth: 'Recharge pits damage the foundation.', fact: 'Pits are placed away from the building, normally at least 3 m, and are sized for the roof’s runoff only.' },
  { myth: 'It only works in high-rainfall cities.', fact: 'Cities like Delhi and Hyderabad still harvest tens of thousands of litres per roof, and recharge helps most where groundwater is falling.' },
]
