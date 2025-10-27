const PRODUCTS = [
  {
    id: 'p1',
    title: 'Wireless Headphones',
    price: 59.99,
    rating: 4.5,
    image: 'https://www.sweelee.com.sg/cdn/shop/files/products_2FM31-ACCS-10297_2FM31-ACCS-10297_1596428506070.jpg?v=1708594109&width=300',
    desc: 'Comfortable wireless headphones with excellent sound quality.'
  },
  {
    id: 'p2',
    title: 'Smart Watch',
    price: 129.99,
    rating: 4.2,
    image: 'https://m.media-amazon.com/images/I/61BPfIy5uRL._AC_SL1500_.jpg',
    desc: 'Track fitness, notifications, and more with this sleek smart watch.'
  },
  {
    id: 'p3',
    title: 'Portable Speaker',
    price: 39.99,
    rating: 4.0,
    image: 'https://audionic.co/cdn/shop/files/audionic-the-sound-master-portable-speaker-default-title-solo-x5-33845833891996.png?v=1693982931&width=1080',
    desc: 'Loud and compact speaker with long battery life.'
  },
  {
    id: 'p4',
    title: 'Mechanical Keyboard',
    price: 89.99,
    rating: 4.7,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0InSIfG1estSxs1q5Kt7-l7h3OWakkNG5EBN87WjTQqN3Uksf3PZjxNUCrsJtLJetHg0&usqp=CAU',
    desc: 'Tactile keys and customizable RGB for comfortable typing.'
  },
  {
    id: 'p5',
    title: 'Gaming Mouse',
    price: 49.99,
    rating: 4.6,
    image: 'data:image/jpeg;base64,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',
    desc: 'Precision gaming mouse with customizable DPI and RGB lights.'
  },
  {
    id: 'p6',
    title: 'Laptop Stand',
    price: 34.99,
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
    desc: 'Adjustable laptop stand for ergonomic working posture.'
  },
  {
    id: 'p7',
    title: 'Bluetooth Earbuds',
    price: 79.99,
    rating: 4.4,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS79JhDzzUqJnObYXnDv7ICxQgZn-BYWMBFy4Qul-_fxA6GQNefX1LcqMMaAkah26UMbHM&usqp=CAU',
    desc: 'Compact true wireless earbuds with noise cancellation.'
  },
  {
    id: 'p8',
    title: 'Smartphone Gimbal',
    price: 99.99,
    rating: 4.1,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcMmr_P7-humRvRpoNcrFNK4n_3CNSzLziG7fYoAH2n1dIcqHGoXckyxU1PsgDlQUTnGY&usqp=CAU',
    desc: 'Capture smooth and cinematic videos with this stabilizing gimbal.'
  },
  {
    id: 'p9',
    title: '4K Action Camera',
    price: 149.99,
    rating: 4.5,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXzSEg0d0pS2NOSLUibuzkREKWkzkbyRssHw7viDLFy-pJxI2FqlDOaAt_l6yVulvL02I&usqp=CAU',
    desc: 'Shoot ultra HD videos with waterproof and durable design.'
  },
  {
    id: 'p10',
    title: 'VR Headset',
    price: 199.99,
    rating: 4.8,
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Oculus-Rift-CV1-Headset-Front.jpg',
    desc: 'Immerse yourself in virtual reality with high-definition visuals.'
  },
  {
    id: 'p11',
    title: 'External SSD',
    price: 89.99,
    rating: 4.6,
    image: 'https://static3.webx.pk/files/19643/Images/transcend-esd410c-4tb-ssd-price-in-pakistan-junaidtech-19-19643-2288625-311224124032294.jpg',
    desc: 'Fast data transfer and compact design external SSD storage.'
  },
  {
    id: 'p12',
    title: 'Drone with Camera',
    price: 299.99,
    rating: 4.9,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9k-lt-urI5FObmkBtcCthxsyqQK462HskZe6wd16n3EY7J1Q4J-cg3Vz8Q5fn7B6bq2c&usqp=CAU',
    desc: 'Capture stunning aerial shots with this easy-to-fly drone.'
  },
  {
    id: 'p13',
    title: 'Smart Home Speaker',
    price: 69.99,
    rating: 4.2,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTHHZAXuL-biTjuTBlL89AL4Y5qfOrlsjlk77kDwbJCO4iECsYpOb0QJIdC2RaYtgp5Qc&usqp=CAU',
    desc: 'Control your home with voice commands using this smart speaker.'
  },
  {
    id: 'p14',
    title: 'Wireless Charger',
    price: 24.99,
    rating: 4.3,
    image: 'https://m.media-amazon.com/images/I/614+4XNwpML._AC_SL1500_.jpg',
    desc: 'Fast charging pad compatible with all Qi-enabled devices.'
  },
  {
    id: 'p15',
    title: 'Portable Monitor',
    price: 179.99,
    rating: 4.7,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzHnNNLSFg_jFeulJ0HUWWZIivIOdRmwUQPAS7ooujo-oNidl3ofBpjmYGbLtvKaZLtpM&usqp=CAU',
    desc: 'Slim, lightweight monitor for dual-screen productivity on the go.'
  }
];

export default PRODUCTS;
