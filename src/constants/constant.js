const Navitems = ['About','Meals','Booking','Testimonials','Rate Us']

const SlideSections = [
    {
      url: '/pizza.jpg',
      title : 'The Pizza Party "You Deserve" :)',
      subtitle : 'Ready to get stuffed with your friends ?, 50% discount on!',
      btnBg : 'white',
      btntext : 'Order Now'
    },
    {
      url: '/spices.jpg',
      title : 'The Flavour "You Deserve" :)',
      subtitle : 'Ready to get stuffed with your friends ?, 50% discount on!',
      btnBg : 'white',
      btntext : 'Go Now'
    },
    {
      url: '/thali.avif',
      title : 'The Thali "You Deserve" :)',
      subtitle : 'Ready to get stuffed with your friends ?, 50% discount on!',
      btnBg : 'white',
      btntext : 'Order Now'
    },
    {
      url: '/cup.jpg',
      title : 'The Chai ka Cup "You Deserve" :)',
      subtitle : 'Ready to get stuffed with your friends ?, 50% discount on!',
      btnBg : 'white',
      btntext : 'Order Now'
    },
    {
      url: '/veg.avif',
      title : 'The  Vegetables "You Deserve" :)',
      subtitle : 'Ready to get stuffed with your friends ?, 50% discount on!',
      btnBg : 'white',
      btntext : 'Order Now'
    },
    {
      url: '/pot.jpg',
      title : 'The  Hot pot "You Deserve" :)',
      subtitle : 'Ready to get stuffed with your friends ?, 50% discount on!',
      btnBg : 'white',
      btntext : 'Order Now'
    },
  ];


const FeatureCompany = ['/bonapp.svg','/cooks.png','/taste.png','/saveur.png'] 

const menucat = ['All','Indian Main Course','Snacks','Chinese','South Indian','Beverages']

