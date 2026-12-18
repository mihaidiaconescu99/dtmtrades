import fs from 'fs';
import path from 'path';
import https from 'https';

const DATA_PATH = path.join(process.cwd(), 'src', 'data', 'calendar-feed.json');
const SOURCE_URL = 'https://nfs.faireconomy.media/ff_calendar_thisweek.json';

/**
 * Normalizes the Forex Factory feed to our internal schema.
 */
function normalizeData(rawItems) {
  return rawItems.map((item, index) => ({
    id: `ff-${index}`,
    title: item.title,
    country: item.country,
    date: item.date, // Assuming source is already ISO or can be parsed
    impact: item.impact, // Map impact if necessary, but FF usually matches
    forecast: item.forecast,
    previous: item.previous,
    actual: item.actual !== null ? item.actual : null
  }));
}

async function updateCalendar() {
  console.log('Fetching calendar feed...');

  https.get(SOURCE_URL, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
      try {
        const json = JSON.parse(data);
        // The feed might be an array or an object with a key,
        // adjusting based on known FF feed structures
        const items = Array.isArray(json) ? json : (json.events || []);

        if (items.length > 0) {
          const normalized = normalizeData(items);
          fs.writeFileSync(DATA_PATH, JSON.stringify(normalized, null, 2));
          console.log(`Successfully updated calendar with ${normalized.length} events.`);
        } else {
          console.log('Fetched list was empty, skipping update.');
        }
      } catch (err) {
        console.error('Error parsing or processing fetched data:', err);
      }
    });
  }).on('error', (err) => {
    console.error('Error fetching data:', err.message);
  });
}

updateCalendar();
