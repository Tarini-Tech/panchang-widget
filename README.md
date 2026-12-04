# Tarini Panchang Widget

A free, embeddable daily panchang for your website: today's tithi (with paksha), nakshatra,
yoga and karana, sunrise and sunset, Abhijit Muhurat and Rahu Kaal for a city, in English or
Hindi. It updates by itself every day and moves to the next tithi or nakshatra at the exact
minute it changes.

The panchang is computed by [Tarini](https://tarini.app) with the Swiss Ephemeris, on each
city's own clock and from its own sunrise.

## Add it to your page

Paste this where the panchang should appear:

```html
<div data-tarini-panchang>
  <a href="https://tarini.app/aaj-ka-panchang">Today's panchang by Tarini</a>
</div>
<script src="https://tarini.app/widget.js" async></script>
```

That is all. With no city set, each visitor sees the panchang for the city on their own
timezone: a visitor in New York sees New York, a visitor in India sees Delhi.

To always show one city, name it the way you would write it:

```html
<div data-tarini-panchang data-city="New York">
  <a href="https://tarini.app/aaj-ka-panchang?city=new-york">Today's panchang for New York by Tarini</a>
</div>
<script src="https://tarini.app/widget.js" async></script>
```

The widget appears above the link. Keep the link: it is what shows if the widget cannot load,
and it is the credit.

| Attribute | Values | Default |
|---|---|---|
| `data-city` | a city name (`New York`, `Mumbai`, `मुंबई`, `Bombay`) | the visitor's own city, by timezone |
| `data-lang` | `en` or `hi` | `en` |
| `data-theme` | `light` or `dark` | follows the visitor's system setting |

Several widgets on one page need only one `<script>` tag.

## Cities

The panchang is published daily for these cities:

India: Delhi, Mumbai, Bangalore, Kolkata, Chennai, Hyderabad, Pune, Ahmedabad, Jaipur, Lucknow,
Surat, Kanpur, Nagpur, Indore, Bhopal, Patna, Chandigarh, Coimbatore, Visakhapatnam, Kochi,
Bhubaneswar, Varanasi, Ujjain, Haridwar, Tirupati, Puri

Abroad: New York, Toronto, London, Dubai, Singapore, Sydney

Name another city and the widget shows the nearest of these, and says which one it shows.
A city abroad shows the panchang on its own clock: in New York, the day changes at New York's
sunrise, not India's. The full list is at
[tarini.app/widget/cities.json](https://tarini.app/widget/cities.json).

## Privacy

The widget sets no cookies, runs no analytics or tracking, and loads nothing but its own page,
one stylesheet, one script and one small JSON file from tarini.app.

## More from Tarini

- [Today's panchang](https://tarini.app/aaj-ka-panchang) for any city, with choghadiya and
  every muhurat window of the day
- [Personal muhurat reports](https://tarini.app/find-muhurat) for weddings, griha pravesh,
  vehicle purchase, naming and other life events, worked out from your own kundali
- [The Tarini blog](https://tarini.app/blog) on panchang, muhurat and Vedic tradition
- [हिंदी में आज का पंचांग](https://tarini.app/hi/aaj-ka-panchang)

## Licence

The loader script in this repository (`widget.js`) is MIT licensed. The panchang data is served
by tarini.app and is free to display through this widget.