const MenuItems = [
    {
      url : 'https://makingdifferent.com/wp-content/uploads/2016/08/The-Best-Places-to-get-a-Pizza-in-Delhi.jpg',
      name : 'Pizza',
      desc : 'Margherita',
      price : '₹249(Regular),₹399(Large)',
      type : 'Chinese'
    },
    {
      url : 'https://i.ytimg.com/vi/29t-OJHSU8Y/maxresdefault.jpg',
      name : 'Chilli Potato',
      desc : 'Honey Chilli Potato',
      price : '₹130(Half), 210(Full)',
      type : 'Chinese'
    },
    {
      url : 'https://tse1.mm.bing.net/th/id/OIP.vUbc26de57zEKvdLabJRggHaHa?pid=Api&P=0&h=180',
      name : 'Naan',
      desc : 'Butter, Aalo, Stuffed',
      price : '₹70 per piece',
      type : 'Indian Main Course'
    },
    {
      url : 'https://recipesofhome.com/wp-content/uploads/2021/01/samosa-recipe.jpg',
      name : 'Samosa',
      desc : 'Crispy Pastry stuffed with potato &peas',
      price : '₹20 per piece',
      type : 'Snacks'
    },
    {
      url : 'https://images.slurrp.com/prod/articles/1m5e86yy5vl.webp',
      name : 'Gulab Jamun',
      desc : 'A timeless Indian sweet that is rich, smooth, and melts in the mouth',
      price : '₹25 per piece',
      type : 'Beverages'
    },
    {
      url : 'https://www.recipetineats.com/wp-content/uploads/2022/09/Fries-with-rosemary-salt_1.jpg?resize=150',
      name : 'French Fries',
      desc : 'Classic Peri Peri Fries',
      price : '₹80(Half),₹150(Full)',
      type : 'Snacks'
    },
    {
      url : 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/03/matar-paneer.jpg',
      name : 'Matar Paneer',
      desc : 'Best enjoyed with naan, roti, or steamed rice.',
      price : '₹250',
      type : 'Indian Main Course'
    },
    {
      url : 'http://1.bp.blogspot.com/-cveG1WjwIN8/USI-rtOkwmI/AAAAAAAAArs/SQg6TJbQJrM/s1600/Ras-Malai.jpg',
      name : 'Rasmalai',
      desc : 'A royal Bengali dessert that melts in your mouth with every bite.',
      price : '₹250',
      type : 'Beverages'
    },
    {
      url : 'https://images.aws.nestle.recipes/resized/c5238f694e286b52d4ec3bc215d02efe_clubhouse_sandwich_944_531.jpg',
      name : 'Sandwich',
      desc : 'Veg, Cheese ,Grilled or Club',
      price : '₹70',
      type : 'Snacks'
    },
    {
      url : 'https://cookeryshow.com/wp-content/uploads/2017/01/kesar-pista-kulfi-recipe-kulfi-i.jpg',
      name : 'Kesar Pista Ice-Cream',
      desc : 'Royal saffron & pistachio blend with rich Indian flavors.',
      price : '₹200',
      type : 'Beverages'
    },
    {
      url : 'https://recipeselected.com/wp-content/uploads/2019/03/Recipes-Selected-Indian-Dosa.jpg',
      name : 'Dosa',
      desc : 'Masala, plain, Rava,',
      price : '₹150,₹190,₹250',
      type : 'South Indian'
    },
    {
      url : 'https://www.cookingcarnival.com/wp-content/uploads/2017/07/Pav-bhaji-2-768x1024.jpg',
      name : 'Pav Bhaji',
      desc : 'Buttered pav served with spicy mashed veggies',
      price : '₹100 per plate',
      type : 'Snacks'
    },
    {
      url : 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiSLB7zfxFCFag7Pt9CHnH3wk61PILgDo5CCTxT01YjSmEKOVY6uskLp8qEnLi8sIsAAMBOWo4AGXHUavOeuWowkrR4u4QtSlryJKCwcR837ajLT906ZOcBhwQuomU453tC8azJe5SikPUleEkJhz-FmTQKa8frlxB7tir-_0V97PqF89QHvQfh5iNH/s16000/IMG_20220904_210330.jpg',
      name : 'Chole Bhature',
      desc : 'A hearty, flavorful dish perfect for lunch or dinner.',
      price : '₹150',
      type : 'Indian Main Course'
    },
    {
      url : 'https://tse1.mm.bing.net/th/id/OIP.JqR-Z7cf_ZsW9okAotb8_wHaE8?pid=Api&P=0&h=180',
      name : 'Idli',
      desc : 'Soft, fluffy steamed rice cakes served with coconut chutney & sambar',
      price : '₹150',
      type : 'South Indian'
    },
    {
      url : 'https://tse1.mm.bing.net/th/id/OIP.oLj_ZhitxtpOxqF32-PfzwHaE4?pid=Api&P=0&h=180',
      name : 'Vada Pav',
      desc : 'Mumbai-style potato vada in pav bread',
      price : '₹80',
      type : 'Snacks'
    },
    {
      url : 'https://b.zmtcdn.com/data/pictures/chains/7/20908287/46845e8e650a0147aad9159d27132a8c.jpg',
      name : 'Burger',
      desc : 'Veg, chicken, or paneer patty burgers',
      price : '₹70',
      type : 'Snacks'
    },
    {
      url : 'https://foodiewish.com/wp-content/uploads/2020/05/Medu-Vada-Recipe-1.jpg',
      name : 'Vada',
      desc : 'Crispy fried lentil doughnuts, crunchy outside & soft inside',
      price : '₹100',
      type : 'South Indian'
    },
   
  
]

const Reviews = [
  {
    desc : 'The quality of food is amazing…desert(brownie fudge sudae) is a must try for late night carving…overall a very tasty experience.',
    name : 'Kalyan Sharma',
    stars : 3
  },
  {
    desc : 'A good place to enjoy with your family and friends. The food is good and this place opens early to settle your craving for South indian food. The chutneys are tasty and the best part are the vadas that are super soft and crispy.',
    name : 'Brannite Ivorhart',
    stars : 5
  },
  {
    desc : 'A good restaurant is like a vacation; it transports you, and it becomes a lot more than just about the food. All great deeds and all great thoughts',
    name : 'Rohit Gujjar',
    stars : 4
  },
  {
    desc : 'This restaurant is a gem in the heart of CP. Food is amazing. Ambience is great. Pricing is very reasonable. Cleanliness is 5 stars. Washrooms are very clean. Service staff is courteous and service is good.',
    name : 'Raman Singh',
    stars : 4
  },
  {
    desc : 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quam aliquid quibusdam, voluptate, possimus minus ullam sapiente quisquam asperiores fuga corporis excepturi! Maiores corrupti, reiciendis beatae est architecto in illo ipsa omnis fuga rerum distinctio voluptates, dolorem odit ex ab voluptatem ipsam dolorum quas non officia, aperiam quo at. Iure, molestias similique. Exercitationem animi, optio expedita ea culpa ex laboriosam doloremque labore? Voluptate cum sunt aliquam nemo eligendi!.',
    name : 'Admin',
    stars : 1
  },
]

export {Navitems , SlideSections , FeatureCompany , menucat, MenuItems, Reviews}

