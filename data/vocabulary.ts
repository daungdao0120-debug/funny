
import { Word, Category } from '../types';

export const VOCABULARY: Word[] = [
  // Animals (10)
  { id: 'a1', word: 'Cat', translation: 'แมว', category: Category.ANIMALS, imageUrl: 'https://picsum.photos/seed/cat/400/400' },
  { id: 'a2', word: 'Dog', translation: 'สุนัข', category: Category.ANIMALS, imageUrl: 'https://picsum.photos/seed/dog/400/400' },
  { id: 'a3', word: 'Bird', translation: 'นก', category: Category.ANIMALS, imageUrl: 'https://picsum.photos/seed/bird/400/400' },
  { id: 'a4', word: 'Fish', translation: 'ปลา', category: Category.ANIMALS, imageUrl: 'https://picsum.photos/seed/fish/400/400' },
  { id: 'a5', word: 'Lion', translation: 'สิงโต', category: Category.ANIMALS, imageUrl: 'https://picsum.photos/seed/lion/400/400' },
  { id: 'a6', word: 'Rabbit', translation: 'กระต่าย', category: Category.ANIMALS, imageUrl: 'https://picsum.photos/seed/rabbit/400/400' },
  { id: 'a7', word: 'Pig', translation: 'หมู', category: Category.ANIMALS, imageUrl: 'https://picsum.photos/seed/pig/400/400' },
  { id: 'a8', word: 'Cow', translation: 'วัว', category: Category.ANIMALS, imageUrl: 'https://picsum.photos/seed/cow/400/400' },
  { id: 'a9', word: 'Monkey', translation: 'ลิง', category: Category.ANIMALS, imageUrl: 'https://picsum.photos/seed/monkey/400/400' },
  { id: 'a10', word: 'Elephant', translation: 'ช้าง', category: Category.ANIMALS, imageUrl: 'https://picsum.photos/seed/elephant/400/400' },

  // Colors (10)
  { id: 'c1', word: 'Red', translation: 'แดง', category: Category.COLORS, imageUrl: 'https://picsum.photos/seed/red/400/400' },
  { id: 'c2', word: 'Blue', translation: 'น้ำเงิน', category: Category.COLORS, imageUrl: 'https://picsum.photos/seed/blue/400/400' },
  { id: 'c3', word: 'Green', translation: 'เขียว', category: Category.COLORS, imageUrl: 'https://picsum.photos/seed/green/400/400' },
  { id: 'c4', word: 'Yellow', translation: 'เหลือง', category: Category.COLORS, imageUrl: 'https://picsum.photos/seed/yellow/400/400' },
  { id: 'c5', word: 'Pink', translation: 'ชมพู', category: Category.COLORS, imageUrl: 'https://picsum.photos/seed/pink/400/400' },
  { id: 'c6', word: 'Orange', translation: 'ส้ม', category: Category.COLORS, imageUrl: 'https://picsum.photos/seed/orange_color/400/400' },
  { id: 'c7', word: 'Purple', translation: 'ม่วง', category: Category.COLORS, imageUrl: 'https://picsum.photos/seed/purple/400/400' },
  { id: 'c8', word: 'White', translation: 'ขาว', category: Category.COLORS, imageUrl: 'https://picsum.photos/seed/white/400/400' },
  { id: 'c9', word: 'Black', translation: 'ดำ', category: Category.COLORS, imageUrl: 'https://picsum.photos/seed/black/400/400' },
  { id: 'c10', word: 'Brown', translation: 'น้ำตาล', category: Category.COLORS, imageUrl: 'https://picsum.photos/seed/brown/400/400' },

  // Fruits (10)
  { id: 'f1', word: 'Apple', translation: 'แอปเปิ้ล', category: Category.FRUITS, imageUrl: 'https://picsum.photos/seed/apple/400/400' },
  { id: 'f2', word: 'Banana', translation: 'กล้วย', category: Category.FRUITS, imageUrl: 'https://picsum.photos/seed/banana/400/400' },
  { id: 'f3', word: 'Mango', translation: 'มะม่วง', category: Category.FRUITS, imageUrl: 'https://picsum.photos/seed/mango/400/400' },
  { id: 'f4', word: 'Orange', translation: 'ส้ม', category: Category.FRUITS, imageUrl: 'https://picsum.photos/seed/orange_fruit/400/400' },
  { id: 'f5', word: 'Grape', translation: 'องุ่น', category: Category.FRUITS, imageUrl: 'https://picsum.photos/seed/grape/400/400' },
  { id: 'f6', word: 'Watermelon', translation: 'แตงโม', category: Category.FRUITS, imageUrl: 'https://picsum.photos/seed/watermelon/400/400' },
  { id: 'f7', word: 'Coconut', translation: 'มะพร้าว', category: Category.FRUITS, imageUrl: 'https://picsum.photos/seed/coconut/400/400' },
  { id: 'f8', word: 'Strawberry', translation: 'สตรอว์เบอร์รี', category: Category.FRUITS, imageUrl: 'https://picsum.photos/seed/strawberry/400/400' },
  { id: 'f9', word: 'Papaya', translation: 'มะละกอ', category: Category.FRUITS, imageUrl: 'https://picsum.photos/seed/papaya/400/400' },
  { id: 'f10', word: 'Pineapple', translation: 'สับปะรด', category: Category.FRUITS, imageUrl: 'https://picsum.photos/seed/pineapple/400/400' },

  // Body Parts (10)
  { id: 'b1', word: 'Eye', translation: 'ตา', category: Category.BODY, imageUrl: 'https://picsum.photos/seed/eye/400/400' },
  { id: 'b2', word: 'Ear', translation: 'หู', category: Category.BODY, imageUrl: 'https://picsum.photos/seed/ear/400/400' },
  { id: 'b3', word: 'Nose', translation: 'จมูก', category: Category.BODY, imageUrl: 'https://picsum.photos/seed/nose/400/400' },
  { id: 'b4', word: 'Mouth', translation: 'ปาก', category: Category.BODY, imageUrl: 'https://picsum.photos/seed/mouth/400/400' },
  { id: 'b5', word: 'Hand', translation: 'มือ', category: Category.BODY, imageUrl: 'https://picsum.photos/seed/hand/400/400' },
  { id: 'b6', word: 'Foot', translation: 'เท้า', category: Category.BODY, imageUrl: 'https://picsum.photos/seed/foot/400/400' },
  { id: 'b7', word: 'Head', translation: 'หัว', category: Category.BODY, imageUrl: 'https://picsum.photos/seed/head/400/400' },
  { id: 'b8', word: 'Hair', translation: 'ผม', category: Category.BODY, imageUrl: 'https://picsum.photos/seed/hair/400/400' },
  { id: 'b9', word: 'Arm', translation: 'แขน', category: Category.BODY, imageUrl: 'https://picsum.photos/seed/arm/400/400' },
  { id: 'b10', word: 'Leg', translation: 'ขา', category: Category.BODY, imageUrl: 'https://picsum.photos/seed/leg/400/400' },

  // Classroom (10)
  { id: 's1', word: 'Book', translation: 'หนังสือ', category: Category.SCHOOL, imageUrl: 'https://picsum.photos/seed/book/400/400' },
  { id: 's2', word: 'Pen', translation: 'ปากกา', category: Category.SCHOOL, imageUrl: 'https://picsum.photos/seed/pen/400/400' },
  { id: 's3', word: 'Pencil', translation: 'ดินสอ', category: Category.SCHOOL, imageUrl: 'https://picsum.photos/seed/pencil/400/400' },
  { id: 's4', word: 'Bag', translation: 'กระเป๋า', category: Category.SCHOOL, imageUrl: 'https://picsum.photos/seed/bag/400/400' },
  { id: 's5', word: 'Ruler', translation: 'ไม้บรรทัด', category: Category.SCHOOL, imageUrl: 'https://picsum.photos/seed/ruler/400/400' },
  { id: 's6', word: 'Eraser', translation: 'ยางลบ', category: Category.SCHOOL, imageUrl: 'https://picsum.photos/seed/eraser/400/400' },
  { id: 's7', word: 'Chair', translation: 'เก้าอี้', category: Category.SCHOOL, imageUrl: 'https://picsum.photos/seed/chair/400/400' },
  { id: 's8', word: 'Desk', translation: 'โต๊ะเรียน', category: Category.SCHOOL, imageUrl: 'https://picsum.photos/seed/desk/400/400' },
  { id: 's9', word: 'School', translation: 'โรงเรียน', category: Category.SCHOOL, imageUrl: 'https://picsum.photos/seed/school/400/400' },
  { id: 's10', word: 'Teacher', translation: 'คุณครู', category: Category.SCHOOL, imageUrl: 'https://picsum.photos/seed/teacher/400/400' },
];
