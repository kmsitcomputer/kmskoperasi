# Navigation Map

The local prototype uses the surface selector for Landing, ERP, Super Admin, Tenant, Member, and Mobile. Each surface exposes groups and registered pages from `prototype/data.js`; selecting a submenu updates the rendered view. This is a registered navigation map, not evidence that all destinations have bespoke screens.

| Surface | Navigation groups | Entry count |
|---|---|---:|
| Landing | Public landing | 1 |
| ERP | 30 business modules | 215 |
| Super Admin | Platform | 21 |
| Tenant | Organization | 14 |
| Member | Member portal | 17 |
| Mobile | Universal application | 20 |

The ERP count here includes only the 30 `ERP` groups. Landing is rendered as a special route and is not included in `prototype-coverage.json`; total registered views in the V2 inventory remains 287, plus the special Landing view. The link to the preserved Qwen baseline is available in the Landing surface and the design hub.
