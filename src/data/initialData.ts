import { Author, Book, BookClub, PromoCode, ReadingList, Review, User } from '../types';

export const INITIAL_AUTHORS: Author[] = [
  {
    id: 'auth-1',
    name: 'Emily St. John Mandel',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    bio: 'Emily St. John Mandel is a Canadian novelist and essayist, celebrated for her speculative fiction exploring human resilience, art, and memory.',
    bornYear: 1979,
    nationality: 'Canadian',
    booksCount: 6,
    genres: ['Science Fiction & Fantasy', 'Fiction'],
    followersCount: 14200,
    awards: ['Arthur C. Clarke Award', 'Toronto Book Award Finalist']
  },
  {
    id: 'auth-2',
    name: 'Walter Isaacson',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    bio: 'Walter Isaacson is an American biographer, journalist, and professor at Tulane University. Former chairman of CNN and editor of TIME.',
    bornYear: 1952,
    nationality: 'American',
    booksCount: 9,
    genres: ['Biography & Memoir', 'History & Philosophy'],
    followersCount: 28900,
    awards: ['National Humanities Medal', 'Gerald Loeb Award']
  },
  {
    id: 'auth-3',
    name: 'Donna Tartt',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    bio: 'Donna Tartt is an American author whose novels are celebrated for their rich plotting, classical erudition, and psychological depth.',
    bornYear: 1963,
    nationality: 'American',
    booksCount: 3,
    genres: ['Fiction', 'Mystery & Thriller'],
    followersCount: 31000,
    awards: ['Pulitzer Prize for Fiction', 'Andrew Carnegie Medal']
  },
  {
    id: 'auth-4',
    name: 'Dr. James Clear',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    bio: 'James Clear is an author and speaker focused on habits, decision making, and continuous improvement. His work is read by millions worldwide.',
    bornYear: 1986,
    nationality: 'American',
    booksCount: 2,
    genres: ['Self-Help & Mindset'],
    followersCount: 52000,
    awards: ['#1 New York Times Bestseller']
  },
  {
    id: 'auth-5',
    name: 'Martin Kleppmann',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    bio: 'Researcher in distributed systems and security at the University of Cambridge, specializing in local-first software and data architectures.',
    bornYear: 1983,
    nationality: 'British-German',
    booksCount: 4,
    genres: ['Technology & Coding'],
    followersCount: 19500,
    awards: ['ACM SIGMOD Systems Award']
  }
];

