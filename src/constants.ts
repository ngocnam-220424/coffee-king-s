import { MenuItem } from './types';

export const SIZE_MULTIPLIERS = {
  'S': 1,
  'M': 1.2,
  'L': 1.5
};

const defaultPrice = 30000;

const coffeeItems = [
  'Cà phê phin sữa', 'Cà phê phin đen', 'Cà phê ép sữa', 'Cà phê ép đen', 
  'Cà phê sữa đá', 'Cà phê đen đá', 'Cà phê sữa tươi', 'Cà phê muối', 
  'Bạc xỉu đá', 'Bạc xỉu nóng', 'Bạc xỉu kem', 'Cacao đá', 'Cacao nóng', 
  'Cacao kem', 'Milo dầm'
].map((name, index) => ({
  id: `coffee-${index}`,
  name,
  basePrice: defaultPrice,
  category: '☕ COFFEE',
  image: `https://picsum.photos/seed/coffee-${index}/400/400`
}));

const teaItems = [
  'Chanh đá', 'Chanh nóng', 'Trà đào đá', 'Trà đào nóng', 'Trà đào cam sả', 
  'Trà vải đá', 'Trà đào tắc', 'Trà lipton sữa', 'Trà dâu', 'Trà ổi', 
  'Trà việt quất', 'Trà xoài', 'Trà gừng', 'Trà gừng lipton', 'Trà lipton đá', 
  'Trà lipton nóng', 'Trà tắc xí muội', 'Trà tắc thái xanh', 'Trà chanh nóng', 
  'Trà chanh đá', 'Trà trái cây nhiệt đới'
].map((name, index) => ({
  id: `tea-${index}`,
  name,
  basePrice: defaultPrice,
  category: '🍵 TRÀ',
  image: `https://picsum.photos/seed/tea-${index}/400/400`
}));

const yogurtItems = [
  'Sữa chua nếp cẩm', 'Sữa chua việt quất', 'Sữa chua cam', 'Sữa chua dâu tây', 
  'Sữa chua kiwi', 'Sữa chua đào', 'Sữa chua đá', 'Sữa chua thạch', 
  'Sữa chua hạt đác', 'Sữa chua hũ', 'Sữa chua chanh dây', 'Sữa chua xoài', 
  'Sữa chua khoai môn'
].map((name, index) => ({
  id: `yogurt-${index}`,
  name,
  basePrice: defaultPrice,
  category: '🥛 SỮA CHUA',
  image: `https://picsum.photos/seed/yogurt-${index}/400/400`
}));

const milkTeaItems = [
  'Trà sữa thái xanh', 'Trà sữa khoai môn', 'Trà sữa socola', 'Trà sữa bạc hà', 
  'Trà sữa dâu', 'Trà sữa kem trứng', 'Trà sữa matcha', 'Matcha trà xanh', 
  'Matcha latte', 'Matcha latte kem muối', 'Sữa tươi trân châu đường đen'
].map((name, index) => ({
  id: `milktea-${index}`,
  name,
  basePrice: defaultPrice,
  category: '🧋 TRÀ SỮA',
  image: `https://picsum.photos/seed/milktea-${index}/400/400`
}));

const sodaItems = [
  'Soda chanh', 'Soda bạc hà', 'Soda dâu', 'Soda việt quất', 'Soda biển xanh', 
  'Soda táo xanh', 'Soda đào', 'Soda dưa lưới', 'Soda nho', 'Soda cam'
].map((name, index) => ({
  id: `soda-${index}`,
  name,
  basePrice: defaultPrice,
  category: '🥤 SODA',
  image: `https://picsum.photos/seed/soda-${index}/400/400`
}));

const juiceItems = [
  'Nước ép ổi', 'Nước ép dưa hấu', 'Nước ép dứa', 'Nước ép cam', 
  'Nước ép cà chua', 'Nước ép cà rốt', 'Nước ép táo', 'Nước dừa'
].map((name, index) => ({
  id: `juice-${index}`,
  name,
  basePrice: defaultPrice,
  category: '🍹 NƯỚC ÉP',
  image: `https://picsum.photos/seed/juice-${index}/400/400`
}));

const dessertItems = [
  'Kem plan', 'Kem ly', 'Kem trộn', 'Kem plan trân châu', 'Chè dưỡng nhan'
].map((name, index) => ({
  id: `dessert-${index}`,
  name,
  basePrice: defaultPrice,
  category: '🍮 KEM – CHÈ',
  image: `https://picsum.photos/seed/dessert-${index}/400/400`
}));

const cigaretteItems = [
  'Thuốc lá 555', 'Thuốc lá Jet', 'Thuốc lá Hero', 'Thuốc lá Esse', 
  'Thuốc lá Marlboro', 'Thuốc lá Camel', 'Thuốc lá Thăng Long', 'Thuốc lá Sài Gòn'
].map((name, index) => ({
  id: `cigarette-${index}`,
  name,
  basePrice: defaultPrice,
  category: '🚬 THUỐC LÁ',
  image: `https://picsum.photos/seed/cigarette-${index}/400/400`
}));

const snackItems = [
  'Hạt dưa đỏ', 'Hạt dưa trắng', 'Hạt hướng dương', 'Hạt hướng dương tẩm vị', 
  'Hạt bí', 'Đậu phộng rang', 'Khô gà', 'Khô bò'
].map((name, index) => ({
  id: `snack-${index}`,
  name,
  basePrice: defaultPrice,
  category: '🥜 HẠT – ĂN VẶT',
  image: `https://picsum.photos/seed/snack-${index}/400/400`
}));

export const MENU_ITEMS: MenuItem[] = [
  ...coffeeItems,
  ...teaItems,
  ...yogurtItems,
  ...milkTeaItems,
  ...sodaItems,
  ...juiceItems,
  ...dessertItems,
  ...cigaretteItems,
  ...snackItems
];
