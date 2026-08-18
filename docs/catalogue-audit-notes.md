# Initial catalogue findings

Source: `/home/ubuntu/upload/gpm-complete-catalogue(1).pdf`

## Observed structure from pages 1-5

The PDF is a 64-page scanned catalogue titled **Bearing & Bushing Range** from **GPM Gear Pump Manufacturing**.

The table of contents shows the following key sections and starting pages:

| Section | Start page |
|---|---:|
| Features | 4 |
| Quick Reference | 6 |
| Fasteners | 9 |
| Pump & Motor Specifications | 10 |
| Pump & Motor Dimensions | 12 |
| Pump Builder | 14 |
| Series 110 / 112 | 16 |
| Series 120 | 19 |
| Series 125 | 23 |
| Series 130 / 131 | 26 |
| Series 150 / 151 | 30 |
| Series 175 / 176 | 34 |
| Series 215 | 38 |
| Series 230 | 43 |
| Series 250 | 47 |
| Series 265 | 51 |
| Pump Identification | 55 |
| Porting | 56 |
| Torque Settings | 58 |
| PTO Truck Pumps | 60 |
| PTO Gear Pumps | 62 |
| PTO Dump Pumps | 63 |

## Important classification cues from page 5

The catalogue explicitly divides product families into **Bearing** and **Bushing** ranges for PL-factor / shaft-type limits.

### Bearing series visible on page 5

- 120
- 130 / 131
- 150 / 151
- 176

### Bushing series visible on page 5

- 215
- 230
- 250
- 265

This implies the application’s current series classification should be checked carefully, especially for any series not aligned with these catalogue groupings.

## Findings from pages 6-10

### Quick Reference tables

Pages 6-9 contain a series-by-series **Quick Reference** parts matrix, with columns for series:

- 120
n- 125
- 131
- 151
- 176
- 215
- 230
- 250
- 265

The matrix appears to index standardized part codes across categories such as:

- key and shaft variants
n- port and adaptor items
- housings and gear sets
- seals, seal kits, retaining rings, clips, and bearings/bushes
- studs, bolts, washers, and nuts
- valves and check valves

This is likely the most authoritative source for **part numbers by series**, and it should be used to validate any BOM tables or lookup data already in the app.

### Fasteners table

Page 9 includes a **Fasteners** table showing bolt lengths and thread standards by series and gear-width code. This may support precise BOM or assembly data for each series.

### Pump & Motor Specifications

Page 10 starts the **Bearing Range Pump & Motor Specifications** section. The visible series on this page are:

- 120
- 125
- 130 / 131
- 150 / 151
- 175 / 176

The specification grid includes code-based columns and rows for:

- gear housing width
- displacement in cc/rev and cu in/rev
- maximum pressure
- maximum speed
- pump weight
- additional gear set weight

These pages will be needed to normalize model-level technical data and to ensure the application maps series and displacement codes correctly.

## Series 110/112 findings from pages 16-18

Pages 16-18 show an exploded assembly and a detailed parts list for **Series 110 / 112**. The parts list is organized by component category letters **A through X**, including integral gear sets, gear housings, SEC shaft-end covers, PEC port-end covers, thrust plates, bearings, seals, final seals, O-rings, spacers, keys, snap rings, bolts/studs/nuts/washers, general parts, and miscellaneous small parts.

Each row distinguishes at least the following identifiers and metadata: **GPM unique number, description, factory number, part number, reference, and used-in series**. The current Hydra-IQv2 dataset does not contain a Series 110 or Series 112 series record, so these catalogue families are currently missing from the app and should not be silently merged into another series.

The catalogue’s use-in column also distinguishes 110-specific, 112-specific, and common parts. This means a future BOM model must support applicability rather than assigning every part to every pump model in a family.

## Supported-series update scope

The follow-up update intentionally excludes Series 110 and 112. Only the nine series already represented by the UI are in scope: 120, 125, 131, 151, 176, 215, 230, 250, and 265.

Series 265 pages 52–54 confirm that its supported BOM is organized into integral gear sets, continental gear sets, gear housings, shaft-end covers, port-end covers, bearing carriers, thrust plates, thrust-plate seals, connecting shafts, continental shafts, bearings/bushes, seals, retainers, dowel pins, spacers, keys, snap rings, fasteners, and general parts. These rows include distinct GPM unique numbers, factory numbers, catalogue part numbers, and reference codes; the existing app’s generic `A-265-??` style values are not authoritative.
