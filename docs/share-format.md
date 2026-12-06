# Share format

LineOfSight shares a place as plain text, so it travels through any chat app, SMS or email.
The receiving app reads the `lineofsight://` line. Everything else is there for people to read.

## Example

```
📍 Lookout on the hill
6.932315, 79.855947 · 50 m
Open in LineOfSight:
lineofsight://add?v=1&lat=6.932315&lon=79.855947&acc=6&name=Lookout+on+the+hill&icon=flag&alt=50.0
```

## Parameters

| Key    | Required | Meaning |
|--------|----------|---------|
| `v`    | yes | Format version. Currently `1`. |
| `lat`  | yes | Latitude in decimal degrees, −90 to 90. |
| `lon`  | yes | Longitude in decimal degrees, −180 to 180. |
| `acc`  | no  | Accuracy of the saved fix in metres. Defaults to 10. |
| `name` | no  | Place name, URL-encoded, up to 60 characters. Defaults to "Shared place". |
| `icon` | no  | One of the built-in icon names (`pin`, `car`, `home`, `shop`, `flag`, `heart`, `star`, `camera`, `water`, `anchor`, `sun`, `sunset`, `moon`, `umbrella`, `plane`, `bus`, `compass`, `target`, `globe`, `route`, `map`). Unknown names fall back to `pin`. |
| `alt`  | no  | Height above sea level in metres, if the phone reported one. |
| `note` | no  | Reminder note, URL-encoded, up to 500 characters. |

Photos and custom icons are never shared. They stay on the phone that saved them.

## What the reader accepts

1. A `lineofsight://add?...` link anywhere in the text.
2. The older `waypoint://add?...` scheme from early test builds.
3. A plain coordinate pair such as `6.9323, 79.8559` (at least three decimal places). It is saved as "Shared place".

Older icon names are mapped to the nearest current icon: `tent` → `moon`, `tree` → `sun`, `mountain` → `flag`, `bike` → `route`, `food` → `shop`.
