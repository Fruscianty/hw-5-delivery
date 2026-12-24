// delivery.js - ითვლის მიტანის საფასურს
// Rules: უფასოა წევრებისთვის ან 50იანი და მეტი შეკვეთისთვის, სხვა შემთხვევაში 3_ს ემატება 0.5 ყოველ კილომეტრზე
// სამი შემთხვევა: წევრი, დიდი შეკვეთა, პატარა შეკვეთა შორს

// data
const orderTotal = 112;
const distanceKm = 3;
const isMember = true;
let deliveryFee;
let finalPrice;

// calculation
const distanceFee = 3 + distanceKm * 0.5;
// decision
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
} else {
  deliveryFee = distanceFee;
}
// result
finalPrice = orderTotal + deliveryFee;
console.log(`
  შეკვეთის საფასური: ${orderTotal} 
  მიტანის მანძილი: ${distanceKm}
  მიტანის საფასური: ${deliveryFee}
  ჯამური გადასახადი: ${finalPrice}
  `);
