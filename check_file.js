import fs from 'node:fs';
import path from 'node:path';

const filePath = path.join(process.cwd(), 'src', 'data', 'calendar-feed.json');
try {
  const fileData = fs.readFileSync(filePath, 'utf8');
  console.log('File read successfully');
  console.log('Content length:', fileData.length);
  const data = JSON.parse(fileData);
  console.log('JSON parsed successfully. First item:', data[0]);
} catch (err) {
  console.error('Error:', err.message);
}
