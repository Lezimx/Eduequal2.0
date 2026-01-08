
import { Question, Career, VideoRecommendation } from './types';

export const VIDEO_DB: Record<string, VideoRecommendation[]> = {
  remembering: [
    { id: "x27K0jApjXo", t: "พื้นฐานความจำ & สูตรนิยาม" },
    { id: "1mwpIsRhe1Y", t: "ทบทวนสูตรตรีโกณพื้นฐาน" }
  ],
  understanding: [
    { id: "FlXbSxoME44", t: "ความเข้าใจวงกลมหนึ่งหน่วย" },
    { id: "uPJpuxiuSPE", t: "เจาะลึกฟังก์ชันตรีโกณ" }
  ],
  applying: [
    { id: "xyw4t4wk-Oo", t: "การประยุกต์ใช้ในโจทย์ปัญหา" },
    { id: "RBd1Oui-k1M", t: "โจทย์ประยุกต์ตรีโกณมิติ" }
  ],
  analyzing: [
    { id: "D4ku-zpoEFQ", t: "การวิเคราะห์กราฟตรีโกณ" },
    { id: "cJMibA2Tbhs", t: "วิเคราะห์สมการที่ซับซ้อน" }
  ]
};

export const TOPIC_VIDEO_DB: Record<string, VideoRecommendation[]> = {
  "Inverse Trigonometric Functions": [
    { id: "5p3qW9u_66M", t: "ติวเข้ม Inverse Trig (ArcSin, ArcCos, ArcTan)" }
  ],
  "Law of Sines & Cosines": [
    { id: "RBd1Oui-k1M", t: "กฎของไซน์และคอสโซน์ (โจทย์สามเหลี่ยม)" }
  ],
  "Advanced Identities": [
    { id: "1mwpIsRhe1Y", t: "เอกลักษณ์ตรีโกณมิติ (สูตรผลบวก/ผลต่าง)" }
  ],
  "Trigonometry in Calculus": [
    { id: "FidX3G_8rD0", t: "แคลคูลัสของฟังก์ชันตรีโกณมิติ" }
  ],
  "Complex Numbers & Trig": [
    { id: "6v2vC6Y-eG8", t: "จำนวนเชิงซ้อนในรูปเชิงขั้ว" }
  ],
  "Vectors & Trig Geometry": [
    { id: "6f5_I1fG-y4", t: "เวกเตอร์และมุมระหว่างเวกเตอร์" }
  ]
};

