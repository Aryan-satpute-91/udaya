/**
 * Seed script — populates MongoDB Atlas with demo data
 * Run: npm run seed  (from /backend directory)
 */

require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');

const News    = require('../models/News');
const Gallery = require('../models/Gallery');
const Stat    = require('../models/Stat');

const newsData = [
  {
    title: 'गांव में नई प्रधानमंत्री सड़क का शुभारंभ',
    excerpt: '15 किमी लंबी पक्की सड़क से 3 गांव जुड़ेंगे, किसानों को बाजार तक पहुंचना होगा आसान।',
    content: 'सूर्योदय ग्राम में प्रधानमंत्री ग्राम सड़क योजना के अंतर्गत 15 किलोमीटर लंबी नई पक्की सड़क का निर्माण कार्य पूर्ण हो गया है। इस सड़क के निर्माण से न केवल सूर्योदय ग्राम बल्कि आसपास के 2 अन्य गांव भी जिला मुख्यालय से सीधे जुड़ जाएंगे। किसानों को अपनी फसल बाजार तक पहुंचाने में अब कोई कठिनाई नहीं होगी।',
    category: 'विकास',
    imageUrl: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&auto=format&fit=crop&q=70',
    author: 'ग्राम पंचायत',
    publishedAt: new Date('2024-06-20'),
  },
  {
    title: 'स्कूल में डिजिटल लाइब्रेरी का उद्घाटन',
    excerpt: '500 से अधिक ई-पुस्तकें और डिजिटल उपकरण छात्रों को उपलब्ध होंगे।',
    content: 'सरकारी उच्च माध्यमिक विद्यालय, सूर्योदय ग्राम में आज डिजिटल पुस्तकालय का उद्घाटन किया गया। इस पुस्तकालय में 500 से अधिक ई-पुस्तकें, 3 कंप्यूटर और हाई-स्पीड इंटरनेट की सुविधा उपलब्ध है। यह जिले का पहला डिजिटल पुस्तकालय है।',
    category: 'शिक्षा',
    imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&auto=format&fit=crop&q=70',
    author: 'शिक्षा समिति',
    publishedAt: new Date('2024-06-18'),
  },
  {
    title: 'जैविक खेती से किसानों की आय दोगुनी',
    excerpt: 'ग्राम के 200 किसान परिवारों ने जैविक खेती अपनाकर अपनी आय दोगुनी की।',
    content: 'सूर्योदय ग्राम में जैविक खेती मिशन के सफल क्रियान्वयन के बाद 200 से अधिक किसान परिवारों की आय में उल्लेखनीय वृद्धि हुई है। जैव उर्वरक और प्राकृतिक कीटनाशकों के उपयोग से न केवल उत्पादन लागत कम हुई बल्कि फसल की गुणवत्ता भी बेहतर हुई है।',
    category: 'कृषि',
    imageUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&auto=format&fit=crop&q=70',
    author: 'कृषि विभाग',
    publishedAt: new Date('2024-06-15'),
  },
  {
    title: 'ग्राम में नया स्वास्थ्य केंद्र बनकर तैयार',
    excerpt: 'प्राथमिक स्वास्थ्य केंद्र में 24 घंटे चिकित्सा सेवा अब उपलब्ध होगी।',
    content: 'सूर्योदय ग्राम में नए प्राथमिक स्वास्थ्य केंद्र का निर्माण पूर्ण हो गया है। इस केंद्र में अब 24 घंटे और सातों दिन चिकित्सा सेवाएं उपलब्ध होंगी। यहां दो चिकित्सक, पांच नर्सें और एक प्रयोगशाला की सुविधा है।',
    category: 'स्वास्थ्य',
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&auto=format&fit=crop&q=70',
    author: 'ग्राम पंचायत',
    publishedAt: new Date('2024-06-12'),
  },
  {
    title: 'ग्राम में सौर ऊर्जा से 100% विद्युतीकरण',
    excerpt: 'हर घर बिजली — सौर पैनलों से पूरे गांव को मुफ्त बिजली की आपूर्ति।',
    content: 'सूर्योदय ग्राम देश के उन चुनिंदा गांवों में शामिल हो गया है जहां 100% घरों में सौर ऊर्जा से बिजली पहुंचती है। PM-KUSUM योजना के तहत 500 किलोवाट के सौर पैनल स्थापित किए गए हैं।',
    category: 'विकास',
    imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&auto=format&fit=crop&q=70',
    author: 'ग्राम पंचायत',
    publishedAt: new Date('2024-06-08'),
  },
  {
    title: 'महिला स्व-सहायता समूह को राष्ट्रीय पुरस्कार',
    excerpt: 'सूर्योदय ग्राम की महिला SHG ने राष्ट्रीय स्तर पर सर्वश्रेष्ठ उद्यमिता पुरस्कार जीता।',
    content: 'सूर्योदय ग्राम की "जागृति महिला स्व-सहायता समूह" को नई दिल्ली में आयोजित राष्ट्रीय समारोह में सर्वश्रेष्ठ ग्रामीण उद्यमिता पुरस्कार से सम्मानित किया गया। इस समूह में 45 महिलाएं हैं जो हस्तशिल्प और खाद्य प्रसंस्करण का काम करती हैं।',
    category: 'सामान्य',
    imageUrl: 'https://images.unsplash.com/photo-1607748862156-7c548e7e98f4?w=600&auto=format&fit=crop&q=70',
    author: 'महिला एवं बाल विकास',
    publishedAt: new Date('2024-06-05'),
  },
];

