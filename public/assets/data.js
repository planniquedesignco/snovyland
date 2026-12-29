export const defaults={headline:"A Little Snow.|A Lot of Magic.",intro:"A winter adventure in the heart of Sabah. Make memories with the people you love.",announcement:"Snow House • 5D Theater • Mini Games • Roller Skating",address:"No. 12, Jalan Landing Likas Baharu, Jalan Nountun Bakau Inanam, 88450 Kota Kinabalu, Sabah, Malaysia",hours:"Weekdays: 12 PM – 9 PM|Weekends & public holidays: 11 AM – 9:30 PM",phone:"601113362099",facebook:"https://www.facebook.com/snovylandkk",tiktok:"https://www.tiktok.com/@snow.world.kk",hero:"/assets/hero.mp4",forest:"/assets/forest.webp",gallery:["/assets/snow.webp","/assets/snow2.webp","/assets/snow3.webp","/assets/snow4.webp"],shippingWest:1200,shippingEast:1200,ga4:"",policy:"Please contact Snovyland to confirm ticket validity, admission conditions, cancellations and refunds before purchasing. Keep your booking reference and payment confirmation.",promoCode:"",promoPercent:0,salesEnabled:false};
export const catalogue=[
["snow-my-adult","Snow House · Malaysian adult","Snow House",5500,"Adults aged 12–59. Published promotional rate.","snow"],
["snow-my-child","Snow House · Malaysian child","Snow House",4500,"Children aged 2–11. Published promotional rate.","snow"],
["snow-senior","Snow House · Malaysian senior","Snow House",4000,"Visitors aged 60+. Published promotional rate.","snow"],
["snow-oku","Snow House · Malaysian OKU","Snow House",1000,"Published OKU promotional rate.","snow"],
["snow-int-adult","Snow House · International adult","Snow House",8000,"Adults aged 12–59.","snow"],
["snow-int-child","Snow House · International child","Snow House",7000,"Children aged 2–11.","snow"],
["combo-adult","Snow House + 5D Theater · Adult","Packages",6500,"Two experiences in one package. Published promotional rate.","ticket"],
["combo-child","Snow House + 5D Theater · Child","Packages",5500,"Two experiences in one package. Published promotional rate.","ticket"],
["all-adult","Snow House + 5D + Mini Game · Adult","Packages",9000,"Published promotional package.","ticket"],
["all-child","Snow House + 5D + Mini Game · Child","Packages",8000,"Published promotional package.","ticket"],
["skate-2h","Roller Skating · 2 hours","Roller Skating",2500,"Per person. Skates and helmet included; socks required, not included.","skate"],
["skate-day","Roller Skating · All day","Roller Skating",4500,"Per person. Unlimited hours. Skates and helmet included; socks required, not included.","skate"],
["skate-duo","Roller Skating · 2 persons","Roller Skating",4500,"2-hour group package for two. Skates and helmets included.","skate"],
["skate-five","Roller Skating · 5 persons","Roller Skating",11000,"2-hour group package for five. Skates and helmets included.","skate"]
].map(([id,name,category,price,description,art])=>({id,name,category,price,description,art,type:"ticket",stock:null,active:1,image:art==="snow"?"/assets/snow.webp":"",date_required:1}));
export const experiences=[{title:"Snow House",desc:"Step into a world of snow, mini games and winter fun.",image:"/assets/snow.webp",art:"snow"},{title:"Roller Skating",desc:"Lace up and glide with friends and family.",art:"skate"},{title:"5D Theater & Mini Games",desc:"Add more adventure to your snow day.",art:"ticket"}];
