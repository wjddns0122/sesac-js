import { v4 as uuidv4 } from 'uuid';
import { createObjectCsvWriter } from 'csv-writer';

const coffeeshops = ["스타벅스", "커피빈", "투썸", "이디야"];
const regions = ["홍대", "송파", "강서", "신촌", "마포", "잠실"]

const cityGuMap = {
  '서울시': ['강남구', '서초구', '송파구', '마포구'],
  '부산시': ['해운대구', '수영구', '남구'],
  '대구시': ['수성구', '달서구'],
};

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomAddress() {
  const city = pickRandom(Object.keys(cityGuMap));
  const gu = pickRandom(cityGuMap[city]);
  const road = Math.floor(Math.random() * 99) + 1;
  const roadNumber = Math.floor(Math.random() * 99) + 1;
  return `${city} ${gu} ${road}로 ${roadNumber}`;
}


function getRandomShop() {
    const coffeeshop = coffeeshops[Math.floor(Math.random() * coffeeshops.length)];
    const ho = Math.floor(Math.random() * 9) + 1; // 1 ~ 9호점
    const region = regions[Math.floor(Math.random() * regions.length)];
    const name = `${coffeeshop} ${region}${ho}호점`
    return {name, coffeeshop}
}

const csvWriter = createObjectCsvWriter({
  path: 'store.csv',
  header: [
    { id: 'id', title: 'id' },
    { id: 'type', title: 'type' },
    { id: 'name', title: 'name' },
    { id: 'address', title: 'address' },
  ]
});

const records = [];
for (let i = 0; i < 10; i++) {
  records.push({
    id: uuidv4(), 
    type: getRandomShop().name,
    name: getRandomShop().coffeeshop,
    address: getRandomAddress(),
  });
}

csvWriter.writeRecords(records).then(() => {
  console.log("저장완료!!");
});
