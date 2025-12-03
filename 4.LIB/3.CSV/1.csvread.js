const csv = require('csv-parser'); // 1, 우리가 설치한 위부 모듈 npm i csv-parser

const fs = require('fs');   // 내장 모듈 (builtin 모듈)

const results = [];

fs.createReadStream('data.csv')
// fs.createReadStream('data-with-header.csv')
// fs.createReadStream('data-with-noheader.csv')
    .pipe(csv())
    .on('data', (data) => results.push(data))
    .on('end', () => {
        console.log(results);
    });