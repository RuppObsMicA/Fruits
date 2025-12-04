import { Slide, Category, ReviewSlide, ProductDetails } from '../types';

export const mockSlides: Slide[] = [
  {
    id: 1,
    imageURL: '/mainSlider/MainSlide.png',
    title: 'Добро пожаловать',
    text: 'Лучшие торты и сладости',
  },
  {
    id: 2,
    imageURL: '3481af3e44269a6c702729c5e54f5bab.jpg',
    title: 'Индивидуальный подход',
    text: 'Создаем уникальные дизайны',
  },
  {
    id: 3,
    imageURL: '/mainSlider/MainSlide.png',
    title: 'Качество и вкус',
    text: 'Только натуральные ингредиенты',
  },
];

export const mockCategories: Category[] = [
  {
    id: 1,
    title: 'Торты',
    mainImageURL: '/catalog/cake.png',
    route: 'cakes',
  },
  {
    id: 2,
    title: 'Капкейки',
    mainImageURL: '/catalog/cupcake.png',
    route: 'cupcakes',
  },
  {
    id: 3,
    title: 'Кейк-попсы',
    mainImageURL: '/catalog/cakepopse.png',
    route: 'cakepopses',
  },
  {
    id: 4,
    title: 'Бенто-торты',
    mainImageURL: '/catalog/bento.png',
    route: 'bentoes',
  },
];

export const mockReviewsSlides: ReviewSlide[] = [
  {
    id: 1,
    imageURL: '/reviews/review1.png',
  },
  {
    id: 2,
    imageURL: '/reviews/review2.png',
  },
  {
    id: 3,
    imageURL: '/reviews/review3.png',
  },
  {
    id: 4,
    imageURL: '/reviews/review1.png',
  },
   {
    id: 5,
    imageURL: '/reviews/review2.png',
  },
];

// Placeholder для фотографий продуктов
const PLACEHOLDER_FILLING = 'https://via.placeholder.com/300x300/FFE5CC/000000?text=Filling';
const PLACEHOLDER_DECOR = 'https://via.placeholder.com/300x400/FFE5CC/000000?text=Decor';

// Детальная информация о продуктах
export const mockProductsDetails: Record<string, ProductDetails> = {
  cakes: {
    id: 1,
    title: 'Торты',
    mainImageURL: '/catalog/cake.png',
    description: 'Наши торты - это произведения искусства, созданные с любовью и вниманием к деталям. Каждый торт уникален и создается специально для вас.',
    fillings: [
      { id: 1, title: 'Шоколадный', text: 'Нежный шоколадный бисквит с шоколадным кремом', imageURL: PLACEHOLDER_FILLING + '+1' },
      { id: 2, title: 'Ванильный', text: 'Классический ванильный бисквит с ванильным кремом', imageURL: PLACEHOLDER_FILLING + '+2' },
      { id: 3, title: 'Красный бархат', text: 'Нежный бисквит красный бархат с сырным кремом', imageURL: PLACEHOLDER_FILLING + '+3' },
    ],
    decors: [
      { id: 1, imageURL: PLACEHOLDER_DECOR + '+1' },
      { id: 2, imageURL: PLACEHOLDER_DECOR + '+2' },
      { id: 3, imageURL: PLACEHOLDER_DECOR + '+3' },
    ],
  },
  cupcakes: {
    id: 2,
    title: 'Капкейки',
    mainImageURL: '/catalog/cupcake.png',
    description: 'Капкейки - идеальное угощение на любой праздник. Маленькие, но невероятно вкусные и красивые.',
    fillings: [
      { id: 1, title: 'Шоколадный', text: 'Шоколадный капкейк с кремом', imageURL: PLACEHOLDER_FILLING + '+1' },
      { id: 2, title: 'Ванильный', text: 'Ванильный капкейк с кремом', imageURL: PLACEHOLDER_FILLING + '+2' },
      { id: 3, title: 'Клубничный', text: 'Клубничный капкейк с кремом', imageURL: PLACEHOLDER_FILLING + '+3' },
    ],
    decors: [
      { id: 1, imageURL: PLACEHOLDER_DECOR + '+1' },
      { id: 2, imageURL: PLACEHOLDER_DECOR + '+2' },
      { id: 3, imageURL: PLACEHOLDER_DECOR + '+3' },
    ],
  },
  cakepopses: {
    id: 3,
    title: 'Кейк-попсы',
    mainImageURL: '/catalog/cakepopse.png',
    description: 'Кейк-попсы - это маленькие шарики счастья на палочке. Идеальны для детских праздников и вечеринок.',
    fillings: [
      { id: 1, title: 'Шоколадные', text: 'Шоколадные кейк-попсы в глазури', imageURL: PLACEHOLDER_FILLING + '+1' },
      { id: 2, title: 'Ванильные', text: 'Ванильные кейк-попсы в глазури', imageURL: PLACEHOLDER_FILLING + '+2' },
      { id: 3, title: 'Ассорти', text: 'Микс из разных вкусов', imageURL: PLACEHOLDER_FILLING + '+3' },
    ],
    decors: [
      { id: 1, imageURL: PLACEHOLDER_DECOR + '+1' },
      { id: 2, imageURL: PLACEHOLDER_DECOR + '+2' },
      { id: 3, imageURL: PLACEHOLDER_DECOR + '+3' },
    ],
  },
  bentoes: {
    id: 4,
    title: 'Бенто-торты',
    mainImageURL: '/catalog/bento.png',
    description: 'Бенто-торты - компактные и стильные торты на 1-2 персоны. Идеальны для романтического вечера или личного праздника.',
    fillings: [
      { id: 1, title: 'Шоколадный', text: 'Шоколадный бенто-торт', imageURL: PLACEHOLDER_FILLING + '+1' },
      { id: 2, title: 'Ванильный', text: 'Ванильный бенто-торт', imageURL: PLACEHOLDER_FILLING + '+2' },
      { id: 3, title: 'Фруктовый', text: 'Бенто-торт с фруктами', imageURL: PLACEHOLDER_FILLING + '+3' },
    ],
    decors: [
      { id: 1, imageURL: PLACEHOLDER_DECOR + '+1' },
      { id: 2, imageURL: PLACEHOLDER_DECOR + '+2' },
      { id: 3, imageURL: PLACEHOLDER_DECOR + '+3' },
    ],
  },
};
