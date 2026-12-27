export interface Policy {
  id: string; city: string; authority: string; state: string
  mandatory: string; incentive: string | null; penalty: string | null
}
export const POLICIES: Policy[] = [
  { id: 'blr', city: 'Bengaluru', authority: 'BWSSB', state: 'Karnataka', mandatory: 'Sites of 2,400 sq ft and above (existing) and 1,200 sq ft and above (new buildings)', incentive: 'Property-tax rebate for compliant buildings, at the rate notified by the civic body', penalty: 'Monthly penalty added to the water bill until a system is installed' },
  { id: 'maa', city: 'Chennai', authority: 'CMWSSB', state: 'Tamil Nadu', mandatory: 'All buildings, irrespective of plot size (state rules from 2003)', incentive: 'Free technical help-desk and model designs from the water board', penalty: 'Non-compliance can lead to disconnection of water and sewer services' },
  { id: 'bom', city: 'Mumbai', authority: 'BMC', state: 'Maharashtra', mandatory: 'New buildings on plots of 1,000 sq m and above under the Development Control rules', incentive: 'Property-tax rebate for housing societies that adopt RWH, as notified by BMC', penalty: 'Occupation certificate can be withheld for non-compliant projects' },
  { id: 'del', city: 'Delhi', authority: 'Delhi Jal Board', state: 'Delhi', mandatory: 'Plots of 100 sq m and above under the Unified Building Bye-Laws', incentive: 'Rebate on water bill for buildings with a working RWH system', penalty: 'Penalty added to the water bill for non-compliant buildings' },
  { id: 'hyd', city: 'Hyderabad', authority: 'GHMC / HMWSSB', state: 'Telangana', mandatory: 'New buildings on plots of 200 sq m and above under the Hyderabad building rules', incentive: 'Property-tax rebate for buildings with RWH structures', penalty: 'Building-permission conditions and fines for non-compliance' },
  { id: 'pnq', city: 'Pune', authority: 'PMC', state: 'Maharashtra', mandatory: 'New buildings above the plot-size threshold in the Unified DCPR; check your zone', incentive: 'Property-tax rebate for housing societies with RWH, as notified by PMC', penalty: 'Occupancy-certificate conditions apply' },
  { id: 'ccu', city: 'Kolkata', authority: 'KMC', state: 'West Bengal', mandatory: 'Larger new buildings under KMC building rules; confirm the threshold for your plot', incentive: null, penalty: 'Sanction and completion conditions apply' },
  { id: 'cok', city: 'Kochi', authority: 'Kochi Corporation', state: 'Kerala', mandatory: 'New buildings above a notified built-up area under the Kerala Municipality Building Rules', incentive: null, penalty: 'Completion-certificate conditions apply' },
]