export const INITIAL_BOOKS: Book[] = [
  {
    id: 'book-1',
    title: 'Sea of Tranquility',
    subtitle: 'A Novel of Time Travel, Art, and Plagues',
    author: 'Emily St. John Mandel',
    authorId: 'auth-1',
    isbn: '978-0593321447',
    category: 'Science Fiction & Fantasy',
    price: 24.99,
    originalPrice: 28.00,
    rating: 4.8,
    reviewCount: 312,
    stock: 24,
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80',
    description: 'An audacious novel about art, time travel, love, and pandemic that takes the reader from Vancouver Island in 1912 to a dark colony on the moon five hundred years later, unfurling a story of humanity through time and space.',
    publishYear: 2022,
    pages: 272,
    publisher: 'Alfred A. Knopf',
    language: 'English',
    isBestseller: true,
    isNewArrival: false,
    tags: ['Sci-Fi', 'Time Travel', 'Literary', 'Philosophy'],
    formats: ['Hardcover', 'Paperback', 'E-Book', 'Audiobook'],
    featuredQuote: 'A life lived in simulation is still a life lived.'
  },
  {
    id: 'book-2',
    title: 'Designing Data-Intensive Applications',
    subtitle: 'The Big Ideas Behind Reliable, Scalable, and Maintainable Systems',
    author: 'Martin Kleppmann',
    authorId: 'auth-5',
    isbn: '978-1449373320',
    category: 'Technology & Coding',
    price: 49.99,
    originalPrice: 59.99,
    rating: 4.9,
    reviewCount: 548,
    stock: 18,
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
    description: 'Data is at the center of many challenges in system design today. Difficult issues need to be figured out, such as scalability, consistency, reliability, efficiency, and maintainability. In this comprehensive guide, author Martin Kleppmann helps you navigate this diverse landscape.',
    publishYear: 2017,
    pages: 616,
    publisher: "O'Reilly Media",
    language: 'English',
    isBestseller: true,
    isNewArrival: false,
    tags: ['Distributed Systems', 'Databases', 'Architecture', 'Backend'],
    formats: ['Paperback', 'E-Book'],
    featuredQuote: 'Reliability means continuing to work correctly even when things go wrong.'
  },
  {
    id: 'book-3',
    title: 'Atomic Habits',
    subtitle: 'An Easy & Proven Way to Build Good Habits & Break Bad Ones',
    author: 'Dr. James Clear',
    authorId: 'auth-4',
    isbn: '978-0735211292',
    category: 'Self-Help & Mindset',
    price: 19.99,
    originalPrice: 27.00,
    rating: 4.9,
    reviewCount: 1240,
    stock: 42,
    coverImage: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80',
    description: 'No matter your goals, Atomic Habits offers a proven framework for improving every day. James Clear, one of the world’s leading experts on habit formation, reveals practical strategies that teach you exactly how to form good habits, break bad ones, and master tiny behaviors that lead to remarkable results.',
    publishYear: 2018,
    pages: 320,
    publisher: 'Avery',
    language: 'English',
    isBestseller: true,
    isNewArrival: false,
    tags: ['Productivity', 'Psychology', 'Habits', 'Growth'],
    formats: ['Hardcover', 'Paperback', 'E-Book', 'Audiobook'],
    featuredQuote: 'You do not rise to the level of your goals. You fall to the level of your systems.'
  },
  {
    id: 'book-4',
    title: 'The Secret History',
    subtitle: 'A Masterpiece of Psychological Suspense',
    author: 'Donna Tartt',
    authorId: 'auth-3',
    isbn: '978-1400031702',
    category: 'Mystery & Thriller',
    price: 18.50,
    originalPrice: 22.00,
    rating: 4.7,
    reviewCount: 420,
    stock: 12,
    coverImage: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80',
    description: 'Under the influence of their charismatic classics professor, a group of clever, eccentric misfits at an elite New England college discover a way of thinking and living that is a world away from the humdrum existence of their contemporaries. But when they go beyond the boundaries of morality, they slip from obsession into terror.',
    publishYear: 1992,
    pages: 559,
    publisher: 'Vintage Books',
    language: 'English',
    isBestseller: true,
    isNewArrival: false,
    tags: ['Dark Academia', 'Mystery', 'Classic', 'Psychological'],
    formats: ['Hardcover', 'Paperback', 'E-Book', 'Audiobook'],
    featuredQuote: 'Beauty is terror. Whatever we call beautiful, we quiver before it.'
  },
  {
    id: 'book-5',
    title: 'Leonardo da Vinci',
    subtitle: 'The Definitive Biography of the Renaissance Genius',
    author: 'Walter Isaacson',
    authorId: 'auth-2',
    isbn: '978-1501139154',
    category: 'Biography & Memoir',
    price: 29.99,
    originalPrice: 35.00,
    rating: 4.8,
    reviewCount: 285,
    stock: 15,
    coverImage: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=600&q=80',
    description: 'Based on thousands of pages from Leonardo da Vinci’s astonishing notebooks and new discoveries about his life and work, Walter Isaacson weaves a narrative that connects his art to his science. He shows how Leonardo’s genius was based on skills we can improve in ourselves.',
    publishYear: 2017,
    pages: 624,
    publisher: 'Simon & Schuster',
    language: 'English',
    isBestseller: false,
    isNewArrival: true,
    tags: ['Biography', 'Art', 'History', 'Renaissance'],
    formats: ['Hardcover', 'Paperback', 'E-Book'],
    featuredQuote: 'Simplicity is the ultimate sophistication.'
  },
  {
    id: 'book-6',
    title: 'Station Eleven',
    subtitle: 'A National Book Award Finalist',
    author: 'Emily St. John Mandel',
    authorId: 'auth-1',
    isbn: '978-0804172448',
    category: 'Science Fiction & Fantasy',
    price: 17.99,
    originalPrice: 20.00,
    rating: 4.6,
    reviewCount: 380,
    stock: 20,
    coverImage: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=600&q=80',
    description: 'Set in the eerie days of civilization’s collapse, Station Eleven tells the spellbinding story of a Hollywood star, his would-be savior, and a nomadic group of actors roaming the scattered outposts of the Great Lakes region, risking everything for art and humanity.',
    publishYear: 2014,
    pages: 352,
    publisher: 'Vintage',
    language: 'English',
    isBestseller: false,
    isNewArrival: true,
    tags: ['Dystopia', 'Art', 'Post-Apocalyptic', 'Literature'],
    formats: ['Paperback', 'E-Book', 'Audiobook'],
    featuredQuote: 'Survival is insufficient.'
  },
  {
    id: 'book-7',
    title: 'Sapiens: A Brief History of Humankind',
    subtitle: 'From the Stone Age to the Silicon Valley',
    author: 'Yuval Noah Harari',
    authorId: 'auth-2',
    isbn: '978-0062316097',
    category: 'History & Philosophy',
    price: 22.99,
    originalPrice: 26.99,
    rating: 4.8,
    reviewCount: 890,
    stock: 31,
    coverImage: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80',
    description: '100,000 years ago, at least six human species inhabited the earth. Today there is just one. Us. Homo sapiens. How did our species succeed in the battle for dominance? Why did our foraging ancestors come together to create cities and kingdoms?',
    publishYear: 2015,
    pages: 464,
    publisher: 'Harper',
    language: 'English',
    isBestseller: true,
    isNewArrival: false,
    tags: ['Anthropology', 'History', 'Evolution', 'Philosophy'],
    formats: ['Hardcover', 'Paperback', 'E-Book', 'Audiobook'],
    featuredQuote: 'You could never convince a monkey to give you a banana by promising him limitless bananas after death in monkey heaven.'
  },
  {
    id: 'book-8',
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    subtitle: 'Best Practices for Writing Maintainable Code',
    author: 'Robert C. Martin',
    authorId: 'auth-5',
    isbn: '978-0132350884',
    category: 'Technology & Coding',
    price: 44.50,
    originalPrice: 52.00,
    rating: 4.7,
    reviewCount: 310,
    stock: 4, // Low stock for inventory demo
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    description: 'Even bad code can function. But if code isn’t clean, it can bring a development organization to its knees. Every year, countless hours and significant resources are lost because of poorly written code. This book will change the way you write programs forever.',
    publishYear: 2008,
    pages: 464,
    publisher: 'Prentice Hall',
    language: 'English',
    isBestseller: false,
    isNewArrival: true,
    tags: ['Programming', 'Software Engineering', 'Best Practices', 'Refactoring'],
    formats: ['Paperback', 'E-Book'],
    featuredQuote: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.'
  },
  {
    id: 'book-9',
    title: 'Klara and the Sun',
    subtitle: 'A Radiant Novel of Artificial Friendship',
    author: 'Kazuo Ishiguro',
    authorId: 'auth-3',
    isbn: '978-0593318171',
    category: 'Fiction',
    price: 21.00,
    originalPrice: 25.00,
    rating: 4.5,
    reviewCount: 260,
    stock: 16,
    coverImage: 'https://images.unsplash.com/photo-1532012164546-f432f2e37b73?auto=format&fit=crop&w=600&q=80',
    description: 'Klara and the Sun, the first novel by Kazuo Ishiguro since he was awarded the Nobel Prize in Literature, tells the story of Klara, an Artificial Friend with outstanding observational qualities, who, from her place in the store, watches carefully the behavior of those who come in to browse.',
    publishYear: 2021,
    pages: 320,
    publisher: 'Knopf',
    language: 'English',
    isBestseller: false,
    isNewArrival: true,
    tags: ['AI', 'Heartfelt', 'Nobel Laureate', 'Fiction'],
    formats: ['Hardcover', 'Paperback', 'E-Book', 'Audiobook'],
    featuredQuote: 'There was something very special, but it wasn’t inside Chrissie. It was inside those who loved her.'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    bookId: 'book-1',
    userId: 'user-101',
    userName: 'Elena Rostova',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    title: 'Hauntingly beautiful and intricately woven',
    comment: 'Emily St. John Mandel does it again. The way she connects the timeline between centuries feels so natural yet magical. I finished this in one sitting under candlelight.',
    date: '2026-06-12',
    verifiedPurchase: true,
    helpfulVotes: 48
  },
  {
    id: 'rev-2',
    bookId: 'book-1',
    userId: 'user-102',
    userName: 'Marcus Chen',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    title: 'A masterclass in quiet speculative fiction',
    comment: 'Not your typical fast-paced thriller, but a deeply contemplative look at what anchors us across generations. The prose is crisp and poetic.',
    date: '2026-07-01',
    verifiedPurchase: true,
    helpfulVotes: 23
  },
  {
    id: 'rev-3',
    bookId: 'book-3',
    userId: 'user-103',
    userName: 'Sarah Jenkins',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    title: 'Transformed my daily morning routine',
    comment: 'The 2-minute rule and habit stacking concepts are worth their weight in gold. Extremely actionable with zero fluff.',
    date: '2026-05-19',
    verifiedPurchase: true,
    helpfulVotes: 94
  },
  {
    id: 'rev-4',
    bookId: 'book-2',
    userId: 'user-104',
    userName: 'Alex Rivera',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    title: 'The bible of backend and distributed systems',
    comment: 'Every software engineer building services that scale must read this. Martin explains consensus, replication, and partitioning with unparalleled clarity.',
    date: '2026-04-10',
    verifiedPurchase: true,
    helpfulVotes: 112
  }
];

