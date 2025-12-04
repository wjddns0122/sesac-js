import { v4 as uuidv4 } from 'uuid';
import { createObjectCsvWriter } from 'csv-writer';

function generateRandomTime() {
    // 1 ~ 12월
    const month = Math.floor(Math.random() * 12) + 1;
    let day;

    if ([1, 3, 5, 7, 8, 10, 12].includes(month)) {
        day = Math.floor(Math.random() * 31) + 1;  // 1~31
    } else if ([4, 6, 9, 11].includes(month)) {
        day = Math.floor(Math.random() * 30) + 1;  // 1~30
    } else {
        day = Math.floor(Math.random() * 28) + 1;  // 1~28 (2월)
    }

    const hours = Math.floor(Math.random() * 24);      // 0~23
    const minutes = Math.floor(Math.random() * 60);    // 0~59
    const seconds = Math.floor(Math.random() * 60);    // 0~59

    
    const mm = String(month).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    const hh = String(hours).padStart(2, '0');
    const mi = String(minutes).padStart(2, '0');
    const ss = String(seconds).padStart(2, '0');

    return `2023-${mm}-${dd} ${hh}:${mi}:${ss}`;
}

const csvWriter = createObjectCsvWriter({
  path: 'order.csv',
  header: [
    { id: 'id', title: 'id' },
    { id: 'orderAt', title: 'orderAt' },
    { id: 'storeId', title: 'storeId' },
    { id: 'userId', title: 'userId' },
  ]
});

const records = [];
for (let i = 0; i < 10; i++) {
  records.push({
    id: uuidv4(), 
    orderAt: generateRandomTime(),
    storeId: uuidv4(),
    userId: uuidv4()
  });
}


csvWriter.writeRecords(records).then(() => {
  console.log("저장완료!!");
});