export const STATIC_QUESTION_DB: Record<string, Record<number, Question[]>> = {
  "Advanced Identities": {
    1: [{ 
      topic: "Advanced Identities", 
      latex: "จากเอกลักษณ์พื้นฐานของตรีโกณมิติ ค่าของ sin² θ + cos² θ มีค่าเท่ากับข้อใด?", 
      correct: "1", 
      distractors: ["0", "-1", "tan θ"], 
      expl: "หลักการ: sin² θ + cos² θ = 1 เป็นเอกลักษณ์พื้นฐานที่มาจากทฤษฎีบทพีทาโกรัสบนวงกลมหนึ่งหน่วย",
      // Fix: Added missing properties
      difficulty: -1.0,
      bloom: 'Remembering'
    }],
    3: [{ 
      topic: "Advanced Identities", 
      latex: "สูตรมุมสองเท่าของ sin 2θ สามารถเขียนอยู่ในรูปความสัมพันธ์ของ sin θ และ cos θ ได้ตรงกับข้อใด?", 
      correct: "2 sin θ cos θ", 
      distractors: ["sin θ cos θ", "2 sin θ", "cos² θ"], 
      expl: "สูตรมุมสองเท่า: sin(A+B) = sin A cos B + cos A sin B ถ้า A=B=θ จะได้ sin 2θ = 2 sin θ cos θ",
      // Fix: Added missing properties
      difficulty: 0.5,
      bloom: 'Understanding'
    }]
  },
  "Inverse Trigonometric Functions": {
    3: [{ 
      topic: "Inverse Trigonometric Functions", 
      latex: "จงหาค่าของมุม θ ในหน่วยองศา ที่ทำให้สอดคล้องกับสมการ θ = arcsin(1/2)", 
      correct: "30°", 
      distractors: ["45°", "60°", "90°"], 
      expl: "หลักการ: arcsin คือฟังก์ชันผกผันของ sin ดังนั้นเราต้องหาว่ามุมใดที่มีค่า sin เท่ากับ 1/2 ซึ่งในควอดรันต์ที่ 1 คือ 30°",
      // Fix: Added missing properties
      difficulty: 0.2,
      bloom: 'Applying'
    }]
  },
  "Trigonometry in Calculus": {
    3: [{ 
      topic: "Trigonometry in Calculus", 
      latex: "ในการหาอนุพันธ์ของฟังก์ชัน f(x) = sin x ผลลัพธ์ของ f'(x) มีค่าตรงกับข้อใด?", 
      correct: "cos x", 
      distractors: ["-cos x", "sin x", "-sin x"], 
      expl: "กฎการดิฟ: d/dx(sin x) = cos x ตามนิยามของแคลคูลัสพื้นฐาน",
      // Fix: Added missing properties
      difficulty: 0.4,
      bloom: 'Applying'
    }]
  },
  "Law of Sines & Cosines": {
    3: [{ 
      topic: "Law of Sines & Cosines", 
      latex: "ในสามเหลี่ยม ABC ใดๆ ตามกฎของไซน์ (Law of Sines) อัตราส่วน a/sin A จะมีค่าเท่ากับอัตราส่วนในข้อใดต่อไปนี้?", 
      correct: "b/sin B", 
      distractors: ["c/cos C", "a/cos A", "b/cos B"], 
      expl: "กฎของไซน์ระบุว่า อัตราส่วนระหว่างความยาวด้านต่อค่า sin ของมุมตรงข้ามจะมีค่าคงที่เสมอสำหรับสามเหลี่ยมรูปนั้นๆ (a/sin A = b/sin B = c/sin C)",
      // Fix: Added missing properties
      difficulty: 0.3,
      bloom: 'Applying'
    }]
  },
  "Complex Numbers & Trig": {
    3: [
      {
        topic: "Complex Numbers & Trig",
        latex: "จงพิจารณาจำนวนเชิงซ้อน z = 1 + i รูปเชิงขั้ว (Polar Form) ที่ถูกต้องของ z คือข้อใด?",
        correct: "√2 (cos 45° + i sin 45°)",
        distractors: ["2 (cos 45° + i sin 45°)", "√2 (cos 30° + i sin 30°)", "1 (cos 90° + i sin 90°)"],
        expl: "ขั้นตอน: 1. หา r = √(1²+1²) = √2  2. หา θ จาก tan θ = Im/Re = 1/1 ได้ 45° 3. เขียนในรูป r(cos θ + i sin θ)",
        // Fix: Added missing properties
        difficulty: 0.8,
        bloom: 'Applying'
      }
    ]
  },
  "Vectors & Trig Geometry": {
    3: [
      {
        topic: "Vectors & Trig Geometry",
        latex: "ถ้าเวกเตอร์ u และ v ทำมุม θ ต่อกัน และทราบว่าผลคูณเชิงสเกลาร์ (Dot Product) u · v = 0 จงระบุค่าของมุม θ ที่เป็นไปได้",
        correct: "90°",
        distractors: ["0°", "180°", "45°"],
        expl: "หลักการ: u · v = |u||v| cos θ ถ้าผลลัพธ์เป็น 0 และเวกเตอร์ไม่ใช่เวกเตอร์ศูนย์ แสดงว่า cos θ = 0 ซึ่งเกิดเมื่อ θ = 90° (เวกเตอร์ตั้งฉากกัน)",
        // Fix: Added missing properties
        difficulty: 0.6,
        bloom: 'Analyzing'
      }
    ]
  }
};

export const CAREER_DB: Career[] = [
  {
    title: "Data Scientist",
    description: "นักวิทยาศาสตร์ข้อมูล รายได้สูง 35k-100k",
    income: "35,000 - 100,000 THB",
    roadmap: "วิทย์-คณิต → สถิติ/คอมฯ → Data Analyst",
    emoji: "💻",
    color: "bg-indigo-900"
  },
  {
    title: "Doctor",
    description: "แพทย์ผู้เชี่ยวชาญ รายได้มั่นคง 40k-150k",
    income: "40,000 - 150,000 THB",
    roadmap: "สายวิทย์ → แพทยศาสตร์ (6ปี) → Intern",
    emoji: "🩺",
    color: "bg-green-700"
  }
];

export const UTILS = {
  shuffle: <T,>(arr: T[]): T[] => {
    const newArr = [...arr];
    for (let i = newArr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
  }
};