export const INITIAL_PROMOS: PromoCode[] = [
  {
    code: 'READ20',
    discountPercent: 20,
    minSpend: 25,
    description: 'Get 20% off your entire order over $25',
    active: true,
    usageCount: 142
  },
  {
    code: 'BOOKWORM',
    discountFixed: 10,
    minSpend: 40,
    description: 'Flat $10 off orders above $40',
    active: true,
    usageCount: 88
  },
  {
    code: 'SPRINGMAIL',
    discountPercent: 15,
    minSpend: 20,
    description: '15% Spring Reading discount with free confirmation email',
    active: true,
    usageCount: 57
  },
  {
    code: 'WELCOME10',
    discountPercent: 10,
    minSpend: 0,
    description: '10% welcome discount for new readers',
    active: true,
    usageCount: 230
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-customer-1',
    fullName: 'Sophia Bennett',
    email: 'sophia.reader@pagecraft.com',
    role: 'CUSTOMER',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    memberSince: 'January 2025',
    readingGoal: {
      target: 24,
      completed: 16,
      currentBookTitle: 'Sea of Tranquility'
    },
    savedWishlistIds: ['book-2', 'book-4']
  },
  {
    id: 'usr-admin-1',
    fullName: 'Alexander Wright (Admin)',
    email: 'admin@pagecraft.com',
    role: 'ADMIN',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    memberSince: 'March 2024',
    readingGoal: {
      target: 50,
      completed: 38,
      currentBookTitle: 'Designing Data-Intensive Applications'
    },
    savedWishlistIds: ['book-1', 'book-8']
  }
];

