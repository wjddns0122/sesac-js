import { v4 as uuidv4 } from 'uuid';
import { createObjectCsvWriter } from 'csv-writer';

const names = ["김민재", "이서연", "박지후", "최유진", "정하늘", "한지민", "오승현", "유다은", "장우석", "조윤아", "신태윤", "임채원", "권도윤", "문서현", "배지호", "양수빈", "홍가현", "노윤석", "서예린", "하준영"];

const cityGuMap = {
  '서울시': ['강남구', '서초구', '송파구', '마포구'],
  '부산시': ['해운대구', '수영구', '남구'],
  '대구시': ['수성구', '달서구'],
};

function generateName() {
  const index = Math.floor(Math.random() * names.length);
  return names[index];
}

function generateGender() {
  return Math.random() < 0.5 ? "남성" : "여성";
}

function generateAge() {
  return Math.floor(Math.random() * 60) + 1; // 1 ~ 60
}

function generateBirthdate() {
  const year = Math.floor(Math.random() * (2024 - 1950 + 1)) + 1950; // 1950 ~ 2024
  const month = Math.floor(Math.random() * 12) + 1;
  const day = Math.floor(Math.random() * 28) + 1;

  const mm = String(month).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}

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

const csvWriter = createObjectCsvWriter({
  path: 'user.csv',
  header: [
    { id: 'id', title: 'id' },
    { id: 'name', title: 'name' },
    { id: 'age', title: 'age' },       
    { id: 'gender', title: 'gender' },
    { id: 'birthdate', title: 'birthdate' },
    { id: 'address', title: 'address' },
  ]
});


const records = [];
for (let i = 0; i < 10; i++) {
  records.push({
    id: uuidv4(), 
    name: generateName(),
    age: generateAge(),
    gender: generateGender(),
    birthdate: generateBirthdate(),
    address: getRandomAddress(),
  });
}

csvWriter.writeRecords(records).then(() => {
  console.log("저장완료!!");
});