const galleryData = [
  { title: 'होली उत्सव 2024', imageUrl: 'https://images.unsplash.com/photo-1615639740561-cf5f6f9c66db?w=600&auto=format&fit=crop&q=70', category: 'उत्सव', caption: 'रंगों का त्यौहार होली' },
  { title: 'गेहूं की फसल', imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&auto=format&fit=crop&q=70', category: 'कृषि', caption: 'लहलहाते गेहूं के खेत' },
  { title: 'नई सड़क उद्घाटन', imageUrl: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&auto=format&fit=crop&q=70', category: 'विकास', caption: 'प्रधानमंत्री ग्राम सड़क' },
  { title: 'डिजिटल क्लासरूम', imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&auto=format&fit=crop&q=70', category: 'शिक्षा', caption: 'आधुनिक डिजिटल कक्षा' },
  { title: 'दीपावली उत्सव', imageUrl: 'https://images.unsplash.com/photo-1605197584574-90f9c05eeaba?w=600&auto=format&fit=crop&q=70', category: 'उत्सव', caption: 'दीपों की रोशनी' },
  { title: 'सिंचाई परियोजना', imageUrl: 'https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=600&auto=format&fit=crop&q=70', category: 'कृषि', caption: 'ड्रिप सिंचाई प्रणाली' },
  { title: 'सौर पैनल स्थापना', imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&auto=format&fit=crop&q=70', category: 'विकास', caption: '500kW सौर ऊर्जा प्रणाली' },
  { title: 'छात्र पुरस्कार समारोह', imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&auto=format&fit=crop&q=70', category: 'शिक्षा', caption: 'मेधावी छात्रों का सम्मान' },
  { title: 'फसल उत्सव', imageUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&auto=format&fit=crop&q=70', category: 'उत्सव', caption: 'हर्षोल्लास से मनाया फसल उत्सव' },
];

const statsData = [
  { key: 'population', label: 'कुल नागरिक', value: 12450, unit: '', trend: '+2%', icon: 'users', color: '#0C6124', order: 1 },
  { key: 'schools', label: 'विद्यालय', value: 8, unit: '', trend: '+1 नया', icon: 'school', color: '#1A6B9A', order: 2 },
  { key: 'roads', label: 'पक्की सड़कें', value: 98, unit: '%', trend: '+5%', icon: 'map', color: '#E8720C', order: 3 },
  { key: 'internet', label: 'इंटरनेट कनेक्टिविटी', value: 100, unit: '%', trend: 'पूर्ण', icon: 'wifi', color: '#B8860B', order: 4 },
  { key: 'literacy', label: 'साक्षरता दर', value: 94, unit: '%', trend: '+3%', icon: 'book-open', color: '#0C6124', order: 5 },
  { key: 'farmers', label: 'किसान परिवार', value: 2800, unit: '', trend: '', icon: 'sprout', color: '#E8720C', order: 6 },
];

const seedDB = async () => {
  try {
    await connectDB();
    console.log('\n🌱 Starting seed...\n');

    // Clear existing data
    await Promise.all([
      News.deleteMany({}),
      Gallery.deleteMany({}),
      Stat.deleteMany({}),
    ]);
    console.log('🗑️  Cleared existing data');

    // Insert seed data
    await News.insertMany(newsData);
    console.log(`✅ Inserted ${newsData.length} news articles`);

    await Gallery.insertMany(galleryData);
    console.log(`✅ Inserted ${galleryData.length} gallery images`);

    await Stat.insertMany(statsData);
    console.log(`✅ Inserted ${statsData.length} village stats`);

    console.log('\n🎉 Seed completed successfully!\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  }
};

seedDB();
