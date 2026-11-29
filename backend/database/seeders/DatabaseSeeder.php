<?php

namespace Database\Seeders;

use App\Models\BlogCategory;
use App\Models\CompanySetting;
use App\Models\ProjectCategory;
use App\Models\SeoSetting;
use App\Models\Service;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $missionEn = 'To deliver strong, safe and durable construction to clients using quality materials, skilled manpower and modern construction methods.';

        CompanySetting::query()->updateOrCreate(
            ['id' => 1],
            [
                'company_name' => 'ZEP Construction',
                'legal_name' => 'ZEP Construction',
                'tagline' => $missionEn,
                'description' => 'ZEP Construction focuses on delivering dependable construction solutions through quality materials, skilled manpower and modern building practices. Our approach is built around careful planning, transparent dealings and a commitment to customer satisfaction.',
                'vision' => 'Delivering practical, lasting structures built with sound materials, skilled workmanship, and transparent client collaboration.',
                'mission' => $missionEn,
                'city' => '[CITY, MAHARASHTRA]',
                'country' => 'India',
                'address' => '[FULL_COMPANY_ADDRESS]',
                'postal_code' => '',
                'phone' => '7057897434',
                'whatsapp' => '917057897434',
                'email' => '[OFFICIAL_EMAIL]',
                'hero_headline' => "Building Strong Foundations.\nCreating Lasting Spaces.",
                'hero_subheadline' => 'From residential homes to commercial developments, we bring together quality materials, skilled manpower and modern construction practices to deliver strong, safe and durable spaces.',
                'hero_primary_cta' => 'Discuss Your Project',
                'strengths' => [
                    [
                        'title' => 'Quality Work Guarantee',
                        'title_en' => 'Quality Work Guarantee',
                        'title_mr' => 'दर्जेदार कामाची हमी',
                        'description' => 'Focused attention on workmanship, material selection and dependable execution across every building stage.',
                        'description_mr' => 'प्रत्येक टप्प्यावर दर्जेदार साहित्य आणि अचूक कामाच्या गुणवत्तेवर विशेष लक्ष.',
                    ],
                    [
                        'title' => 'Proper Time Planning',
                        'title_en' => 'Proper Time Planning',
                        'title_mr' => 'वेळेचे योग्य नियोजन',
                        'description' => 'Structured scheduling and coordinated site milestones to support steady, organized construction progress.',
                        'description_mr' => 'कामाची सुयोग्य आखणी आणि टप्प्याटप्प्याने नियोजित वेळेत बांधकाम प्रगती.',
                    ],
                    [
                        'title' => 'Transparent Dealings',
                        'title_en' => 'Transparent Dealings',
                        'title_mr' => 'पारदर्शक व्यवहार',
                        'description' => 'Clear communication around project scope, material selection and execution expectations at every step.',
                        'description_mr' => 'कामाची व्याप्ती, साहित्य आणि प्रक्रियेबाबत स्पष्ट व पारदर्शक संवाद.',
                    ],
                    [
                        'title' => 'Excellent Build Quality',
                        'title_en' => 'Excellent Build Quality',
                        'title_mr' => 'उत्कृष्ट बांधकाम गुणवत्ता',
                        'description' => 'Skilled execution and modern building practices combined to deliver strong, safe and durable structures.',
                        'description_mr' => 'कुशल मनुष्यबळ आणि आधुनिक पद्धतींच्या वापरातून मजबूत आणि टिकाऊ बांधकाम.',
                    ],
                    [
                        'title' => 'Customer Trust & Satisfaction',
                        'title_en' => 'Customer Trust & Satisfaction',
                        'title_mr' => 'ग्राहकांचा विश्वास आणि समाधान',
                        'description' => 'A client-centered approach built around responsive communication and dependable project follow-through.',
                        'description_mr' => 'ग्राहकांच्या गरजा समजून घेत विश्वासार्ह सेवा आणि समाधानाला सर्वोच्च प्राधान्य.',
                    ],
                ],
                'speculative_careers_enabled' => false,
                'newsletter_enabled' => false,
                'seo_title' => 'ZEP Construction | Residential & Commercial Construction in Maharashtra',
                'seo_description' => "Explore ZEP Construction's residential construction, commercial projects, turnkey solutions, home renovation and construction management services in Maharashtra.",
            ]
        );

        $categories = [
            ['name' => 'Residential Construction', 'slug' => 'residential-construction', 'sort_order' => 1],
            ['name' => 'Commercial Construction', 'slug' => 'commercial-construction', 'sort_order' => 2],
            ['name' => 'Turnkey Projects', 'slug' => 'turnkey-projects', 'sort_order' => 3],
            ['name' => 'Home Renovation', 'slug' => 'home-renovation', 'sort_order' => 4],
            ['name' => 'Structural Construction', 'slug' => 'structural-construction', 'sort_order' => 5],
        ];
        foreach ($categories as $category) {
            ProjectCategory::query()->updateOrCreate(['slug' => $category['slug']], $category);
        }

        $blogCategories = [
            ['name' => 'Structural Engineering', 'slug' => 'structural-engineering', 'sort_order' => 1],
            ['name' => 'Materials & Craft', 'slug' => 'materials-craft', 'sort_order' => 2],
            ['name' => 'Delivery Governance', 'slug' => 'delivery-governance', 'sort_order' => 3],
        ];
        foreach ($blogCategories as $category) {
            BlogCategory::query()->updateOrCreate(['slug' => $category['slug']], $category);
        }

        // All 7 official ZEP Construction services seeded idempotently via updateOrCreate.
        $services = [
            [
                'slug' => 'residential-construction',
                'title' => 'Residential Construction',
                'eyebrow' => 'Residential',
                'description' => 'Construction solutions for homes, planned with attention to structural quality, functionality and lasting comfort.',
                'deliverables' => [
                    'Planned residential structural execution',
                    'Coordinated material selection and site supervision',
                    'Finishing works as per agreed project scope',
                ],
                'faqs' => [
                    [
                        'question' => 'Do you undertake residential construction projects?',
                        'answer' => 'ZEP Construction offers residential construction services. Contact our team to discuss your requirements and project scope.',
                    ],
                ],
                'sort_order' => 1,
                'is_published' => true,
            ],
            [
                'slug' => 'commercial-construction',
                'title' => 'Commercial Construction',
                'eyebrow' => 'Commercial',
                'description' => 'Construction solutions for commercial spaces with a focus on practical planning, quality and reliable execution.',
                'deliverables' => [
                    'Commercial space structure and civil execution',
                    'Coordinated trade scheduling and resource management',
                    'Planned handover readiness per approved brief',
                ],
                'faqs' => [
                    [
                        'question' => 'Do you provide commercial construction services?',
                        'answer' => 'Yes, ZEP Construction undertakes commercial construction works. Connect with our team over phone or WhatsApp to share your project outline.',
                    ],
                ],
                'sort_order' => 2,
                'is_published' => true,
            ],
            [
                'slug' => 'turnkey-projects',
                'title' => 'Turnkey Projects',
                'eyebrow' => 'End-to-End Delivery',
                'description' => 'Coordinated project solutions from initial planning through execution and final handover.',
                'deliverables' => [
                    'Single-point coordination from planning to completion',
                    'Scheduled execution across all building stages',
                    'Final project readiness and client handover',
                ],
                'faqs' => [
                    [
                        'question' => 'Can I discuss a complete turnkey project?',
                        'answer' => 'Yes. We discuss end-to-end turnkey project requirements covering planning coordination, execution, and handover based on your site and goals.',
                    ],
                ],
                'sort_order' => 3,
                'is_published' => true,
            ],
            [
                'slug' => 'home-renovation',
                'title' => 'Home Renovation',
                'eyebrow' => 'Renovation',
                'description' => 'Renovation solutions to improve the functionality, appearance and usability of existing homes.',
                'deliverables' => [
                    'Site condition assessment and scope definition',
                    'Layout modifications and civil upgrades',
                    'Surface renewal and practical finishing improvements',
                ],
                'faqs' => [
                    [
                        'question' => 'Do you undertake home renovation work?',
                        'answer' => 'Yes, we undertake residential renovation works tailored to improve the usability, appearance, and upkeep of existing homes.',
                    ],
                ],
                'sort_order' => 4,
                'is_published' => true,
            ],
            [
                'slug' => 'structural-construction',
                'title' => 'Structural Construction',
                'eyebrow' => 'Core Structure',
                'description' => 'Structural construction work carried out with attention to planning, material quality and execution requirements.',
                'deliverables' => [
                    'Substructure and RCC framework execution',
                    'Skilled reinforcement, shuttering, and concrete placement',
                    'Masonry and core structural completion',
                ],
                'faqs' => [
                    [
                        'question' => 'Can I enquire about structural construction?',
                        'answer' => 'Yes, you can reach out to discuss standalone structural construction works as well as complete building requirements.',
                    ],
                ],
                'sort_order' => 5,
                'is_published' => true,
            ],
            [
                'slug' => 'construction-supervision-management',
                'title' => 'Construction Supervision & Project Management',
                'eyebrow' => 'Supervision',
                'description' => 'Construction coordination and supervision to support planned execution and project management.',
                'deliverables' => [
                    'Site work coordination and stage tracking',
                    'Ongoing workmanship and material checks',
                    'Clear communication with clients and project teams',
                ],
                'faqs' => [
                    [
                        'question' => 'Do you provide construction supervision and project management?',
                        'answer' => 'Yes, ZEP Construction offers construction supervision and project management support to help keep execution organized and on track.',
                    ],
                ],
                'sort_order' => 6,
                'is_published' => true,
            ],
            [
                'slug' => 'complete-construction-with-material',
                'title' => 'Complete Construction with Material',
                'eyebrow' => 'With Material',
                'description' => 'Construction solutions that include material and work as per the agreed project scope.',
                'deliverables' => [
                    'Procurement and supply of agreed construction materials',
                    'Skilled labour and end-to-end site execution',
                    'Transparent scope clarity from start to handover',
                ],
                'faqs' => [
                    [
                        'question' => 'Can I discuss construction with materials included?',
                        'answer' => 'Yes. Contact us to discuss construction packages with materials included based on your agreed project scope and preferences.',
                    ],
                ],
                'sort_order' => 7,
                'is_published' => true,
            ],
        ];
        foreach ($services as $service) {
            Service::query()->updateOrCreate(['slug' => $service['slug']], $service);
        }

        $seoPages = [
            [
                'page_key' => 'home',
                'meta_title' => 'ZEP Construction | Residential & Commercial Construction in Maharashtra',
                'meta_description' => "Explore ZEP Construction's residential construction, commercial projects, turnkey solutions, home renovation and construction management services in Maharashtra.",
                'canonical_path' => '/',
            ],
            [
                'page_key' => 'about',
                'meta_title' => 'About ZEP Construction | Purpose, Mission & Principles',
                'meta_description' => "Learn about ZEP Construction's mission, transparent dealings, skilled manpower and focus on strong, safe and durable construction.",
                'canonical_path' => '/about',
            ],
            [
                'page_key' => 'projects',
                'meta_title' => 'Projects Portfolio | ZEP Construction',
                'meta_description' => 'View residential and commercial construction project updates shared by ZEP Construction.',
                'canonical_path' => '/projects',
            ],
            [
                'page_key' => 'services',
                'meta_title' => 'Construction Services in Maharashtra | ZEP Construction',
                'meta_description' => 'Residential construction, commercial construction, turnkey projects, home renovation, structural construction, supervision and complete construction with material.',
                'canonical_path' => '/services',
            ],
            [
                'page_key' => 'gallery',
                'meta_title' => 'Construction Gallery & Visual References | ZEP Construction',
                'meta_description' => 'Architectural, interior, structural framing and finish study photography curated by ZEP Construction.',
                'canonical_path' => '/gallery',
            ],
            [
                'page_key' => 'blog',
                'meta_title' => 'Construction Journal & Updates | ZEP Construction',
                'meta_description' => 'Published articles and construction notes from ZEP Construction.',
                'canonical_path' => '/blog',
            ],
            [
                'page_key' => 'contact',
                'meta_title' => 'Contact ZEP Construction | 7057897434 & 9763799777',
                'meta_description' => 'Connect with ZEP Construction via phone, WhatsApp or enquiry form to discuss residential or commercial construction requirements.',
                'canonical_path' => '/contact',
            ],
            [
                'page_key' => 'careers',
                'meta_title' => 'Careers | ZEP Construction',
                'meta_description' => 'Construction, site supervision and engineering career opportunities with ZEP Construction.',
                'canonical_path' => '/careers',
            ],
            [
                'page_key' => 'privacy-policy',
                'meta_title' => 'Privacy Policy | ZEP Construction',
                'meta_description' => 'Privacy notice and enquiry data handling guidelines for ZEP Construction.',
                'canonical_path' => '/privacy-policy',
            ],
            [
                'page_key' => 'terms',
                'meta_title' => 'Terms & Conditions | ZEP Construction',
                'meta_description' => 'Website terms of use and informational notices for ZEP Construction.',
                'canonical_path' => '/terms',
            ],
        ];
        foreach ($seoPages as $seo) {
            SeoSetting::query()->updateOrCreate(['page_key' => $seo['page_key']], $seo);
        }
    }
}
