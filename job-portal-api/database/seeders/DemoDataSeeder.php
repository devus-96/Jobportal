<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Company;
use App\Models\Job;
use App\Models\JobApplication;
use App\Models\User;
use Illuminate\Database\Seeder;

/**
 * Données de démonstration adaptées au Cameroun.
 * Toutes les entreprises et personnes ci-dessous sont FICTIVES :
 * ne pas les présenter comme de vrais clients ou témoignages.
 * Salaires : montants mensuels bruts en FCFA.
 */
class DemoDataSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [];
        foreach ([
            'Informatique et numérique',
            'Marketing et communication',
            'Finance et comptabilité',
            'Santé',
            'Éducation et formation',
            'Design et artisanat',
            'Service client',
            'Ressources humaines',
            'Agriculture et agro-industrie',
            'Transport et logistique',
        ] as $name) {
            $slug = str($name)->slug()->toString();
            $categories[$slug] = Category::firstOrCreate(
                ['slug' => $slug],
                ['name' => $name],
            );
        }

        $companyData = [
            [
                'name' => 'Wouri Numérique',
                'employer' => 'Mireille Ngo Biyong',
                'location' => 'Douala, Bonapriso',
                'description' => "Agence fictive de développement web et mobile. Nous construisons des applications pour des PME de Douala : gestion de stock, paiement Mobile Money, prise de rendez-vous.",
                'status' => 'accepted',
            ],
            [
                'name' => 'Coopérative des Hauts-Plateaux',
                'employer' => 'Hervé Tchakounté',
                'location' => 'Bafoussam',
                'description' => "Coopérative agricole fictive regroupant des producteurs de café, de maïs et de pomme de terre de l'Ouest. Nous collectons, stockons et vendons la production de nos membres.",
                'status' => 'accepted',
            ],
            [
                'name' => 'Polyclinique du Plateau',
                'employer' => 'Fadimatou Bello',
                'location' => 'Yaoundé, Bastos',
                'description' => "Établissement de santé fictif de 40 lits : consultations, maternité et laboratoire d'analyses, ouvert 24 h/24.",
                'status' => 'accepted',
            ],
            [
                'name' => 'Atelier Ndop Création',
                'employer' => 'Emmanuel Nfor',
                'location' => 'Bamenda, Commercial Avenue',
                'description' => "Atelier fictif de couture et de création textile. Nous travaillons le ndop et le toghu pour des tenues de cérémonie et des collections prêt-à-porter.",
                'status' => 'accepted',
            ],
            [
                'name' => 'Institut de Formation Sanaga',
                'employer' => 'Danielle Ekotto',
                'location' => 'Edéa',
                'description' => "Centre de formation professionnelle fictif : électricité bâtiment, comptabilité, secrétariat bureautique. Cours du jour et du soir.",
                'status' => 'accepted',
            ],
            [
                'name' => 'Kribi Logistique Portuaire',
                'employer' => 'Christian Abena',
                'location' => 'Kribi',
                'description' => "Transitaire fictif installé près du port en eau profonde : dédouanement, entreposage et transport de conteneurs vers Douala et Yaoundé.",
                'status' => 'pending',
            ],
        ];

        $companies = [];
        foreach ($companyData as $index => $data) {
            $employer = User::firstOrCreate(
                ['email' => 'employer'.($index + 1).'@example.test'],
                ['name' => $data['employer'], 'password' => 'Demo123!', 'role' => 'employer'],
            );

            $company = Company::firstOrNew(['name' => $data['name']]);
            $company->fill([
                'employer_id' => $employer->id,
                'description' => $data['description'],
                'location' => $data['location'],
                'website' => 'https://example.test',
            ]);
            $company->status = $data['status'];
            $company->save();
            $companies[] = $company;
        }

        // Candidats fictifs : prénoms et noms variés (francophones, anglophones, Grand Nord).
        $candidates = [];
        foreach ([
            'Aïcha Mbarga',
            'Brice Fotso',
            'Grâce Nkeng',
            'Ibrahim Moussa',
            'Laure Ngono',
            'Divine Ambe Che',
            'Junior Tamba',
            'Esther Ndzana',
        ] as $index => $name) {
            $candidates[] = User::firstOrCreate(
                ['email' => 'candidate'.($index + 1).'@example.test'],
                ['name' => $name, 'password' => 'Demo123!', 'role' => 'user'],
            );
        }

        $jobs = [
            ['company' => 0, 'category' => 'informatique-et-numerique', 'title' => 'Développeur web React', 'salary' => 450000, 'location' => 'Douala, Bonapriso', 'status' => 'accepted',
                'description' => "Vous développez les interfaces de nos applications clients (React, TypeScript) avec une équipe de quatre personnes. Télétravail possible deux jours par semaine.",
                'requirements' => "2 ans d'expérience en développement web\nBonne maîtrise de React et de JavaScript\nNotions d'intégration de paiement Mobile Money appréciées\nFrançais courant, anglais lu"],
            ['company' => 0, 'category' => 'informatique-et-numerique', 'title' => 'Développeur backend Laravel', 'salary' => 500000, 'location' => 'Douala, Bonapriso', 'status' => 'accepted',
                'description' => "Vous concevez et maintenez les API de nos applications : authentification, paiements, notifications SMS.",
                'requirements' => "3 ans d'expérience avec PHP et Laravel\nBases de données MySQL\nCapacité à travailler avec une connexion parfois instable (tests hors ligne, files d'attente)"],
            ['company' => 0, 'category' => 'marketing-et-communication', 'title' => 'Community manager', 'salary' => 200000, 'location' => 'Douala, Bonapriso', 'status' => 'pending',
                'description' => "Vous animez les pages Facebook, Instagram et WhatsApp Business de l'agence et de deux clients.",
                'requirements' => "Excellente orthographe en français\nExpérience sur Facebook et WhatsApp Business\nSens du contact"],
            ['company' => 1, 'category' => 'finance-et-comptabilite', 'title' => 'Comptable', 'salary' => 280000, 'location' => 'Bafoussam', 'status' => 'accepted',
                'description' => "Vous tenez la comptabilité de la coopérative (OHADA), préparez les déclarations fiscales et suivez les paiements aux producteurs.",
                'requirements' => "BTS ou licence en comptabilité\nMaîtrise du plan comptable OHADA\nLogiciel de comptabilité (Sage ou équivalent)"],
            ['company' => 1, 'category' => 'agriculture-et-agro-industrie', 'title' => 'Technicien agricole', 'salary' => 220000, 'location' => 'Bafoussam et environs', 'status' => 'accepted',
                'description' => "Vous accompagnez les producteurs membres sur le terrain : itinéraires techniques, conseils sur les intrants, suivi des récoltes.",
                'requirements' => "Diplôme de technicien d'agriculture\nPermis moto\nLa connaissance d'une langue locale de l'Ouest est un atout"],
            ['company' => 1, 'category' => 'ressources-humaines', 'title' => 'Assistant(e) RH', 'salary' => 180000, 'location' => 'Bafoussam', 'status' => 'accepted',
                'description' => "Vous gérez les dossiers du personnel, les déclarations CNPS et le planning des saisonniers.",
                'requirements' => "Formation en gestion des ressources humaines\nConnaissance des déclarations CNPS\nRigueur et discrétion"],
            ['company' => 2, 'category' => 'sante', 'title' => 'Infirmier(ère) diplômé(e) d\'État', 'salary' => 250000, 'location' => 'Yaoundé, Bastos', 'status' => 'accepted',
                'description' => "Vous assurez les soins aux patients hospitalisés, en rotation jour et nuit.",
                'requirements' => "Diplôme d'État d'infirmier\nInscription à l'Ordre national des infirmiers\nDisponibilité pour les gardes de nuit"],
            ['company' => 2, 'category' => 'service-client', 'title' => "Agent(e) d'accueil", 'salary' => 120000, 'location' => 'Yaoundé, Bastos', 'status' => 'accepted',
                'description' => "Vous accueillez et orientez les patients, gérez les rendez-vous et les encaissements.",
                'requirements' => "Bilingue français et anglais\nAisance à l'oral\nExpérience en accueil appréciée"],
            ['company' => 2, 'category' => 'informatique-et-numerique', 'title' => 'Technicien informatique', 'salary' => 230000, 'location' => 'Yaoundé, Bastos', 'status' => 'pending',
                'description' => "Vous maintenez le parc informatique, le réseau et le logiciel de gestion des patients.",
                'requirements' => "BTS en informatique de gestion ou réseaux\nDépannage matériel et réseau\nDisponibilité en astreinte"],
            ['company' => 3, 'category' => 'design-et-artisanat', 'title' => 'Couturier(ère) confirmé(e)', 'salary' => 150000, 'location' => 'Bamenda, Commercial Avenue', 'status' => 'accepted',
                'description' => "Vous réalisez des tenues sur mesure et participez aux collections de l'atelier.",
                'requirements' => "3 ans d'expérience en couture\nTravail du ndop et du toghu apprécié\nEnglish and French spoken"],
            ['company' => 3, 'category' => 'marketing-et-communication', 'title' => 'Vendeur(se) en boutique', 'salary' => 100000, 'location' => 'Bamenda', 'status' => 'accepted',
                'description' => "Vous conseillez la clientèle en boutique et gérez les commandes passées sur WhatsApp.",
                'requirements' => "Sens du commerce\nBilingue anglais et français\nPrésentation soignée"],
            ['company' => 4, 'category' => 'education-et-formation', 'title' => 'Formateur en électricité bâtiment', 'salary' => 260000, 'location' => 'Edéa', 'status' => 'accepted',
                'description' => "Vous animez les cours pratiques et théoriques de la filière électricité (groupes de 20 apprenants).",
                'requirements' => "BTS ou DUT en électrotechnique\n2 ans d'expérience sur chantier\nPédagogie et patience"],
            ['company' => 4, 'category' => 'education-et-formation', 'title' => 'Formatrice en bureautique (cours du soir)', 'salary' => 150000, 'location' => 'Edéa', 'status' => 'accepted',
                'description' => "Vous enseignez Word, Excel et les bases d'internet à des adultes en reconversion, trois soirs par semaine.",
                'requirements' => "Excellente maîtrise de Word et Excel\nExpérience de formation d'adultes appréciée"],
            ['company' => 5, 'category' => 'transport-et-logistique', 'title' => 'Déclarant en douane', 'salary' => 350000, 'location' => 'Kribi', 'status' => 'pending',
                'description' => "Vous préparez et suivez les déclarations en douane des conteneurs de nos clients.",
                'requirements' => "Expérience de déclarant en douane\nConnaissance du système CAMCIS\nPermis B"],
        ];

        $createdJobs = [];
        foreach ($jobs as $index => $data) {
            $job = Job::firstOrNew([
                'company_id' => $companies[$data['company']]->id,
                'title' => $data['title'],
            ]);
            $job->fill([
                'category_id' => $categories[$data['category']]->id,
                'description' => $data['description'],
                'requirements' => $data['requirements'],
                'salary' => $data['salary'],
                'location' => $data['location'],
                'deadline' => now()->addDays(30 + $index)->toDateString(),
            ]);
            $job->status = $data['status'];
            $job->save();
            $createdJobs[] = $job;
        }

        foreach ($createdJobs as $jobIndex => $job) {
            if ($job->status !== 'accepted') {
                continue;
            }

            foreach ($candidates as $candidateIndex => $candidate) {
                if (($candidateIndex + $jobIndex) % 4 !== 0) {
                    continue;
                }

                JobApplication::firstOrCreate(
                    ['job_id' => $job->id, 'user_id' => $candidate->id],
                    [
                        'cv_path' => 'demo/candidate-'.($candidateIndex + 1).'-cv.pdf',
                        'status' => ['pending', 'accepted', 'rejected'][($candidateIndex + $jobIndex) % 3],
                    ],
                );
            }
        }
    }
}
