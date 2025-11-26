const mongoose = require('mongoose');
require('dotenv').config();

const Park = require('./models/Park');
const Animal = require('./models/Animal');
const Tourist = require('./models/Tourist');
const Guide = require('./models/Guide');

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB Atlas'))
    .catch(err => {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    });

async function seedDatabase() {
    try {
        // Clear existing data
        await Park.deleteMany({});
        await Animal.deleteMany({});
        await Tourist.deleteMany({});
        await Guide.deleteMany({});
        console.log('Cleared existing data');

        // Insert parks
        const parks = await Park.insertMany([
            {
                name: 'Queen Elizabeth National Park',
                location: 'Western Uganda',
                entry_fee: 40000,
                rating: 4.6,
                description: 'Famous for tree-climbing lions and diverse wildlife'
            },
            {
                name: 'Murchison Falls National Park',
                location: 'Northern Uganda',
                entry_fee: 50000,
                rating: 4.8,
                description: 'Home to the spectacular Murchison Falls and abundant wildlife'
            },
            {
                name: 'Kidepo Valley National Park',
                location: 'North Eastern Uganda',
                entry_fee: 60000,
                rating: 4.9,
                description: 'Remote and pristine wilderness with stunning landscapes'
            },
            {
                name: 'Mgahinga National Park',
                location: 'South Western Uganda',
                entry_fee: 80000,
                rating: 4.9,
                description: 'Mountain gorilla habitat with volcanic landscapes'
            }
        ]);
        console.log('Inserted parks');

        // Insert animals
        await Animal.insertMany([
            {
                species: 'Lions',
                count: 95,
                park_id: parks[0]._id,
                description: 'Iconic big cats known for tree-climbing behavior'
            },
            {
                species: 'Elephants',
                count: 120,
                park_id: parks[0]._id,
                description: 'Large herds roaming the savanna'
            },
            {
                species: 'Buffaloes',
                count: 200,
                park_id: parks[0]._id,
                description: 'Massive herds grazing the plains'
            },
            {
                species: 'Giraffes',
                count: 80,
                park_id: parks[1]._id,
                description: 'Graceful giants browsing acacia trees'
            },
            {
                species: 'Hippos',
                count: 150,
                park_id: parks[1]._id,
                description: 'Large pods along the Nile River'
            },
            {
                species: 'Crocodiles',
                count: 100,
                park_id: parks[1]._id,
                description: 'Ancient predators basking on riverbanks'
            },
            {
                species: 'Cheetahs',
                count: 45,
                park_id: parks[2]._id,
                description: 'Fastest land animals on earth'
            },
            {
                species: 'Zebras',
                count: 180,
                park_id: parks[2]._id,
                description: 'Distinctive striped grazers'
            },
            {
                species: 'Leopards',
                count: 60,
                park_id: parks[2]._id,
                description: 'Elusive spotted cats'
            }
        ]);
        console.log('Inserted animals');

        // Insert tourists
        await Tourist.insertMany([
            {
                name: 'Akshay Patel',
                nationality: 'Indian',
                contact: '0700001111',
                email: 'akshay@example.com'
            },
            {
                name: 'Sarah Johnson',
                nationality: 'American',
                contact: '0700002222',
                email: 'sarah@example.com'
            },
            {
                name: 'David Omondi',
                nationality: 'Kenyan',
                contact: '0700003333',
                email: 'david@example.com'
            }
        ]);
        console.log('Inserted tourists');

        // Insert guides
        await Guide.insertMany([
            {
                name: 'Robert Mwesige',
                experience: 5,
                park_id: parks[0]._id,
                specialization: 'Wildlife Photography',
                contact: '0750001111'
            },
            {
                name: 'Grace Nakato',
                experience: 8,
                park_id: parks[1]._id,
                specialization: 'Bird Watching',
                contact: '0750002222'
            },
            {
                name: 'John Okello',
                experience: 3,
                park_id: parks[2]._id,
                specialization: 'Big Cat Tracking',
                contact: '0750003333'
            }
        ]);
        console.log('Inserted guides');

        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();
