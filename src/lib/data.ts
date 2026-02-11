export type ProjectStory = {
  id: number
  title: string
  excerpt: string
  coverImage: string | null
  publishedAt: string
  slug: string
  category?: string
  location?: string
  status?: 'Completed' | 'In Progress' | 'Funded'
  year?: string
}

export const projects: ProjectStory[] = [
  {
    id: 1,
    title: 'Medical Supplies Reach Rural Clinic in Nigeria',
    excerpt:
      'Over 500 families now have access to essential medicines and first aid supplies thanks to your generosity.',
    coverImage: '/public/images/projects/pexels-speakmediauganda-34222337.jpg',
    publishedAt: '2024-01-15',
    slug: 'medical-supplies-nigeria',
    category: 'Healthcare',
    location: 'Nigeria',
    status: 'Completed',
    year: '2024',
  },
  {
    id: 2,
    title: 'Winter Clothing Drive for Children in Jamaica',
    excerpt:
      'Together, we collected over 2,000 warm clothing items for children in Jamaica ahead of the rainy season.',
    coverImage: '/images/projects/pexels-speakmediauganda-34262035.jpg',
    publishedAt: '2024-01-10',
    slug: 'winter-clothing-drive',
    category: 'Clothing',
    location: 'Jamaica',
    status: 'Completed',
    year: '2024',
  },
  {
    id: 3,
    title: 'New Partnership with Local Schools',
    excerpt:
      'We are excited to announce partnerships with 15 schools to ensure uniforms reach every child in need.',
    coverImage: '/images/projects/pexels-b-aristotle-guweh-jr-1643208950-31709502.jpg',
    publishedAt: '2024-01-05',
    slug: 'school-partnership',
    category: 'Education',
    location: 'Kenya',
    status: 'In Progress',
    year: '2024',
  },
  {
    id: 4,
    title: 'Community Health Workshop in Ghana',
    excerpt:
      'Our team conducted health workshops reaching over 200 families with essential health education.',
    coverImage: '/images/projects/pexels-solomon-onyeagoro-1030566678-31744028.jpg',
    publishedAt: '2023-12-20',
    slug: 'health-workshop-ghana',
    category: 'Healthcare',
    location: 'Ghana',
    status: 'Completed',
    year: '2023',
  },
  {
    id: 5,
    title: 'Back-to-School Supplies Distribution',
    excerpt:
      'Children in Kenya received notebooks, pencils, and school bags to start the new academic year.',
    coverImage: '/public/images/projects/pexels-curtis-loy-3404897-5196015.jpg',
    publishedAt: '2023-12-15',
    slug: 'back-to-school-kenya',
    category: 'Education',
    location: 'Kenya',
    status: 'Completed',
    year: '2023',
  },
  {
    id: 6,
    title: 'First Aid Kits for Remote Villages',
    excerpt:
      'We delivered 100 first aid kits to remote villages in Nigeria, providing essential emergency care supplies.',
    coverImage: '/public/images/projects/pexels-lagosfoodbank-9090747.jpg',
    publishedAt: '2023-12-10',
    slug: 'first-aid-kits',
    category: 'Healthcare',
    location: 'Nigeria',
    status: 'Completed',
    year: '2023',
  },
]