export const INITIAL_BOOK_CLUB: BookClub = {
  id: 'club-1',
  title: 'The Speculative & Literary Guild',
  tagline: 'Deep-dive discussions on transcendent fiction, philosophy, and future worlds.',
  currentBook: INITIAL_BOOKS[0],
  meetingDate: '2026-08-28 at 7:00 PM EST (Live Video Lounge)',
  hostName: 'Eleanor Vance, Literary Curator',
  memberCount: 348,
  discussions: [
    {
      id: 'disc-1',
      authorName: 'Liam O’Connor',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
      timestamp: '2 hours ago',
      content: 'What did everyone think of Gaspery’s decision in Part 4? The moral dilemma of altering simulated timelines felt so modern yet ancient.',
      likes: 19
    },
    {
      id: 'disc-2',
      authorName: 'Maya Patel',
      authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
      timestamp: '5 hours ago',
      content: 'The acoustic anomaly motif in the forest was chills-inducing! Reminded me of Station Eleven’s museum of civilization themes.',
      likes: 27
    }
  ]
};

export const INITIAL_READING_LISTS: ReadingList[] = [
  {
    id: 'list-1',
    title: 'Essential Architectural Thinking',
    description: 'System design masterpieces and software philosophies for modern architects.',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&q=80',
    bookIds: ['book-2', 'book-8'],
    curator: 'PageCraft Tech Editorial',
    likes: 412
  },
  {
    id: 'list-2',
    title: 'Mind-Expanding Speculative Masterpieces',
    description: 'Stories that bend time, human perception, and the boundaries of art.',
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80',
    bookIds: ['book-1', 'book-6', 'book-9'],
    curator: 'The Literary Guild',
    likes: 895
  },
  {
    id: 'list-3',
    title: 'The High-Performance Mindset',
    description: 'Micro-habits, deep focus, and strategic continuous self-evolution.',
    coverImage: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=400&q=80',
    bookIds: ['book-3', 'book-5', 'book-7'],
    curator: 'Growth & Wisdom Desk',
    likes: 654
  }
];
