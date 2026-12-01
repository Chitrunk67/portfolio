// ภารกิจ 1: ตัวแปรและชนิดข้อมูล
const nickname = "บีน";
const level = 5;
const likeCoding = true;
console.log(
    `ภารกิจ 1: ${nickname} ชั้น ม.${level}`,
    `ชอบเขียนโค้ด: ${likeCoding}`
);
console.log(
    "ภารกิจ 1: ",
    typeof nickname, typeof level, typeof likeCoding
);

// ภารกิจ 2: ฟังก์ชันคิดราคา
function calcTotal(price, qty) {
  return price * qty;
}
const shirtTotal = calcTotal(2500, 8);
console.log("ภารกิจ 2: เสื้อ TSS 8 ตัว", shirtTotal, "บาท");

// ภารกิจ 3: ฟังก์ชันตัดเกรดด้วย if / else
function calcGrade(score) {
  if (score >= 8) {
    return "ดีมาก";
  } else if (score >= 5) {
    return "ผ่าน";
  } else {
    return "ต้องฝึกเพิ่ม";
  }
}

console.log(
  "ภารกิจ 3:", calcGrade(8), calcGrade(5), calcGrade(4)
);

// ภารกิจ 4: Array ของสิ่งที่ชอบ
const favorites = [
  "เล่นบาส",
  "ดูอนิเมะ",
  "ฟังเพลง"
];
favorites.push("เล่นเกม");
for (const item of favorites) {
  console.log("ภารกิจ 4: ชอบ", item);
}
const favCount = favorites.length;
console.log("ภารกิจ 4: ทั้งหมด", favCount, "อย่าง");

// ภารกิจ 5: Object แนะนำตัว + Array ของ Object
const me = {
  name: nickname,
  level: level,
  skills: ["Python", "HTML", "CSS", "JavaScript"]
};
const skillCount = me.skills.length;
console.log(
  `ภารกิจ 5: ${me.name} มีทักษะ ${skillCount} อย่าง`
);

const friends = [
  { name: "เจมส์", score: 10 },
  { name: "ปอนด์", score: 7 },
  { name: "พีท", score: 2 }
];

for (const friend of friends) {
  const grade = calcGrade(friend.score);
  console.log("ภารกิจ 5:", friend.name, grade);
}