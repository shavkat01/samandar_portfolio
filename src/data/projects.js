import { ExternalLink as ExternalLinkIcon, Smartphone as SmartphoneIcon } from 'lucide-vue-next'

export const useProjects = (t) => [
    {
        id: 'sayqal-school',
        title: 'Sayqal school',
        category: 'Education',
        description: t('projects.sayqal_desc'),
        tech: ['Bloc', 'Clean Architecture', 'GetIt', 'Hive'],
        image: '/images/sayqal_school/logo.webp',
        screenshots: [
            '/images/sayqal_school/unnamed.webp',
            '/images/sayqal_school/unnamed (1).webp',
            '/images/sayqal_school/unnamed (2).webp',
            '/images/sayqal_school/unnamed (3).webp',
            '/images/sayqal_school/unnamed (4).webp',
            '/images/sayqal_school/unnamed (5).webp',
        ],
        links: [
            { name: 'Play Store', url: 'https://play.google.com/store/apps/details?id=uz.sayqal_school', icon: SmartphoneIcon },
            { name: 'App Store', url: 'https://apps.apple.com/us/app/sayqal-school/id6756007645', icon: SmartphoneIcon }
        ]
    },
    {
        id: 'online-market',
        title: 'Online Market app',
        category: 'E-commerce',
        description: 'Uy jihozlari savdosiga mo\'ljallangan onlayn do\'kon. Firebase, Bloc va Clean Architecture.',
        tech: ['Bloc', 'Firebase', 'Clean Arch', 'GoRouter'],
        image: 'https://placehold.co/600x400/1e293b/ffffff?text=Online+Market',
        screenshots: [],
        links: [
            { name: 'Details', url: '#', icon: ExternalLinkIcon }
        ]
    }
]
