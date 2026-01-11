
export enum Category {
  ANIMALS = 'Animals',
  COLORS = 'Colors',
  FRUITS = 'Fruits',
  BODY = 'Body Parts',
  SCHOOL = 'Classroom'
}

export interface Word {
  id: string;
  word: string;
  translation: string;
  category: Category;
  imageUrl: string;
}

export interface Progress {
  learnedWords: string[];
}
