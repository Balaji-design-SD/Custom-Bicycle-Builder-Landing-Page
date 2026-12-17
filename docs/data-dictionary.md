# Data Dictionary — Aurora Cycles

## `AuroraCatalog` (`js/bicycle.js`)

| Entity | Fields | Notes |
| --- | --- | --- |
| `models[]` | `id`, `name`, `category`, `weight`, `material`, `description`, `basePrice` | Sample bicycle models |
| `frameSizes[]` | `name`, `price` | Frame geometry size options |
| `frameColors[]` | `name`, `price` | Monochromatic finish options |
| `drivetrains[]` | `name`, `price` | Gear/belt options |
| `wheelsets[]` | `name`, `price` | Wheelset options |
| `saddles[]` | `name`, `price` | Saddle options |
| `brakes[]` | `name`, `price` | Braking system options |
| `accessories[]` | `id`, `name`, `price` | Optional add-on accessories |

## Saved Order (`localStorage` key: `auroraCyclesOrders`)

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Generated order reference (`AUR-<timestamp>`) |
| `createdAt` | `string` | ISO-8601 timestamp |
| `model` | `object` | `{ id, name, basePrice }` |
| `configuration` | `object` | Selected options, `accessories[]`, sanitized `engraving` |
| `customer` | `object` | Sanitized `name`, `email`, `phone`, `showroom`, `notes` |
| `total` | `number` | Computed total in INR (`₹`) |
