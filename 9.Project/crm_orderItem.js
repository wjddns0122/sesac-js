import fs from 'fs';
import csv from 'csv-parser';
import { createObjectCsvWriter } from 'csv-writer';

const results = [];

fs.createReadStream('9.Project/order.csv')
  .pipe(csv()) 
  .on('data', (data) => {
    results.push(data);
  })
  .on('end', () => {
    const simpleResults = results.map((row) => ({
        id: row.id,
        storeId: row.storeId,  
        userId: row.userId,
    }));


    const csvWriter = createObjectCsvWriter({
      path: 'orderitem.csv', // 새로 만들 파일 이름
      header: [
        { id: 'id', title: 'id' },
        { id: 'stordId', title: 'stordId' },
        { id: 'userId', title: 'userId' },
      ],
    });

    csvWriter.writeRecords(simpleResults).then(() => {
      console.log('저장완료!!');
    });
  });
