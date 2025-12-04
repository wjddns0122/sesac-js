import { v4 as uuidv4 } from 'uuid';
import { createObjectCsvWriter } from 'csv-writer';

const items = {
    "Coffee": ["Americano", "Espresso"],
    "Cake": ["Strawberry", "Vanilla", "Red Velvet"],
    "Juice": ["Watermelon", "Strawberry", "Mango"]
}

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomItem() {
  const type = pickRandom(Object.keys(items));   // Coffee / Cake / Juice
  const name = pickRandom(items[type]);          // Americano / Strawberry ...
  return { type, name };
}


function getRandomPrice() {
  const min = 2000;
  const max = 6000;
  const step = 500;

  const count = (max - min) / step + 1; // 2000~6000까지 몇 개냐
  const index = Math.floor(Math.random() * count);
  return min + index * step;
}


const csvWriter = createObjectCsvWriter({
  path: 'item.csv',
  header: [
    { id: 'id', title: 'id' },
    { id: 'name', title: 'name' },
    { id: 'type', title: 'type' },
    { id: 'unitPrice', title: 'unitPrice' },
  ]
});

const records = [];
for (let i = 0; i < 10; i++) {
  records.push({
    id: uuidv4(), 
    name: `${getRandomItem().name} ${getRandomItem().type}`,
    type: getRandomItem().type,
    unitPrice: getRandomPrice()
  });
}

csvWriter.writeRecords(records).then(() => {
  console.log("저장완료!!");
});
